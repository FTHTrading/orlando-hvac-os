'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Award, CheckCircle2, PhoneCall, Rocket, ShieldCheck, Smartphone } from 'lucide-react';
import {
  OperatorRoiCalculator,
  type CalculatorSharedState,
} from '@/components/platform/OperatorRoiCalculator';
import { LiveSystemTourGrid } from '@/components/platform/LiveSystemTourGrid';
import { OperatorPricingComparison } from '@/components/platform/OperatorPricingComparison';
import { OperatorSignupForm } from '@/components/platform/OperatorSignupForm';
import { LiquidGlassHvacScene } from '@/components/three/LiquidGlassHvacScene';
import { AppDownloadSection } from '@/components/AppDownloadSection';
import { AiAgentWorkforceSection } from '@/components/platform/AiAgentWorkforceSection';
import { StandardsAndMigrationProof } from '@/components/platform/StandardsAndMigrationProof';
import { HvacRealWorldLifecycle } from '@/components/hvac/HvacRealWorldLifecycle';
import { useI18n } from '@/components/I18nProvider';
import { getSiteCopy } from '@/lib/i18n/site-copy';

export default function HvacUnykornPlatformPage() {
  const { lang } = useI18n();
  const copy = getSiteCopy(lang).platformHero;
  const [calcState, setCalcState] = useState<CalculatorSharedState>({
    serviceVans: 6,
    missedCallsPerWeek: 14,
    avgRepairDollars: 360,
    avgReplacementDollars: 10500,
    selectedTier: 'fleet',
  });

  const scrollToSignup = () => {
    document.getElementById('operator-signup')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      {/* Flagship hvac.unykorn.ai Hero */}
      <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-1 font-mono text-xs font-bold text-sky-300">
              {copy.badge}
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {copy.title}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {copy.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#operator-signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-dispatch-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-dispatch-600"
              >
                <Rocket className="h-4 w-4" /> {copy.ctaReserve}
              </a>
              <a
                href="#live-tour"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-white"
              >
                {copy.ctaTour}
              </a>
              <a
                href="#download-app"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800"
              >
                <Smartphone className="h-4 w-4 text-sky-300" /> {copy.ctaDownloadApp}
              </a>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <PhoneCall className="h-4 w-4 shrink-0 text-dispatch-500" />
                <span>{copy.pillMissedCall}</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <Award className="h-4 w-4 shrink-0 text-glacial-500" />
                <span>{copy.pillZeroFees}</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{copy.pillOwnKeys}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-slate-900 shadow-md">
              <img
                src="/images/photos/hero-lake-nona-home.jpg"
                alt="Central Florida flagship HVAC deployment territory"
                className="h-64 w-full object-cover sm:h-72"
              />
              <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-950/80 px-4 py-2.5 text-xs text-white backdrop-blur-md">
                <span className="font-mono font-bold text-sky-300">
                  {copy.liveDeploymentTag}
                </span>
                <Link href="/?view=homeowner" className="font-bold underline hover:text-sky-300">
                  {copy.openHomeownerDemo}
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {copy.cards[0].title}
                </div>
                <p className="mt-1 text-slate-600">{copy.cards[0].body}</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-glacial-500" /> {copy.cards[1].title}
                </div>
                <p className="mt-1 text-slate-600">{copy.cards[1].body}</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-dispatch-500" /> {copy.cards[2].title}
                </div>
                <p className="mt-1 text-slate-600">{copy.cards[2].body}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiquidGlassHvacScene />

      <AiAgentWorkforceSection />

      <AppDownloadSection variant="platform" />

      <OperatorRoiCalculator
        state={calcState}
        onChange={setCalcState}
        onReserveClick={scrollToSignup}
      />

      <HvacRealWorldLifecycle />

      <LiveSystemTourGrid />

      <StandardsAndMigrationProof />

      <OperatorPricingComparison
        selectedTier={calcState.selectedTier}
        onSelectTier={(tier) => {
          setCalcState({ ...calcState, selectedTier: tier });
          scrollToSignup();
        }}
      />

      <OperatorSignupForm calcState={calcState} />
    </main>
  );
}
