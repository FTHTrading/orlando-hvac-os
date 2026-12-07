'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, FileDown, Rocket, ShieldCheck } from 'lucide-react';
import type { CalculatorSharedState } from './OperatorRoiCalculator';
import { calculateOperatorRevenueUplift } from '@/lib/finance/operator-roi';
import { formatCents } from '@/lib/finance/money';

interface SignupResult {
  reservationCode: string;
  verifiedRecordCode: string;
  stagedApprovalId: string;
  playbookPdfUrl: string;
  signup: {
    companyName: string;
    metroArea: string;
    planTier: string;
    formattedMonthlyPlan: string;
    formattedEstimatedAnnualLift: string;
  };
}

export function OperatorSignupForm({ calcState }: { calcState: CalculatorSharedState }) {
  const [companyName, setCompanyName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [metroArea, setMetroArea] = useState('Greater Orlando / Central FL');
  const [zipCode, setZipCode] = useState('32827');
  const [currentSoftware, setCurrentSoftware] = useState('ServiceTitan / Housecall Pro');
  const [needsTelnyxNumber, setNeedsTelnyxNumber] = useState(true);
  const [needsNfcPack, setNeedsNfcPack] = useState(true);
  const [needsPlayStore, setNeedsPlayStore] = useState(true);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SignupResult | null>(null);

  const projectedRoi = calculateOperatorRevenueUplift(calcState);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/operator-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          ownerName,
          email,
          phone,
          metroArea,
          zipCode,
          fleetSize: calcState.serviceVans,
          planTier: calcState.selectedTier,
          currentSoftware,
          needsTelnyxNumber,
          needsNfcPack,
          needsPlayStore,
          missedCallsPerWeek: calcState.missedCallsPerWeek,
          avgRepairDollars: calcState.avgRepairDollars,
          avgReplacementDollars: calcState.avgReplacementDollars,
          notes: notes || null,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not complete reservation');
      }
      setResult(data as SignupResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="operator-signup" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            <Rocket className="h-3.5 w-3.5" /> 60-Second Branch Launch Reservation
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Claim Your Metro Territory & White-Label HVAC OS
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Reserve your branded instance (`yourcompany.unykorn.ai` or custom domain), starter NFC equipment sticker pack, and local Telnyx 24/7 dispatch number.
          </p>

          <div className="mt-6 space-y-3 rounded-2xl border border-slate-200/80 bg-white/80 p-5 text-xs">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>Selected Plan Tier</span>
              <span className="font-mono uppercase text-glacial-600">
                {calcState.selectedTier} ({formatCents(projectedRoi.monthlyPlanCents)}/mo)
              </span>
            </div>
            <div className="flex justify-between font-semibold text-slate-700">
              <span>Fleet Size Configured</span>
              <span className="font-mono text-slate-900">{calcState.serviceVans} Service Vans</span>
            </div>
            <div className="flex justify-between font-semibold text-slate-700">
              <span>Projected Annual Uplift</span>
              <span className="font-mono text-emerald-700">
                {formatCents(projectedRoi.totalAnnualUpliftCents)}/yr
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-xs text-sky-900">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-glacial-600" />
            <span>
              Zero spam, zero per-seat surprises. Your onboarding specialist reviews your reservation and sends your Brand Studio & API Vault launch link.
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200/80 bg-white/85 p-6 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-semibold text-slate-700">
              HVAC Company Name
              <input
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Sunshine State Air & Heat LLC"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Owner / GM Full Name
              <input
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Jordan Ramirez"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Work Email
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@sunshinestatehvac.com"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Mobile / Dispatch Phone
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+14075550175"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Primary Metro / Territory
              <input
                required
                value={metroArea}
                onChange={(e) => setMetroArea(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Primary HQ ZIP Code
              <input
                required
                pattern="\d{5}"
                maxLength={5}
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm"
              />
            </label>
          </div>

          <label className="block text-xs font-semibold text-slate-700">
            Current Dispatch / CRM Software
            <select
              value={currentSoftware}
              onChange={(e) => setCurrentSoftware(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
            >
              <option value="ServiceTitan">ServiceTitan</option>
              <option value="Housecall Pro">Housecall Pro</option>
              <option value="Jobber / Workiz">Jobber / Workiz</option>
              <option value="Spreadsheets / Paper">Spreadsheets / Paper Invoices</option>
              <option value="New Launch">New HVAC Branch Launch</option>
            </select>
          </label>

          <div className="grid gap-2 sm:grid-cols-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-800">
              <input
                type="checkbox"
                checked={needsTelnyxNumber}
                onChange={(e) => setNeedsTelnyxNumber(e.target.checked)}
              />
              24/7 Local Telnyx Number
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-800">
              <input
                type="checkbox"
                checked={needsNfcPack}
                onChange={(e) => setNeedsNfcPack(e.target.checked)}
              />
              Starter NFC Sticker Pack
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-800">
              <input
                type="checkbox"
                checked={needsPlayStore}
                onChange={(e) => setNeedsPlayStore(e.target.checked)}
              />
              Google Play Android App
            </label>
          </div>

          <input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional notes (e.g. target go-live date, counties served, languages needed)"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          />

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800">
              <AlertCircle className="h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-2xl bg-dispatch-500 px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-dispatch-600 disabled:opacity-60"
          >
            {submitting ? 'Reserving Your Branch...' : 'Reserve My Territory & Generate Launch Playbook'}
          </button>

          {result && (
            <div className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-display text-base font-bold text-emerald-900">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  Territory Reserved: <span className="font-mono">{result.reservationCode}</span>
                </div>
                <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-emerald-800">
                  Record: {result.verifiedRecordCode}
                </span>
              </div>
              <p className="text-xs text-emerald-900">
                <strong>{result.signup.companyName}</strong> ({result.signup.metroArea}) —{' '}
                {result.signup.planTier.toUpperCase()} ({result.signup.formattedMonthlyPlan}/mo). Onboarding queue ID:{' '}
                <span className="font-mono">{result.stagedApprovalId}</span>.
              </p>
              <a
                href={result.playbookPdfUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                <FileDown className="h-4 w-4 text-sky-300" /> Download Your Branded Launch Playbook PDF
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
