'use client';

import React from 'react';
import { Calculator, PhoneCall, TrendingUp, WalletCards } from 'lucide-react';
import { formatCents } from '@/lib/finance/money';
import {
  calculateOperatorRevenueUplift,
  type OperatorPlanTier,
} from '@/lib/finance/operator-roi';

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
  const roi = calculateOperatorRevenueUplift(state);

  return (
    <section id="roi-calculator" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            <Calculator className="h-3.5 w-3.5" /> Exact Integer Revenue Recovery Calculator
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            How Much Revenue Is Your Fleet Leaving on the Table?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Adjust your real truck count and weekly missed-call volume to model deterministic monthly recovery and per-seat software savings.
          </p>
        </div>
        <button
          type="button"
          onClick={onReserveClick}
          className="rounded-xl bg-dispatch-500 px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-dispatch-600"
        >
          Lock This Territory & Plan
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white/80 p-5 lg:col-span-5">
          <label className="block text-xs font-semibold text-slate-700">
            Active Service Vans: <span className="font-mono text-glacial-600">{state.serviceVans} Vans</span>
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
            Missed Calls / After-Hours Voicemails per Week:{' '}
            <span className="font-mono text-dispatch-600">{state.missedCallsPerWeek} calls/wk</span>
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
            Average Repair Ticket:{' '}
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
            Average High-Efficiency Replacement Ticket:{' '}
            <span className="font-mono text-slate-900">${state.avgReplacementDollars.toLocaleString()}</span>
            <input
              type="range"
              min={6500}
              max={20000}
              step={500}
              value={state.avgReplacementDollars}
              onChange={(e) => onChange({ ...state, avgReplacementDollars: Number(e.target.value) })}
              className="mt-2 w-full accent-glacial-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            Selected OS Plan Tier
            <select
              value={state.selectedTier}
              onChange={(e) =>
                onChange({ ...state, selectedTier: e.target.value as OperatorPlanTier })
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-900"
            >
              <option value="growth">Growth Branch ($299/mo flat)</option>
              <option value="fleet">Regional Fleet OS ($599/mo flat)</option>
              <option value="enterprise">Multi-Market Enterprise ($1,299/mo flat)</option>
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/85 p-5 sm:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Projected Annual Revenue Lift & Software Savings
              </span>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-emerald-800">
                Est. Payback: {roi.paybackDaysInteger} {roi.paybackDaysInteger === 1 ? 'Day' : 'Days'}
              </span>
            </div>
            <div className="mt-2 font-mono text-4xl font-bold text-slate-900 sm:text-5xl">
              {formatCents(roi.totalAnnualUpliftCents)}
              <span className="text-base font-medium text-slate-600"> / yr</span>
            </div>
            <p className="mt-2 text-xs text-emerald-900">
              Monthly total: <strong>{formatCents(roi.totalMonthlyUpliftCents)}/mo</strong> vs.{' '}
              <strong>{formatCents(roi.monthlyPlanCents)}/mo</strong> flat platform fee.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <PhoneCall className="h-4 w-4 text-dispatch-500" /> Missed-Call Recovery (35%)
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {formatCents(roi.monthlyMissedCallRecoveryCents)}/mo
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Instant EN/ES/PT Telnyx text-back captures callers before they dial the next Google result.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <TrendingUp className="h-4 w-4 text-glacial-500" /> Replacement Close Lift
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {formatCents(roi.monthlyReplacementLiftCents)}/mo
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Good/Better/Best side-by-side proposals with 30% tax credits and kWh ROI math.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 sm:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
                <WalletCards className="h-4 w-4 text-glacial-500" /> Per-Seat CRM Savings vs. Legacy $350/Van Tools
              </div>
              <span className="font-mono text-xl font-bold text-glacial-600">
                {formatCents(roi.monthlyCrmSeatSavingsCents)}/mo saved
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Deterministic arithmetic projection calculated directly from your inputs above; actual results vary by call volume, close rate, and market seasonality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
