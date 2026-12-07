'use client';

import React, { useEffect, useState } from 'react';
import { BadgeCheck, Navigation, Search, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';

interface TrackedJob {
  id: string;
  trackingCode: string;
  homeownerName: string;
  city: string;
  zipCode: string;
  symptomCode: string;
  urgencyLevel: string;
  status: 'confirmed' | 'assigned' | 'en_route' | 'on_site' | 'completed';
  scheduledWindow: string;
  assignedTechName: string | null;
  assignedTechLicense: string | null;
  updatedAt: string;
}

interface DiagnosticSummary {
  id: string;
  jobId: string | null;
  unitId: string;
  techName: string;
  superheatTenths: number;
  subcoolingTenths: number;
  deltaTTenths: number;
  staticPressureHundredths: number;
  verifiedRecordCode: string;
  createdAt: string;
}

const STEPS: Array<TrackedJob['status']> = ['confirmed', 'assigned', 'en_route', 'on_site', 'completed'];

export function LiveDispatchTracker({ latestTrackingCode }: { latestTrackingCode?: string | null }) {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [job, setJob] = useState<TrackedJob | null>(null);
  const [diagnostics, setDiagnostics] = useState<DiagnosticSummary[]>([]);

  const loadJob = async (code?: string) => {
    const qs = code ? `?trackingCode=${encodeURIComponent(code)}` : '';
    const [jobsRes, diagRes] = await Promise.all([
      fetch(`/api/triage${qs}`).then((r) => r.json()),
      fetch('/api/diagnostics').then((r) => r.json()),
    ]);
    const list = (jobsRes.jobs as TrackedJob[]) ?? [];
    setJob(list[0] ?? null);
    setDiagnostics((diagRes.diagnostics as DiagnosticSummary[]) ?? []);
  };

  useEffect(() => {
    if (latestTrackingCode) {
      setQuery(latestTrackingCode);
      loadJob(latestTrackingCode).catch(() => undefined);
    } else {
      loadJob().catch(() => undefined);
    }
  }, [latestTrackingCode]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadJob(query.trim() || undefined).catch(() => undefined);
  };

  const activeStepIdx = job ? STEPS.indexOf(job.status) : -1;
  const matchedDiag = job ? diagnostics.find((d) => d.jobId === job.id) : diagnostics[0];

  return (
    <section id="tracker" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            <Navigation className="h-3.5 w-3.5 text-glacial-500" /> Real-Time Route & Readings
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">{t.trackerTitle}</h2>
          <p className="mt-1 text-sm text-slate-600">{t.trackerSubtitle}</p>
        </div>

        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.trackerLookupPlaceholder}
            className="w-56 rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-mono text-xs text-slate-900 outline-none focus:border-glacial-500"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <Search className="h-3.5 w-3.5" /> {t.trackerSearchBtn}
          </button>
        </form>
      </div>

      {!job ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-6 text-center text-sm text-slate-600">
          No active dispatch ticket loaded yet. Submit the 60-second triage form above or enter a tracking code to view live route progress.
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4">
            <div>
              <div className="font-mono text-xs font-bold text-glacial-600">
                {job.trackingCode} | {job.city}, FL {job.zipCode}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900">{job.scheduledWindow}</div>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900">
              <BadgeCheck className="h-4 w-4 text-glacial-500" />
              {job.assignedTechName
                ? `${job.assignedTechName} (${job.assignedTechLicense ?? 'FL-CAC'})`
                : 'Awaiting Van Assignment in Dispatch Desk'}
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {STEPS.map((step, i) => {
              const reached = i <= activeStepIdx;
              return (
                <div
                  key={step}
                  className={`rounded-xl border px-3 py-2.5 text-center font-mono text-[11px] font-semibold uppercase ${
                    reached
                      ? 'border-glacial-500 bg-glacial-500 text-white'
                      : 'border-slate-200 bg-white/70 text-slate-400'
                  }`}
                >
                  {step.replace('_', ' ')}
                </div>
              );
            })}
          </div>

          {matchedDiag && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/75 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-emerald-900">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> Latest Technician Diagnostic Readings
                </span>
                <span className="font-mono">{matchedDiag.verifiedRecordCode}</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
                <div className="rounded-xl bg-white/80 p-2.5">
                  Superheat: <strong>{(matchedDiag.superheatTenths / 10).toFixed(1)} F</strong>
                </div>
                <div className="rounded-xl bg-white/80 p-2.5">
                  Subcooling: <strong>{(matchedDiag.subcoolingTenths / 10).toFixed(1)} F</strong>
                </div>
                <div className="rounded-xl bg-white/80 p-2.5">
                  Delta-T: <strong>{(matchedDiag.deltaTTenths / 10).toFixed(1)} F</strong>
                </div>
                <div className="rounded-xl bg-white/80 p-2.5">
                  Static: <strong>{(matchedDiag.staticPressureHundredths / 100).toFixed(2)} IWC</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
