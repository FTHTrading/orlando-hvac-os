'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Layers, ShieldCheck, Wrench } from 'lucide-react';
import {
  HVAC_LIFECYCLE_SCENARIOS,
  type LifecycleCategory,
} from '@/lib/hvac/scenarios';
import { LiquidGlassCard } from '@/components/ui/LiquidGlassCard';

export function HvacRealWorldLifecycle() {
  const [filter, setFilter] = useState<'all' | LifecycleCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(HVAC_LIFECYCLE_SCENARIOS[0].id);

  const visible =
    filter === 'all'
      ? HVAC_LIFECYCLE_SCENARIOS
      : HVAC_LIFECYCLE_SCENARIOS.filter((s) => s.category === filter);

  const activeStage =
    visible.find((s) => s.id === selectedId) ?? visible[0] ?? HVAC_LIFECYCLE_SCENARIOS[0];

  const tabs: Array<{ id: 'all' | LifecycleCategory; label: string }> = [
    { id: 'all', label: 'All 8 Scenarios' },
    { id: 'emergency', label: 'Emergency Failures' },
    { id: 'technical', label: 'EPA & Technical' },
    { id: 'longevity', label: 'Storm & Longevity' },
  ];

  return (
    <section id="hvac-lifecycle" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            <Layers className="h-3.5 w-3.5" /> Real-World Central Florida HVAC Lifecycle
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Everything an HVAC System Goes Through — Handled Inside One OS
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select any real-world failure, EPA 2026 refrigerant compliance workflow, storm surge scenario, or 10-year maintenance milestone below.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200/80 bg-white/75 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                filter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((stage) => {
          const isSelected = activeStage.id === stage.id;
          return (
            <LiquidGlassCard key={stage.id}>
              <button
                type="button"
                onClick={() => setSelectedId(stage.id)}
                className={`flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-4 text-left transition ${
                  isSelected ? 'ring-2 ring-glacial-500' : ''
                }`}
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-slate-900">
                    <img
                      src={stage.photoPath}
                      alt={stage.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-lg bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-bold text-sky-300 backdrop-blur-sm">
                      STAGE {stage.stageNumber} | {stage.category.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-900">
                    {stage.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">{stage.subtitle}</p>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] font-bold text-glacial-600">
                  <span>{isSelected ? 'ACTIVE BRIEFING' : 'Inspect Stage'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            </LiquidGlassCard>
          );
        })}
      </div>

      {/* Expanded Engineering & OS Action Briefing */}
      <div className="mt-6 grid gap-5 rounded-2xl border border-glacial-500/30 bg-white/80 p-5 lg:grid-cols-12 lg:items-center">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-4">
          <img
            src={activeStage.photoPath}
            alt={activeStage.title}
            className="h-48 w-full object-cover"
          />
        </div>
        <div className="space-y-3 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold uppercase text-glacial-600">
              STAGE {activeStage.stageNumber} BRIEFING
            </span>
            <Link
              href={activeStage.ctaHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-dispatch-500 px-4 py-2 text-xs font-bold text-white hover:bg-dispatch-600"
            >
              {activeStage.ctaLabel} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <h3 className="font-display text-xl font-bold text-slate-900">{activeStage.title}</h3>
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3">
              <div className="font-bold uppercase text-dispatch-600">Homeowner Symptom</div>
              <p className="mt-1 text-slate-700">{activeStage.homeownerSymptom}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3">
              <div className="flex items-center gap-1 font-bold uppercase text-glacial-600">
                <Wrench className="h-3.5 w-3.5" /> Master Tech Spec
              </div>
              <p className="mt-1 text-slate-700">{activeStage.techTargetSpec}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3">
              <div className="flex items-center gap-1 font-bold uppercase text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" /> Automated OS Flow
              </div>
              <p className="mt-1 text-slate-700">{activeStage.osWorkflow}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
