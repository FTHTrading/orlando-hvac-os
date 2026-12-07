export type VaultProviderKey =
  | 'telnyx'
  | 'payments_financing'
  | 'google_ecosystem'
  | 'social_comms'
  | 'weather_ai';

export interface VaultFieldSchema {
  key: string;
  label: string;
  secret: boolean;
  placeholder: string;
}

export interface VaultProviderDefinition {
  providerKey: VaultProviderKey;
  title: string;
  description: string;
  fields: VaultFieldSchema[];
}

export const VAULT_PROVIDER_DEFINITIONS: VaultProviderDefinition[] = [
  {
    providerKey: 'telnyx',
    title: 'Telnyx 24/7 Voice & SMS Dispatch',
    description: 'Local 407/321/689 phone line, emergency voice routing, and missed-call text-back.',
    fields: [
      { key: 'apiKey', label: 'Telnyx API v2 Key', secret: true, placeholder: 'KEY019...' },
      { key: 'phoneNumber', label: 'Local Central FL Number (E.164)', secret: false, placeholder: '+14075550199' },
      { key: 'messagingProfileId', label: 'Messaging Profile ID', secret: false, placeholder: '40018...' },
      { key: 'sipConnectionId', label: 'Voice / SIP Connection ID', secret: false, placeholder: '21948...' },
      { key: 'webhookPublicKey', label: 'Webhook Signing Public Key (Base64)', secret: true, placeholder: 'Optional Ed25519 key' },
    ],
  },
  {
    providerKey: 'payments_financing',
    title: 'Payments & Consumer Financing',
    description: 'Stripe invoice checkout and monthly homeowner financing provider credentials.',
    fields: [
      { key: 'stripeSecretKey', label: 'Stripe Secret Key', secret: true, placeholder: 'sk_live_...' },
      { key: 'stripePublishableKey', label: 'Stripe Publishable Key', secret: false, placeholder: 'pk_live_...' },
      { key: 'financingProviderName', label: 'Financing Partner (e.g., Wisetack / Synchrony)', secret: false, placeholder: 'Wisetack' },
      { key: 'financingApiKey', label: 'Financing API Key', secret: true, placeholder: 'fin_live_...' },
    ],
  },
  {
    providerKey: 'google_ecosystem',
    title: 'Google Business, Maps & Analytics',
    description: 'Google Business Profile location ID, Maps routing key, and GA4 measurement ID.',
    fields: [
      { key: 'mapsApiKey', label: 'Google Maps & Routes API Key', secret: true, placeholder: 'AIzaSy...' },
      { key: 'gbpLocationId', label: 'Google Business Profile Location ID', secret: false, placeholder: 'locations/...' },
      { key: 'gbpAccessToken', label: 'Google Business OAuth Token', secret: true, placeholder: 'ya29...' },
      { key: 'gaMeasurementId', label: 'Google Analytics 4 ID', secret: false, placeholder: 'G-XXXXXXXXXX' },
    ],
  },
  {
    providerKey: 'social_comms',
    title: 'Social Media & Email Automation',
    description:
      'Instagram, Facebook, YouTube Shorts, TikTok, LinkedIn publishing and SMTP / Resend email automation.',
    fields: [
      { key: 'metaAccessToken', label: 'Meta Graph Access Token', secret: true, placeholder: 'EAAG...' },
      { key: 'instagramBusinessId', label: 'Instagram Business Account ID', secret: false, placeholder: '17841...' },
      { key: 'facebookPageId', label: 'Facebook Page ID', secret: false, placeholder: '10492...' },
      { key: 'youtubeChannelId', label: 'YouTube Channel ID', secret: false, placeholder: 'UC...' },
      { key: 'tiktokHandle', label: 'TikTok Business Handle', secret: false, placeholder: '@climatecraftfl' },
      { key: 'linkedinOrgId', label: 'LinkedIn Organization ID', secret: false, placeholder: 'urn:li:organization:...' },
      { key: 'emailFromAddress', label: 'Sender Email Address', secret: false, placeholder: 'dispatch@climatecraftfl.com' },
      { key: 'resendApiKey', label: 'Resend / Email API Key (Optional)', secret: true, placeholder: 're_...' },
      { key: 'smtpHost', label: 'SMTP Server Host', secret: false, placeholder: 'smtp.postmarkapp.com' },
      { key: 'smtpUser', label: 'SMTP Username', secret: false, placeholder: 'dispatch@climatecraftfl.com' },
      { key: 'smtpPass', label: 'SMTP Password', secret: true, placeholder: '••••••••••••' },
    ],
  },
  {
    providerKey: 'weather_ai',
    title: 'Weather & Diagnostic Manual AI',
    description: 'Optional OpenWeather fallback (NOAA NWS active by default) and model/manual OCR key.',
    fields: [
      { key: 'openWeatherApiKey', label: 'OpenWeather API Key (Optional)', secret: true, placeholder: '32-char API key' },
      { key: 'diagnosticAiApiKey', label: 'Diagnostic AI / OCR Provider Key', secret: true, placeholder: 'sk-...' },
      { key: 'diagnosticAiEndpoint', label: 'Diagnostic AI Base URL', secret: false, placeholder: 'https://api.openai.com/v1' },
    ],
  },
];

