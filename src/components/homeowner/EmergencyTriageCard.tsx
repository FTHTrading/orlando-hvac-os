'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Droplets,
  Gauge,
  PowerOff,
  Thermometer,
  Volume2,
  Wrench,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';

export interface TriageQuoteItem {
  tier: 'good' | 'better' | 'best';
  title: string;
  subtitle: string;
  formattedNetPrice: string;
  formattedMonthly: string;
  termMonths: number;
  warrantyYears: number;
}

export interface TriageSubmissionResult {
  job: {
    id: string;
    trackingCode: string;
    urgencyLevel: string;
    status: string;
    scheduledWindow: string;
    assignedTechName: string | null;
    assignedTechLicense: string | null;
    city: string;
  };
  verifiedRecordCode: string;
  stagedApprovalId: string;
  quotes: TriageQuoteItem[];
}

export function EmergencyTriageCard({
  onDispatched,
}: {
  onDispatched?: (result: TriageSubmissionResult) => void;
}) {
  const { lang, t } = useI18n();
  const [symptomCode, setSymptomCode] = useState<
    'no_cool' | 'water_leak' | 'unusual_noise' | 'thermostat_blank' | 'maintenance'
  >('no_cool');
  const [homeownerName, setHomeownerName] = useState('');
  const [homeownerPhone, setHomeownerPhone] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  const [city, setCity] = useState('Lake Nona');
  const [zipCode, setZipCode] = useState('32827');
  const [utilityProvider, setUtilityProvider] = useState<'OUC' | 'Duke' | 'KUA'>('OUC');
  const [indoorTempF, setIndoorTempF] = useState('84');
  const [vulnerableOccupants, setVulnerableOccupants] = useState(false);
  const [notes, setNotes] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TriageSubmissionResult | null>(null);

  const symptoms = [
    { id: 'no_cool' as const, label: t.symptomNoCool, icon: Thermometer },
    { id: 'water_leak' as const, label: t.symptomWaterLeak, icon: Droplets },
    { id: 'unusual_noise' as const, label: t.symptomUnusualNoise, icon: Volume2 },
    { id: 'thermostat_blank' as const, label: t.symptomThermostatBlank, icon: PowerOff },
    { id: 'maintenance' as const, label: t.symptomMaintenance, icon: Wrench },
  ];

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result.slice(0, 350_000));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          homeownerName,
          homeownerPhone,
          preferredLanguage: lang,
          propertyAddress,
          city,
          zipCode,
          utilityProvider,
          symptomCode,
          indoorTempF: indoorTempF ? Number(indoorTempF) : null,
          vulnerableOccupants,
          notes: notes || null,
          photoDataUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not submit dispatch request');
      }
      setResult(data as TriageSubmissionResult);
      onDispatched?.(data as TriageSubmissionResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="triage" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            <Gauge className="h-3.5 w-3.5" /> 60-Second Dispatch Intake
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.triageTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t.triageSubtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div className="grid gap-3 sm:grid-cols-5">
          {symptoms.map((item) => {
            const Icon = item.icon;
            const selected = symptomCode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSymptomCode(item.id)}
                className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition ${
                  selected
                    ? 'border-dispatch-500 bg-amber-50/90 text-slate-900 shadow-sm'
                    : 'border-slate-200/80 bg-white/70 text-slate-700 hover:border-glacial-500/50'
                }`}
              >
                <Icon className={`h-5 w-5 ${selected ? 'text-dispatch-600' : 'text-glacial-500'}`} />
                <span className="text-xs font-semibold leading-snug">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block text-xs font-semibold text-slate-700">
            {t.fieldFullName}
            <input
              required
              value={homeownerName}
              onChange={(e) => setHomeownerName(e.target.value)}
              placeholder="Maria Silva"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-glacial-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {t.fieldPhone}
            <input
              required
              value={homeownerPhone}
              onChange={(e) => setHomeownerPhone(e.target.value)}
              placeholder="(407) XXX-XXXX"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-glacial-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {t.fieldAddress}
            <input
              required
              value={propertyAddress}
              onChange={(e) => setPropertyAddress(e.target.value)}
              placeholder="10422 Laureate Blvd"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-glacial-500"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {t.fieldCity}
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-glacial-500"
            >
              <option value="Lake Nona">Lake Nona</option>
              <option value="St. Cloud">St. Cloud</option>
              <option value="Kissimmee">Kissimmee</option>
              <option value="Winter Park">Winter Park</option>
              <option value="Dr. Phillips">Dr. Phillips</option>
              <option value="Sanford">Sanford</option>
              <option value="Hunters Creek">Hunters Creek</option>
              <option value="Orlando">Greater Orlando</option>
            </select>
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {t.fieldZip}
            <input
              required
              pattern="\d{5}"
              maxLength={5}
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 outline-none focus:border-glacial-500"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-semibold text-slate-700">
              {t.fieldUtility}
              <select
                value={utilityProvider}
                onChange={(e) => setUtilityProvider(e.target.value as 'OUC' | 'Duke' | 'KUA')}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-glacial-500"
              >
                <option value="OUC">OUC</option>
                <option value="Duke">Duke Energy</option>
                <option value="KUA">KUA</option>
              </select>
            </label>

            <label className="block text-xs font-semibold text-slate-700">
              {t.fieldIndoorTemp}
              <input
                type="number"
                min={55}
                max={110}
                value={indoorTempF}
                onChange={(e) => setIndoorTempF(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 outline-none focus:border-glacial-500"
              />
            </label>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/70 p-4 text-xs font-medium text-slate-800">
            <input
              type="checkbox"
              checked={vulnerableOccupants}
              onChange={(e) => setVulnerableOccupants(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-dispatch-500"
            />
            <span>{t.fieldVulnerable}</span>
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-dashed border-glacial-500/50 bg-sky-50/50 p-4 text-xs font-semibold text-glacial-600">
            <span className="flex items-center gap-2">
              <Camera className="h-4 w-4 shrink-0" />
              {photoName ? `Attached: ${photoName}` : t.fieldPhotoUpload}
            </span>
            <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
          </label>
        </div>

        <label className="block text-xs font-semibold text-slate-700">
          {t.fieldNotes}
          <input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Breaker tripped twice, air handler in garage closet..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-glacial-500"
          />
        </label>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-dispatch-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-dispatch-600 disabled:opacity-60 sm:w-auto"
        >
          {submitting ? t.submitting : t.submitTriage}
        </button>
      </form>

      {result && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-5 text-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-display text-base font-bold text-emerald-900">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              Dispatch Confirmed: <span className="font-mono">{result.job.trackingCode}</span>
            </div>
            <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-semibold text-emerald-800">
              Verified Record: {result.verifiedRecordCode}
            </span>
          </div>
          <p className="mt-2 text-xs text-emerald-900">
            Priority: <strong className="uppercase">{result.job.urgencyLevel}</strong> | Window:{' '}
            <strong>{result.job.scheduledWindow}</strong>
          </p>
        </div>
      )}
    </section>
  );
}
