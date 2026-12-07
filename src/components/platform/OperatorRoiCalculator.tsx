'use client';

import React from 'react';
import { Calculator, PhoneCall, TrendingUp, WalletCards } from 'lucide-react';
import { formatCents } from '@/lib/finance/money';
import {
  calculateOperatorRevenueUplift,
  type OperatorPlanTier,
} from '@/lib/finance/operator-roi';
import { useI18n } from '@/components/I18nProvider';
import { getSiteCopy } from '@/lib/i18n/site-copy';

export interface CalculatorSharedState {
  serviceVans: number;
  missedCallsPerWeek: number;
  avgRepairDollars: number;
  avgReplacementDollars: number;
  selectedTier: OperatorPlanTier;
}

export function OperatorRoiCalculator({
  state,
  onChange,
  onReserveClick,
}: {
  state: CalculatorSharedState;
  onChange: (next: CalculatorSharedState) => void;
  onReserveClick: () => void;
}) {
  const { lang } = useI18n();
  const copy = getSiteCopy(lang).roiCalculator;
  const roi = calculateOperatorRevenueUplift(state);

  return (
    <section id="roi-calculator" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            <Calculator className="h-3.5 w-3.5" /> {copy.badge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{copy.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onReserveClick}
          className="rounded-xl bg-dispatch-500 px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-dispatch-600"
        >
          {copy.lockBtn}
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white/80 p-5 lg:col-span-5">
          <label className="block text-xs font-semibold text-slate-700">
            {copy.vansLabel}{' '}
            <span className="font-mono text-glacial-600">
              {state.serviceVans} {copy.vansSuffix}
            </span>
            <input
              type="range"
              min={1}
              max={35}
              value={state.serviceVans}
              onChange={(e) => onChange({ ...state, serviceVans: Number(e.target.value) })}
              className="mt-2 w-full accent-glacial-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {copy.missedCallsLabel}{' '}
            <span className="font-mono text-dispatch-600">
              {state.missedCallsPerWeek} {copy.missedCallsSuffix}
            </span>
            <input
              type="range"
              min={0}
              max={60}
              value={state.missedCallsPerWeek}
              onChange={(e) => onChange({ ...state, missedCallsPerWeek: Number(e.target.value) })}
              className="mt-2 w-full accent-dispatch-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {copy.avgRepairLabel}{' '}
            <span className="font-mono text-slate-900">${state.avgRepairDollars}</span>
            <input
              type="range"
              min={150}
              max={950}
              step={25}
              value={state.avgRepairDollars}
              onChange={(e) => onChange({ ...state, avgRepairDollars: Number(e.target.value) })}
              className="mt-2 w-full accent-glacial-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {copy.avgReplaceLabel}{' '}
            <span className="font-mono text-slate-900">
              ${state.avgReplacementDollars.toLocaleString()}
            </span>
            <input
              type="range"
              min={6500}
              max={20000}
              step={500}
              value={state.avgReplacementDollars}
              onChange={(e) =>
                onChange({ ...state, avgReplacementDollars: Number(e.target.value) })
              }
              className="mt-2 w-full accent-glacial-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {copy.planLabel}
            <select
              value={state.selectedTier}
              onChange={(e) =>
                onChange({ ...state, selectedTier: e.target.value as OperatorPlanTier })
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-900"
            >
              <option value="growth">{copy.planOptions.growth}</option>
              <option value="fleet">{copy.planOptions.fleet}</option>
              <option value="enterprise">{copy.planOptions.enterprise}</option>
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/85 p-5 sm:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                {copy.annualLiftLabel}
              </span>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-emerald-800">
                {copy.paybackPrefix} {roi.paybackDaysInteger}{' '}
                {roi.paybackDaysInteger === 1 ? copy.daySingular : copy.dayPlural}
              </span>
            </div>
            <div className="mt-2 font-mono text-4xl font-bold text-slate-900 sm:text-5xl">
              {formatCents(roi.totalAnnualUpliftCents)}
              <span className="text-base font-medium text-slate-600"> {copy.perYearSuffix}</span>
            </div>
            <p className="mt-2 text-xs text-emerald-900">
              {copy.monthlyPrefix} <strong>{formatCents(roi.totalMonthlyUpliftCents)}</strong>{' '}
              {copy.monthlyVs} <strong>{formatCents(roi.monthlyPlanCents)}</strong>{' '}
              {copy.monthlySuffix}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <PhoneCall className="h-4 w-4 text-dispatch-500" /> {copy.missedCallCardTitle}
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {formatCents(roi.monthlyMissedCallRecoveryCents)}
              {lang === 'en' ? '/mo' : '/mes'}
            </div>
            <p className="mt-1 text-xs text-slate-600">{copy.missedCallCardBody}</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <TrendingUp className="h-4 w-4 text-glacial-500" /> {copy.replacementCardTitle}
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {formatCents(roi.monthlyReplacementLiftCents)}
              {lang === 'en' ? '/mo' : '/mes'}
            </div>
            <p className="mt-1 text-xs text-slate-600">{copy.replacementCardBody}</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 sm:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
                <WalletCards className="h-4 w-4 text-glacial-500" /> {copy.crmSavingsCardTitle}
              </div>
              <span className="font-mono text-xl font-bold text-glacial-600">
                {formatCents(roi.monthlyCrmSeatSavingsCents)}
                {copy.crmSavingsSuffix}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">{copy.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