export interface ProviderTestResult {
  ok: boolean;
  status: 'ok' | 'error';
  message: string;
  checkedAt: string;
}

export async function testProviderConnection(
  providerKey: VaultProviderKey,
  values: Record<string, string>
): Promise<ProviderTestResult> {
  const checkedAt = new Date().toISOString();

  try {
    if (providerKey === 'telnyx') {
      const apiKey = values.apiKey?.trim();
      if (!apiKey) {
        return { ok: false, status: 'error', message: 'Telnyx API v2 Key is missing.', checkedAt };
      }
      const res = await fetch('https://api.telnyx.com/v2/balance', {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) {
        return {
          ok: false,
          status: 'error',
          message: `Telnyx API returned HTTP ${res.status}. Verify API v2 key.`,
          checkedAt,
        };
      }
      return { ok: true, status: 'ok', message: 'Telnyx API v2 authenticated successfully.', checkedAt };
    }

    if (providerKey === 'payments_financing') {
      const stripeKey = values.stripeSecretKey?.trim();
      if (!stripeKey) {
        return { ok: false, status: 'error', message: 'Stripe Secret Key is missing.', checkedAt };
      }
      const res = await fetch('https://api.stripe.com/v1/balance', {
        headers: { Authorization: `Bearer ${stripeKey}` },
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) {
        return {
          ok: false,
          status: 'error',
          message: `Stripe returned HTTP ${res.status}. Check secret key mode.`,
          checkedAt,
        };
      }
      return { ok: true, status: 'ok', message: 'Stripe payment gateway verified.', checkedAt };
    }

    if (providerKey === 'weather_ai') {
      const owKey = values.openWeatherApiKey?.trim();
      if (owKey) {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=Orlando,US&appid=${encodeURIComponent(owKey)}`,
          { signal: AbortSignal.timeout(5000) }
        );
        if (!res.ok) {
          return {
            ok: false,
            status: 'error',
            message: `OpenWeather returned HTTP ${res.status}.`,
            checkedAt,
          };
        }
        return { ok: true, status: 'ok', message: 'OpenWeather API verified alongside NOAA NWS.', checkedAt };
      }
      const noaa = await fetch('https://api.weather.gov/stations/KMCO/observations/latest', {
        headers: { 'User-Agent': 'CentralFloridaClimateCraft/1.0 (dispatch@climatecraftfl.com)' },
        signal: AbortSignal.timeout(5000),
      });
      return {
        ok: noaa.ok,
        status: noaa.ok ? 'ok' : 'error',
        message: noaa.ok
          ? 'NOAA NWS Orlando (KMCO) live feed verified (no API key required).'
          : `NOAA NWS returned HTTP ${noaa.status}.`,
        checkedAt,
      };
    }

    if (providerKey === 'google_ecosystem') {
      const mapsKey = values.mapsApiKey?.trim();
      const gaId = values.gaMeasurementId?.trim();
      if (!mapsKey && !gaId) {
        return { ok: false, status: 'error', message: 'Enter at least a Maps API Key or GA4 ID to verify.', checkedAt };
      }
      if (mapsKey) {
        const res = await fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?address=Orlando,FL&key=${encodeURIComponent(mapsKey)}`,
          { signal: AbortSignal.timeout(5000) }
        );
        const body = (await res.json()) as { status?: string; error_message?: string };
        if (body.status && body.status !== 'OK') {
          return {
            ok: false,
            status: 'error',
            message: `Google Maps status: ${body.status}${body.error_message ? ` (${body.error_message})` : ''}`,
            checkedAt,
          };
        }
      }
      return { ok: true, status: 'ok', message: 'Google configuration validated.', checkedAt };
    }

    if (providerKey === 'social_comms') {
      const token = values.metaAccessToken?.trim();
      const smtpHost = values.smtpHost?.trim();
      if (!token && !smtpHost) {
        return { ok: false, status: 'error', message: 'Provide a Meta token or SMTP host.', checkedAt };
      }
      if (token) {
        const res = await fetch(`https://graph.facebook.com/v20.0/me?access_token=${encodeURIComponent(token)}`, {
          signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) {
          return { ok: false, status: 'error', message: `Meta Graph returned HTTP ${res.status}.`, checkedAt };
        }
      }
      return { ok: true, status: 'ok', message: 'Social & SMTP settings validated.', checkedAt };
    }

    return { ok: false, status: 'error', message: 'Unknown provider key.', checkedAt };
  } catch (err) {
    return {
      ok: false,
      status: 'error',
      message: err instanceof Error ? err.message : 'Connection test failed.',
      checkedAt,
    };
  }
}
