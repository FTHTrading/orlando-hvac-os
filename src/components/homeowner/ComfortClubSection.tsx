'use client';

import React, { useState } from 'react';
import { CalendarCheck2, CheckCircle2, Shield } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';

export function ComfortClubSection() {
  const { lang, t } = useI18n();
  const [homeownerName, setHomeownerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lake Nona');
  const [zipCode, setZipCode] = useState('32827');
  const [filterSize, setFilterSize] = useState('20x25x1');
  const [planTier, setPlanTier] = useState<'essential' | 'priority_plus'>('essential');
  const [saving, setSaving] = useState(false);
  const [confirmed, setConfirmed] = useState<{
    id: string;
    nextTuneUpDate: string;
    nextFilterReminderDate: string;
    formattedRate: string;
  } | null>(null);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/comfort-club', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          homeownerName,
          phone,
          city,
          zipCode,
          filterSize,
          planTier,
          language: lang,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setConfirmed(data.member);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="comfort-club" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            <Shield className="h-3.5 w-3.5" /> Bi-Annual Preventive Care
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.comfortTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.comfortSubtitle}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPlanTier('essential')}
              className={`rounded-2xl border p-4 text-left transition ${
                planTier === 'essential'
                  ? 'border-glacial-500 bg-sky-50/80'
                  : 'border-slate-200 bg-white/75'
              }`}
            >
              <div className="font-mono text-xs font-bold text-glacial-600">$19.00 / MO</div>
              <div className="mt-1 font-display text-base font-bold text-slate-900">Essential Care</div>
              <p className="mt-1 text-xs text-slate-600">
                2 precision tune-ups/yr, 15% repair savings, automated filter reminders.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setPlanTier('priority_plus')}
              className={`rounded-2xl border p-4 text-left transition ${
                planTier === 'priority_plus'
                  ? 'border-glacial-500 bg-sky-50/80'
                  : 'border-slate-200 bg-white/75'
              }`}
            >
              <div className="font-mono text-xs font-bold text-dispatch-600">$29.00 / MO</div>
              <div className="mt-1 font-display text-base font-bold text-slate-900">Priority Heatwave Plus</div>
              <p className="mt-1 text-xs text-slate-600">
                Same-day 90F+ heatwave priority dispatch, drain line bio-treatment & MERV filter delivery.
              </p>
            </button>
          </div>
        </div>

        <form onSubmit={handleJoin} className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={homeownerName}
              onChange={(e) => setHomeownerName(e.target.value)}
              placeholder="Homeowner Name"
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            />
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(407) XXX-XXXX"
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            />
            <input
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            />
            <input
              required
              pattern="\d{5}"
              maxLength={5}
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              placeholder="ZIP Code"
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900"
            />
          </div>
          <input
            value={filterSize}
            onChange={(e) => setFilterSize(e.target.value)}
            placeholder="Filter Size (e.g. 20x25x1)"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900"
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-glacial-500 px-5 py-3 text-sm font-bold text-white hover:bg-glacial-600"
          >
            <CalendarCheck2 className="h-4 w-4" />
            {saving ? 'Activating...' : t.comfortJoinBtn}
          </button>

          {confirmed && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <strong>{confirmed.id}</strong> active ({confirmed.formattedRate}/mo). First tune-up queued{' '}
                <span className="font-mono">{confirmed.nextTuneUpDate}</span>.
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
