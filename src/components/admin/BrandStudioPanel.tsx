'use client';

import React, { useEffect, useState } from 'react';
import { Building2, CheckCircle2 } from 'lucide-react';
import { useBrand } from '@/components/BrandProvider';

export function BrandStudioPanel() {
  const { brand, refreshBrand } = useBrand();
  const [form, setForm] = useState({
    companyName: brand.companyName,
    shortName: brand.shortName,
    tagline: brand.tagline,
    licenseNumber: brand.licenseNumber,
    dispatchPhone: brand.dispatchPhone,
    serviceRegion: brand.serviceRegion,
    googleReviewUrl: brand.googleReviewUrl,
    financingPartner: brand.financingPartner,
    tuneUpPromoDollars: Math.round(Number(brand.tuneUpPromoCents) / 100) || 69,
    neighborPromoDollars: Math.round(Number(brand.neighborPromoCents) / 100) || 49,
  });
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    setForm({
      companyName: brand.companyName,
      shortName: brand.shortName,
      tagline: brand.tagline,
      licenseNumber: brand.licenseNumber,
      dispatchPhone: brand.dispatchPhone,
      serviceRegion: brand.serviceRegion,
      googleReviewUrl: brand.googleReviewUrl,
      financingPartner: brand.financingPartner,
      tuneUpPromoDollars: Math.round(Number(brand.tuneUpPromoCents) / 100) || 69,
      neighborPromoDollars: Math.round(Number(brand.neighborPromoCents) / 100) || 49,
    });
  }, [brand]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(null);
    const res = await fetch('/api/brand', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      await refreshBrand();
      setSavedMsg('Brand profile updated live across header, footer, and customer flows.');
    } else {
      setSavedMsg(data.error || 'Could not update brand profile.');
    }
  };

  return (
    <section className="glass-panel rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            <Building2 className="h-3.5 w-3.5" /> 30-Second White-Label Setup
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
            Launch & Brand Studio
          </h2>
          <p className="text-xs text-slate-600">
            Configure your HVAC company identity, Florida state license, dispatch line, and promotional rates without touching source code.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-slate-700">
          Company Display Name
          <input
            required
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700">
          Short App Name (PWA / Play Store)
          <input
            required
            value={form.shortName}
            onChange={(e) => setForm({ ...form, shortName: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700 sm:col-span-2">
          Brand Tagline
          <input
            required
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700">
          Mechanical Contractor License #
          <input
            required
            value={form.licenseNumber}
            onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700">
          24/7 Dispatch Phone (E.164)
          <input
            value={form.dispatchPhone}
            onChange={(e) => setForm({ ...form, dispatchPhone: e.target.value })}
            placeholder="(407) XXX-XXXX"
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700">
          Service Counties / Region
          <input
            required
            value={form.serviceRegion}
            onChange={(e) => setForm({ ...form, serviceRegion: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700">
          Financing Partner Label
          <input
            required
            value={form.financingPartner}
            onChange={(e) => setForm({ ...form, financingPartner: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700 sm:col-span-2">
          Google Business Review Link
          <input
            required
            type="url"
            value={form.googleReviewUrl}
            onChange={(e) => setForm({ ...form, googleReviewUrl: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700">
          Seasonal Tune-Up Price ($)
          <input
            type="number"
            min={19}
            max={299}
            value={form.tuneUpPromoDollars}
            onChange={(e) => setForm({ ...form, tuneUpPromoDollars: Number(e.target.value) })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs"
          />
        </label>
        <label className="text-xs font-semibold text-slate-700">
          Same-Street Neighbor Promo ($)
          <input
            type="number"
            min={19}
            max={299}
            value={form.neighborPromoDollars}
            onChange={(e) => setForm({ ...form, neighborPromoDollars: Number(e.target.value) })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs"
          />
        </label>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="rounded-xl bg-glacial-500 px-6 py-3 text-xs font-bold text-white hover:bg-glacial-600"
          >
            Save & Apply Brand Identity
          </button>
        </div>

        {savedMsg && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-900 sm:col-span-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {savedMsg}
          </div>
        )}
      </form>
    </section>
  );
}
