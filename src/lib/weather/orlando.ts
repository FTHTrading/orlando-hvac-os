import { getDecryptedVaultValues } from '@/lib/db/repository';

export type WeatherBannerMode = 'STORM_ALERT' | 'HEAT_ADVISORY' | 'PROMO_STANDARD';

export interface OrlandoWeatherSnapshot {
  available: boolean;
  source: 'noaa-nws' | 'openweather' | 'unavailable';
  station: string;
  observedAt: string | null;
  tempF: number | null;
  humidityPct: number | null;
  heatIndexF: number | null;
  conditionText: string | null;
  activeAlerts: Array<{
    event: string;
    headline: string;
    severity: string;
  }>;
  mode: WeatherBannerMode;
  error: string | null;
}

const NOAA_OBS_URL = 'https://api.weather.gov/stations/KMCO/observations/latest';
const NOAA_ALERTS_URL = 'https://api.weather.gov/alerts/active?zone=FLZ045,FLZ053,FLZ041';
const USER_AGENT = 'CentralFloridaClimateCraft/1.0 (dispatch@climatecraftfl.com)';

let cachedWeather: { expiresAt: number; data: OrlandoWeatherSnapshot } | null = null;

/**
 * Rothfusz Heat Index approximation in Fahrenheit.
 */
export function computeHeatIndexF(tempF: number, humidityPct: number): number {
  if (tempF < 80) return Math.round(tempF);
  const t = tempF;
  const rh = humidityPct;
  const hi =
    -42.379 +
    2.04901523 * t +
    10.14333127 * rh -
    0.22475541 * t * rh -
    0.00683783 * t * t -
    0.05481717 * rh * rh +
    0.00122874 * t * t * rh +
    0.00085282 * t * rh * rh -
    0.00000199 * t * t * rh * rh;
  return Math.round(hi);
}

export function determineBannerMode(
  heatIndexF: number | null,
  alerts: Array<{ event: string }>
): WeatherBannerMode {
  const stormKeywords = /hurricane|tropical|tornado|severe thunderstorm|flood|storm/i;
  if (alerts.some((a) => stormKeywords.test(a.event))) {
    return 'STORM_ALERT';
  }
  if ((heatIndexF !== null && heatIndexF >= 90) || alerts.some((a) => /heat/i.test(a.event))) {
    return 'HEAT_ADVISORY';
  }
  return 'PROMO_STANDARD';
}

export async function fetchOrlandoWeather(forceRefresh = false): Promise<OrlandoWeatherSnapshot> {
  if (!forceRefresh && cachedWeather && cachedWeather.expiresAt > Date.now()) {
    return cachedWeather.data;
  }

  try {
    const [obsRes, alertsRes] = await Promise.all([
      fetch(NOAA_OBS_URL, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/geo+json' },
        signal: AbortSignal.timeout(4500),
      }),
      fetch(NOAA_ALERTS_URL, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/geo+json' },
        signal: AbortSignal.timeout(4500),
      }),
    ]);

    let tempF: number | null = null;
    let humidityPct: number | null = null;
    let observedAt: string | null = null;
    let conditionText: string | null = null;

    if (obsRes.ok) {
      const obsJson = (await obsRes.json()) as {
        properties?: {
          timestamp?: string;
          textDescription?: string;
          temperature?: { value: number | null };
          relativeHumidity?: { value: number | null };
        };
      };
      const c = obsJson.properties?.temperature?.value;
      const rh = obsJson.properties?.relativeHumidity?.value;
      if (typeof c === 'number') {
        tempF = Math.round((c * 9) / 5 + 32);
      }
      if (typeof rh === 'number') {
        humidityPct = Math.round(rh);
      }
      observedAt = obsJson.properties?.timestamp ?? null;
      conditionText = obsJson.properties?.textDescription ?? null;
    }

    const activeAlerts: OrlandoWeatherSnapshot['activeAlerts'] = [];
    if (alertsRes.ok) {
      const alertsJson = (await alertsRes.json()) as {
        features?: Array<{
          properties?: { event?: string; headline?: string; severity?: string };
        }>;
      };
      for (const f of alertsJson.features ?? []) {
        if (f.properties?.event) {
          activeAlerts.push({
            event: f.properties.event,
            headline: f.properties.headline ?? f.properties.event,
            severity: f.properties.severity ?? 'Moderate',
          });
        }
      }
    }

    if (tempF !== null) {
      const heatIndexF = humidityPct !== null ? computeHeatIndexF(tempF, humidityPct) : tempF;
      const snapshot: OrlandoWeatherSnapshot = {
        available: true,
        source: 'noaa-nws',
        station: 'KMCO (Orlando Intl)',
        observedAt,
        tempF,
        humidityPct,
        heatIndexF,
        conditionText,
        activeAlerts,
        mode: determineBannerMode(heatIndexF, activeAlerts),
        error: null,
      };
      cachedWeather = { expiresAt: Date.now() + 5 * 60 * 1000, data: snapshot };
      return snapshot;
    }
  } catch {
    // Fall through to OpenWeather fallback if configured in Admin Vault
  }

  try {
    const vaultWeather = await getDecryptedVaultValues('weather_ai');
    const owKey = vaultWeather.openWeatherApiKey?.trim();
    if (owKey) {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=Orlando,US&units=imperial&appid=${encodeURIComponent(owKey)}`,
        { signal: AbortSignal.timeout(4500) }
      );
      if (res.ok) {
        const json = (await res.json()) as {
          main?: { temp?: number; humidity?: number };
          weather?: Array<{ description?: string }>;
        };
        const tempF = typeof json.main?.temp === 'number' ? Math.round(json.main.temp) : null;
        const humidityPct = typeof json.main?.humidity === 'number' ? Math.round(json.main.humidity) : null;
        if (tempF !== null) {
          const heatIndexF = humidityPct !== null ? computeHeatIndexF(tempF, humidityPct) : tempF;
          const snapshot: OrlandoWeatherSnapshot = {
            available: true,
            source: 'openweather',
            station: 'Orlando Metro',
            observedAt: new Date().toISOString(),
            tempF,
            humidityPct,
            heatIndexF,
            conditionText: json.weather?.[0]?.description ?? null,
            activeAlerts: [],
            mode: determineBannerMode(heatIndexF, []),
            error: null,
          };
          cachedWeather = { expiresAt: Date.now() + 5 * 60 * 1000, data: snapshot };
          return snapshot;
        }
      }
    }
  } catch {
    // Graceful unavailable response
  }

  return {
    available: false,
    source: 'unavailable',
    station: 'KMCO (Orlando Intl)',
    observedAt: null,
    tempF: null,
    humidityPct: null,
    heatIndexF: null,
    conditionText: null,
    activeAlerts: [],
    mode: 'PROMO_STANDARD',
    error: 'Live NOAA weather feed temporarily unreachable; seasonal dispatch promo active.',
  };
}
