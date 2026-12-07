'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, Flame, Sparkles, ThermometerSun } from 'lucide-react';
import { useI18n } from './I18nProvider';

interface WeatherState {
  available: boolean;
  tempF: number | null;
  heatIndexF: number | null;
  humidityPct: number | null;
  mode: 'STORM_ALERT' | 'HEAT_ADVISORY' | 'PROMO_STANDARD';
  activeAlerts: Array<{ event: string; headline: string }>;
}

interface BannerState {
  headlineEn: string;
  headlineEs: string;
  headlinePt: string;
  ctaEn: string;
  ctaEs: string;
  ctaPt: string;
  isActive: boolean;
}

export function TopWeatherPromoBanner() {
  const { lang, t } = useI18n();
  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [banner, setBanner] = useState<BannerState | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/weather/orlando').then((r) => (r.ok ? r.json() : null)),
      fetch('/api/banner').then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([w, b]) => {
        if (!active) return;
        if (w) setWeather(w as WeatherState);
        if (b && b.banner) setBanner(b.banner as BannerState);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  const promoText = banner
    ? lang === 'es'
      ? banner.headlineEs
      : lang === 'pt'
        ? banner.headlinePt
        : banner.headlineEn
    : '95F Heatwave AC Precision Tune-Up $69 | Up to 30% Federal Tax Credit + OUC/Duke Rebates';

  const ctaText = banner
    ? lang === 'es'
      ? banner.ctaEs
      : lang === 'pt'
        ? banner.ctaPt
        : banner.ctaEn
    : 'Claim $69 Tune-Up';

  const isStorm = weather?.mode === 'STORM_ALERT';
  const isHeat = weather?.mode === 'HEAT_ADVISORY';

  const barStyle = isStorm
    ? 'bg-red-700 text-white'
    : isHeat
      ? 'bg-dispatch-600 text-white'
      : 'bg-slate-900 text-slate-50';

  return (
    <div className={`${barStyle} border-b border-white/10 px-4 py-2 text-xs sm:text-sm`}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          {isStorm ? (
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" />
          ) : isHeat ? (
            <Flame className="h-4 w-4 shrink-0 text-amber-200" />
          ) : (
            <Sparkles className="h-4 w-4 shrink-0 text-sky-300" />
          )}

          <span>
            {isStorm
              ? `${t.weatherStormAlert}${weather?.activeAlerts[0]?.event ? ` (${weather.activeAlerts[0].event})` : ''}`
              : isHeat
                ? t.weatherHeatAdvisory
                : banner?.isActive !== false
                  ? promoText
                  : t.weatherUnavailable}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {weather?.available && weather.tempF !== null ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-xs">
              <ThermometerSun className="h-3.5 w-3.5" />
              Orlando {weather.tempF}F / HI {weather.heatIndexF ?? weather.tempF}F
            </span>
          ) : (
            <span className="hidden font-mono text-[11px] text-slate-300 sm:inline">
              KMCO Weather Sync
            </span>
          )}
          <Link
            href="/#triage"
            className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-slate-900 transition hover:bg-sky-50"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </div>
  );
}
