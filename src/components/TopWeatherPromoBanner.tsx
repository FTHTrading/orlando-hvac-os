'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AlertTriangle, Building2, Flame, Sparkles, ThermometerSun } from 'lucide-react';
import { useI18n } from './I18nProvider';
import type { UiLang } from '@/lib/i18n/dictionaries';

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

const B2B_BAR_COPY: Record<
  UiLang,
  {
    badge: string;
    message: string;
    liveDemoCta: string;
    reserveCta: string;
    whiteLabelPill: string;
  }
> = {
  en: {
    badge: 'B2B PLATFORM',
    message:
      'Turnkey White-Label HVAC OS — Zero per-seat fees, QuickBooks Online 2-way sync & GoodLeap / Synchrony / GreenSky financing.',
    liveDemoCta: 'Live Homeowner Demo ($69 Banner)',
    reserveCta: 'Reserve Territory',
    whiteLabelPill: 'LIVE WHITE-LABEL DEMO',
  },
  es: {
    badge: 'PLATAFORMA B2B',
    message:
      'Sistema Operativo HVAC Marca Blanca — Cero tarifas por técnico, sincronización bidireccional QuickBooks Online y financiamiento GoodLeap / Synchrony / GreenSky.',
    liveDemoCta: 'Demo Cliente Final (Banner $69)',
    reserveCta: 'Reservar Territorio',
    whiteLabelPill: 'DEMO WHITE-LABEL EN VIVO',
  },
  pt: {
    badge: 'PLATAFORMA B2B',
    message:
      'Sistema Operacional HVAC Marca Branca — Zero taxas por técnico, sincronização bidirecional QuickBooks Online e financiamento GoodLeap / Synchrony / GreenSky.',
    liveDemoCta: 'Demo Cliente Final (Banner $69)',
    reserveCta: 'Reservar Território',
    whiteLabelPill: 'DEMO WHITE-LABEL AO VIVO',
  },
};

export function TopWeatherPromoBanner() {
  const pathname = usePathname();
  const { lang, t } = useI18n();
  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [banner, setBanner] = useState<BannerState | null>(null);
  const [viewContext, setViewContext] = useState<{
    isPlatformView: boolean;
    isWhiteLabelHost: boolean;
  }>({
    isPlatformView: pathname === '/platform',
    isWhiteLabelHost: false,
  });

  useEffect(() => {
    const syncViewContext = () => {
      if (typeof window === 'undefined') return;
      const host = window.location.hostname.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      const isWhiteLabelHost = host.startsWith('hvac.unykorn.ai');
      const isPlatformView =
        pathname === '/platform' ||
        (pathname === '/' && isWhiteLabelHost && params.get('view') !== 'homeowner') ||
        params.get('mode') === 'platform';
      setViewContext({ isPlatformView, isWhiteLabelHost });
    };

    syncViewContext();
    const handleClick = () => {
      window.setTimeout(syncViewContext, 40);
    };
    window.addEventListener('popstate', syncViewContext);
    document.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('popstate', syncViewContext);
      document.removeEventListener('click', handleClick);
    };
  }, [pathname]);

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

  const b2bCopy = B2B_BAR_COPY[lang];

  if (viewContext.isPlatformView) {
    return (
      <div className="border-b border-white/10 bg-slate-950 px-4 py-2 text-xs text-slate-50 sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-300">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              {b2bCopy.badge}
            </span>
            <span>{b2bCopy.message}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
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
              href="/?view=homeowner#triage"
              className="rounded-lg border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              {b2bCopy.liveDemoCta}
            </Link>
            <a
              href="#operator-signup"
              className="rounded-lg bg-dispatch-500 px-3 py-1 text-xs font-semibold text-white transition hover:bg-dispatch-600"
            >
              {b2bCopy.reserveCta}
            </a>
          </div>
        </div>
      </div>
    );
  }

  const promoText = banner
    ? lang === 'es'
      ? banner.headlineEs
      : lang === 'pt'
        ? banner.headlinePt
        : banner.headlineEn
    : t.promoFallbackHeadline;

  const ctaText = banner
    ? lang === 'es'
      ? banner.ctaEs
      : lang === 'pt'
        ? banner.ctaPt
        : banner.ctaEn
    : t.promoFallbackCta;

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
        <div className="flex flex-wrap items-center gap-2 font-medium">
          {viewContext.isWhiteLabelHost && (
            <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide text-sky-200">
              {b2bCopy.whiteLabelPill}
            </span>
          )}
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
            href="/?view=homeowner#triage"
            className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-slate-900 transition hover:bg-sky-50"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </div>
  );
}
