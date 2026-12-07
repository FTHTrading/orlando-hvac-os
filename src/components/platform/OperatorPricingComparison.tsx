'use client';

import React from 'react';
import { Check, CheckCircle2, X } from 'lucide-react';
import { formatCents } from '@/lib/finance/money';
import { OPERATOR_PLANS, type OperatorPlanTier } from '@/lib/finance/operator-roi';

const COMPARISON_ROWS = [
  {
    capability: 'Pricing Structure',
    legacy: '$300-$450 per technician/month + add-on fees',
    hvacOs: 'Flat branch rate — zero per-tech seat penalties',
  },
  {
    capability: 'After-Hours & Missed Calls',
    legacy: 'Voicemail box or expensive third-party call center',
    hvacOs: '24/7 Telnyx Voice/SMS triage + instant EN/ES/PT text-back',
  },
  {
    capability: 'Equipment Stickers & Repeat Calls',
    legacy: 'Paper stickers that fade in Florida humidity',
    hvacOs: 'Tap-and-go NFC + scannable QR Equipment Health Passports',
  },
  {
    capability: '2026 EPA A2L & Proposal Quotes',
    legacy: 'Manual calculators & unformatted quote sheets',
    hvacOs: 'Integer 30% Tax Credit + Utility Rebates + Fillable AcroForm PDFs',
  },
  {
    capability: 'AI Search & Local Submarket SEO',
    legacy: 'Separate $2,000/mo agency retainer required',
    hvacOs: 'Built-in JSON-LD local pages, llms.txt & AI booking APIs',
  },
  {
    capability: 'Customer Data & Outbound Control',
    legacy: 'Platform lock-in & generic auto-blasts',
    hvacOs: 'Your own PostgreSQL + encrypted API Vault + Owner Approval Queue',
  },
];

export function OperatorPricingComparison({
  selectedTier,
  onSelectTier,
}: {
  selectedTier: OperatorPlanTier;
  onSelectTier: (tier: OperatorPlanTier) => void;
}) {
  return (
    <section id="pricing" className="space-y-8">
      {/* Legacy vs HVAC OS Matrix */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Why HVAC Owners Replace Legacy Per-Seat Software in One Weekend
        </h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-3 pr-4 font-semibold uppercase">Capability</th>
                <th className="py-3 pr-4 font-semibold uppercase">Legacy HVAC Tools</th>
                <th className="py-3 font-semibold uppercase text-glacial-600">hvac.unykorn.ai OS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70">
              {COMPARISON_ROWS.map((row) => (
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
            Flat-Rate Branch Licensing | Bring Your Own API Keys | Zero Long-Term Lock-In
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Pick Your Fleet Plan & Reserve Your Metro Territory
          </h2>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {OPERATOR_PLANS.map((plan) => {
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
                      {plan.badge}
                    </span>
                    {active && (
                      <span className="rounded-full bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        SELECTED
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900">{plan.name}</h3>
                  <p className="mt-1 text-xs text-slate-600">{plan.tagline}</p>

                  <div className="mt-4 rounded-xl bg-slate-900/5 p-4">
                    <div className="font-mono text-3xl font-bold text-slate-900">
                      {formatCents(plan.monthlyCents)}
                      <span className="text-xs font-medium text-slate-500"> / mo</span>
                    </div>
                    <div className="mt-1 text-xs font-semibold text-glacial-600">
                      {plan.includedVansLabel}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs text-slate-700">
                    {plan.features.map((f) => (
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
                  {active ? 'Selected — Continue to Territory Signup' : `Select ${plan.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
