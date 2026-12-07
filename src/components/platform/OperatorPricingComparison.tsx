'use client';

import React from 'react';
import { Check, CheckCircle2, X } from 'lucide-react';
import { formatCents } from '@/lib/finance/money';
import { OPERATOR_PLANS, type OperatorPlanTier } from '@/lib/finance/operator-roi';
import { useI18n } from '@/components/I18nProvider';
import { getSiteCopy } from '@/lib/i18n/site-copy';

export function OperatorPricingComparison({
  selectedTier,
  onSelectTier,
}: {
  selectedTier: OperatorPlanTier;
  onSelectTier: (tier: OperatorPlanTier) => void;
}) {
  const { lang } = useI18n();
  const copy = getSiteCopy(lang).pricing;

  return (
    <section id="pricing" className="space-y-8">
      {/* Legacy vs HVAC OS Matrix */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {copy.comparisonTitle}
        </h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-3 pr-4 font-semibold uppercase">{copy.colCapability}</th>
                <th className="py-3 pr-4 font-semibold uppercase">{copy.colLegacy}</th>
                <th className="py-3 font-semibold uppercase text-glacial-600">{copy.colHvacOs}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70">
              {copy.comparisonRows.map((row) => (
                <tr key={row.capability}>
                  <td className="py-3.5 pr-4 font-bold text-slate-900">{row.capability}</td>
                  <td className="py-3.5 pr-4 text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <X className="h-3.5 w-3.5 shrink-0 text-red-500" />
                      {row.legacy}
                    </span>
                  </td>
                  <td className="py-3.5 font-semibold text-slate-900">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      {row.hvacOs}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3-Tier Flat Pricing Cards */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            {copy.pricingBadge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {copy.pricingTitle}
          </h2>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {OPERATOR_PLANS.map((plan) => {
            const localized = copy.plans[plan.tier];
            const active = selectedTier === plan.tier;
            const isPopular = plan.tier === 'fleet';
            return (
              <div
                key={plan.tier}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                  active || isPopular
                    ? 'border-glacial-500 bg-sky-50/75 shadow-md'
                    : 'border-slate-200/90 bg-white/85'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase text-glacial-600">
                      {localized.badge}
                    </span>
                    {active && (
                      <span className="rounded-full bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        {copy.selectedBadge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                    {localized.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{localized.tagline}</p>

                  <div className="mt-4 rounded-xl bg-slate-900/5 p-4">
                    <div className="font-mono text-3xl font-bold text-slate-900">
                      {formatCents(plan.monthlyCents)}
                      <span className="text-xs font-medium text-slate-500"> {copy.perMonth}</span>
                    </div>
                    <div className="mt-1 text-xs font-semibold text-glacial-600">
                      {localized.includedVansLabel}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs text-slate-700">
                    {localized.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-glacial-500" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTier(plan.tier)}
                  className={`mt-6 w-full rounded-xl px-4 py-3 text-xs font-bold transition ${
                    active
                      ? 'bg-dispatch-500 text-white hover:bg-dispatch-600'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {active ? copy.selectedContinueBtn : `${copy.selectPlanPrefix} ${localized.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
