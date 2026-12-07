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
import { HvacRealWorldLifecycle } from '@/components/hvac/HvacRealWorldLifecycle';

export default function HvacUnykornPlatformPage() {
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
              hvac.unykorn.ai | Turnkey HVAC Operating System
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Stop Losing $4,200+ Every Week to Missed Calls, Paper Quotes, and Slow Dispatch.
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Launch a complete, white-labeled HVAC operating system under your own brand: 24/7 trilingual (EN/ES/PT) missed-call text-back, Good/Better/Best quotes with 30% Federal Tax Credits, offline Field Tech EPA 2026 tablets, NFC air-handler passports, and Google Play Store apps—with zero per-tech seat fees.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#operator-signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-dispatch-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-dispatch-600"
              >
                <Rocket className="h-4 w-4" /> Reserve Your Territory in 60s
              </a>
              <a
                href="#live-tour"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-white"
              >
                Test-Drive Live Portals
              </a>
              <a
                href="#download-app"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800"
              >
                <Smartphone className="h-4 w-4 text-sky-300" /> Download the App Here
              </a>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <PhoneCall className="h-4 w-4 shrink-0 text-dispatch-500" />
                <span>24/7 Missed-Call Capture</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <Award className="h-4 w-4 shrink-0 text-glacial-500" />
                <span>Zero Per-Van Seat Fees</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2.5 text-xs font-semibold text-slate-800">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Your Keys & Own DB</span>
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
                  LIVE REFERENCE DEPLOYMENT: CENTRAL FLORIDA
                </span>
                <Link href="/?view=homeowner" className="font-bold underline hover:text-sky-300">
                  Open Homeowner Demo
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Brand Studio
                </div>
                <p className="mt-1 text-slate-600">Swap name, license & promos live inside /admin.</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-glacial-500" /> NFC + QR Stickers
                </div>
                <p className="mt-1 text-slate-600">Turn every air handler into a 1-tap dispatch link.</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-dispatch-500" /> Fillable PDFs
                </div>
                <p className="mt-1 text-slate-600">5 AcroForm proposals, EPA logs & agreements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiquidGlassHvacScene />

      <AppDownloadSection variant="platform" />

      <OperatorRoiCalculator
        state={calcState}
        onChange={setCalcState}
        onReserveClick={scrollToSignup}
      />

      <HvacRealWorldLifecycle />

      <LiveSystemTourGrid />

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
