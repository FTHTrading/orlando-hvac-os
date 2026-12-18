'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Award, MapPin, PhoneCall, ShieldCheck, Smartphone } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { useBrand } from '@/components/BrandProvider';
import { EmergencyTriageCard } from '@/components/homeowner/EmergencyTriageCard';
import { TrustProofStrip } from '@/components/homeowner/TrustProofStrip';
import { QuoteBuilder } from '@/components/homeowner/QuoteBuilder';
import { LiveDispatchTracker } from '@/components/homeowner/LiveDispatchTracker';
import { ComfortClubSection } from '@/components/homeowner/ComfortClubSection';
import { ServiceAreasGrid } from '@/components/homeowner/ServiceAreasGrid';
import { VisualShowcaseGallery } from '@/components/homeowner/VisualShowcaseGallery';
import { LiquidGlassHvacScene } from '@/components/three/LiquidGlassHvacScene';
import { AppDownloadSection } from '@/components/AppDownloadSection';
import { HvacRealWorldLifecycle } from '@/components/hvac/HvacRealWorldLifecycle';

export default function HomePage() {
  const { t } = useI18n();
  const { brand } = useBrand();
  const [latestTrackingCode, setLatestTrackingCode] = useState<string | null>(null);

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      {/* Refractive Alabaster Hero */}
      <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3.5 py-1 text-xs font-semibold text-sky-900">
              <MapPin className="h-3.5 w-3.5 text-glacial-600" />
              {brand.serviceRegion} | {t.heroEmergencyBadge}
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {t.heroTitle}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.heroSubtitle}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#triage"
                className="inline-flex items-center gap-2 rounded-2xl bg-dispatch-500 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-dispatch-600"
              >
                <PhoneCall className="h-4 w-4" />
                {t.heroCtaEmergency}
              </a>
              <a
                href="#quotes"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-white"
              >
                {t.heroCtaQuote}
              </a>
              <a
                href="#download-app"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800"
              >
                <Smartphone className="h-4 w-4 text-sky-300" />
                {t.heroCtaDownloadApp}
              </a>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <Award className="h-4 w-4 shrink-0 text-glacial-500" />
                <span>{t.trustYears}</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <MapPin className="h-4 w-4 shrink-0 text-dispatch-500" />
                <span>{t.trustCounties}</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{brand.licenseNumber} & EPA 608</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-slate-900 shadow-sm">
              <img
                src="/images/photos/hero-lake-nona-home.jpg"
                alt="Central Florida Lake Nona residence cooled by high-efficiency HVAC"
                className="h-64 w-full object-cover sm:h-72"
              />
              <div className="absolute bottom-3 left-3 rounded-xl bg-slate-950/75 px-3 py-1.5 font-mono text-[11px] font-bold text-white backdrop-blur-md">
                {t.heroTerritoryOverlay}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="overflow-hidden rounded-xl border border-white/80 bg-slate-900">
                <img
                  src="/images/photos/carrier-heat-pump.jpg"
                  alt="Carrier variable-speed outdoor heat pump condenser on raised pad"
                  className="h-24 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-white/80 bg-slate-900">
                <img
                  src="/images/photos/smart-thermostat-live.jpg"
                  alt="Smart thermostat precision cooling display"
                  className="h-24 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-white/80 bg-slate-900">
                <img
                  src="/images/photos/hvac-field-service.jpg"
                  alt="Master HVAC technician inspecting condenser coil and copper lines"
                  className="h-24 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustProofStrip />

      <EmergencyTriageCard
        onDispatched={(res) => {
          setLatestTrackingCode(res.job.trackingCode);
        }}
      />

      <LiquidGlassHvacScene />

      <AppDownloadSection variant="homeowner" />

      <QuoteBuilder />

      <HvacRealWorldLifecycle />

      <VisualShowcaseGallery />

      <LiveDispatchTracker latestTrackingCode={latestTrackingCode} />

      <ComfortClubSection />

      <ServiceAreasGrid />

      <footer className="pb-8 text-center text-xs text-slate-500">
        {brand.companyName} | {t.footerLicensed} {brand.licenseNumber} |{' '}
        <Link href="/llms.txt" className="underline">
          {t.footerDirectory}
        </Link>
      </footer>
    </main>
  );
}
