'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  Nfc,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';

interface NfcResolvedPayload {
  tag: {
    tagType: 'unit' | 'tech' | 'van' | 'promo';
    tagId: string;
    label: string;
    scanCount: number;
    metadata: Record<string, string | number | boolean>;
  } | null;
  unit: {
    id: string;
    unitLabel: string;
    manufacturer: string;
    modelNumber: string;
    serialNumber: string;
    tonnageTenths: number;
    seer2Tenths: number;
    refrigerantType: string;
    filterSize: string;
    installYear: number;
    warrantyExpiresAt: string | null;
    city: string;
    zipCode: string;
    utilityProvider: 'OUC' | 'Duke' | 'KUA';
  } | null;
  van: {
    id: string;
    vanCode: string;
    techName: string;
    techLicense: string;
    countyZone: string;
    stockAudit: Record<string, number>;
  } | null;
  diagnostics: Array<{
    id: string;
    techName: string;
    superheatTenths: number;
    subcoolingTenths: number;
    deltaTTenths: number;
    verifiedRecordCode: string;
    createdAt: string;
  }>;
}

export function NfcTapView({ tagType, tagId }: { tagType: string; tagId: string }) {
  const { lang } = useI18n();
  const [data, setData] = useState<NfcResolvedPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionBanner, setActionBanner] = useState<string | null>(null);

  // Neighbor $49 promo claim form
  const [promoName, setPromoName] = useState('');
  const [promoPhone, setPromoPhone] = useState('');
  const [promoAddress, setPromoAddress] = useState('');

  // Van stock audit state
  const [vanStock, setVanStock] = useState({
    capacitors_45_5: 8,
    contactors_30a: 6,
    r454b_cylinders: 2,
    r410a_cylinders: 2,
    float_switches: 10,
    uv_bulbs: 4,
  });

  const loadTag = async () => {
    setLoading(true);
    const res = await fetch(
      `/api/nfc/resolve?tagType=${encodeURIComponent(tagType)}&tagId=${encodeURIComponent(tagId)}`
    );
    if (res.ok) {
      const json = await res.json();
      setData(json as NfcResolvedPayload);
      if (json.van?.stockAudit && Object.keys(json.van.stockAudit).length > 0) {
        setVanStock((prev) => ({ ...prev, ...json.van.stockAudit }));
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadTag().catch(() => setLoading(false));
  }, [tagType, tagId]);

  const handleProvisionDemoTag = async () => {
    const payload =
      tagType === 'unit'
        ? {
            action: 'register_tag',
            tagType: 'unit',
            tagId,
            label: `Air Handler & Condenser Passport (${tagId})`,
            metadata: { city: 'Lake Nona', zipCode: '32827', utilityProvider: 'OUC' },
            unitSpecs: {
              unitLabel: 'Main Home 4.0T Variable-Speed Heat Pump',
              manufacturer: 'Carrier Infinity',
              modelNumber: '25VNA848A003',
              serialNumber: '3124E88412',
              tonnageTenths: 40,
              seer2Tenths: 185,
              refrigerantType: 'R-454B',
              filterSize: '20x25x4 MERV-13',
              installYear: 2024,
              warrantyExpiresAt: '2034-06-15',
              city: 'Lake Nona',
              zipCode: '32827',
              utilityProvider: 'OUC',
            },
          }
        : tagType === 'van'
          ? {
              action: 'register_tag',
              tagType: 'van',
              tagId,
              label: `Service Van (${tagId})`,
              vanSpecs: {
                vanCode: tagId,
                techName: 'Mateo Alvarez',
                techLicense: 'FL-CAC1821904',
                countyZone: 'Orange / Osceola',
                status: 'available',
              },
            }
          : {
              action: 'register_tag',
              tagType,
              tagId,
              label: `${tagType.toUpperCase()} NFC Tag (${tagId})`,
              metadata: { city: 'Orlando', zipCode: '32827' },
            };

    const res = await fetch('/api/nfc/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await loadTag();
    }
  };

  const handleUnitOneTapDispatch = async () => {
    if (!data?.unit) return;
    const res = await fetch('/api/triage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        homeownerName: 'Equipment Passport Homeowner',
        homeownerPhone: '+14075550199',
        preferredLanguage: lang,
        propertyAddress: `${data.unit.city} NFC Unit ${data.unit.unitLabel}`,
        city: data.unit.city,
        zipCode: data.unit.zipCode,
        utilityProvider: data.unit.utilityProvider,
        unitId: data.unit.id,
        symptomCode: 'no_cool',
        tonnageTenths: data.unit.tonnageTenths,
        unitAgeYears: Math.max(1, 2026 - data.unit.installYear),
        sourceChannel: 'nfc',
      }),
    });
    const out = await res.json();
    if (res.ok && out.ok) {
      setActionBanner(
        `Emergency dispatch confirmed (${out.job.trackingCode}). Verified Record: ${out.verifiedRecordCode}`
      );
    }
  };

  const handleTechClock = async (eventType: 'clock_in' | 'clock_out' | 'arrive_site' | 'depart_site') => {
    const res = await fetch('/api/nfc/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'tech_clock_event',
        tagId,
        techName: 'Mateo Alvarez',
        eventType,
      }),
    });
    const out = await res.json();
    if (res.ok) {
      setActionBanner(`Logged ${eventType.replace('_', ' ')} (${out.verifiedRecordCode}).`);
    }
  };

  const handleVanAuditSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/nfc/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'van_stock_audit',
        vanId: data?.van?.id ?? tagId,
        stockAudit: vanStock,
      }),
    });
    if (res.ok) {
      setActionBanner('Daily van stock audit saved and verified.');
    }
  };

  const handleClaimPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/nfc/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'claim_street_promo',
        tagId,
        homeownerName: promoName,
        homeownerPhone: promoPhone,
        propertyAddress: promoAddress,
        city: String(data?.tag?.metadata.city ?? 'Lake Nona'),
        zipCode: String(data?.tag?.metadata.zipCode ?? '32827'),
        language: lang,
      }),
    });
    const out = await res.json();
    if (res.ok && out.ok) {
      setActionBanner(
        `Same-Street $49 Check reserved (${out.job.trackingCode}). Window: ${out.job.scheduledWindow}`
      );
    }
  };

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 font-mono text-xs font-bold uppercase text-sky-900">
            <Nfc className="h-4 w-4" /> NFC Tap-and-Go: {tagType} / {tagId}
          </span>
          <div className="flex gap-2 font-mono text-xs">
            <Link href="/tap/unit/UNIT-CLIMATE-01" className="rounded-lg bg-white px-2.5 py-1 border border-slate-200">
              Unit Tag
            </Link>
            <Link href="/tap/tech/TECH-MATEO-01" className="rounded-lg bg-white px-2.5 py-1 border border-slate-200">
              Tech Badge
            </Link>
            <Link href="/tap/van/VAN-407-01" className="rounded-lg bg-white px-2.5 py-1 border border-slate-200">
              Van Audit
            </Link>
            <Link href="/tap/promo/STREET-49-LAKENONA" className="rounded-lg bg-white px-2.5 py-1 border border-slate-200">
              Yard Promo
            </Link>
          </div>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-slate-600">Resolving NFC service tag...</p>
        ) : !data?.tag ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/75 p-6">
            <h1 className="font-display text-xl font-bold text-slate-900">
              Unassigned NFC Tag ({tagType.toUpperCase()}: {tagId})
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              This NFC sticker has not been bound to an air handler, van, badge, or neighborhood promo yet.
            </p>
            <button
              type="button"
              onClick={handleProvisionDemoTag}
              className="mt-4 rounded-xl bg-glacial-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-glacial-600"
            >
              Bind & Provision This {tagType.toUpperCase()} NFC Tag
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {tagType === 'unit' && data.unit && (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <ShieldCheck className="h-4 w-4" /> Equipment Health Passport
                    </div>
                    <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      {data.unit.unitLabel}
                    </h1>
                    <p className="font-mono text-xs text-slate-600">
                      {data.unit.manufacturer} | Model {data.unit.modelNumber} | Serial {data.unit.serialNumber}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleUnitOneTapDispatch}
                    className="inline-flex items-center gap-2 rounded-2xl bg-dispatch-500 px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-dispatch-600"
                  >
                    <PhoneCall className="h-4 w-4" /> My AC Is Not Cooling — Dispatch Now
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-3.5">
                    <div className="text-[11px] text-slate-500">Capacity / SEER2</div>
                    <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                      {(data.unit.tonnageTenths / 10).toFixed(1)}T / {(data.unit.seer2Tenths / 10).toFixed(1)}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-3.5">
                    <div className="text-[11px] text-slate-500">Refrigerant</div>
                    <div className="mt-1 font-mono text-sm font-bold text-glacial-600">
                      {data.unit.refrigerantType}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-3.5">
                    <div className="text-[11px] text-slate-500">Filter Size</div>
                    <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                      {data.unit.filterSize}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-3.5">
                    <div className="text-[11px] text-slate-500">Warranty Through</div>
                    <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                      {data.unit.warrantyExpiresAt ?? 'Standard'}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white/80 p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                      <ClipboardList className="h-4 w-4 text-glacial-500" /> Verified Service & Diagnostic History
                    </h2>
                    <Link href="/tech" className="text-xs font-bold text-glacial-600 hover:underline">
                      Open Tech Diagnostic View
                    </Link>
                  </div>
                  {data.diagnostics.length === 0 ? (
                    <p className="mt-3 text-xs text-slate-600">
                      No diagnostic logs recorded on this unit yet. Technicians can tap and log from Field Tech mode.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2">
                      {data.diagnostics.map((d) => (
                        <div key={d.id} className="flex flex-wrap justify-between rounded-xl bg-slate-50 p-3 font-mono text-xs">
                          <span>
                            {d.techName} | SH {(d.superheatTenths / 10).toFixed(1)}F / SC{' '}
                            {(d.subcoolingTenths / 10).toFixed(1)}F / dT {(d.deltaTTenths / 10).toFixed(1)}F
                          </span>
                          <span className="font-bold text-emerald-700">{d.verifiedRecordCode}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {tagType === 'tech' && (
              <div className="space-y-4">
                <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900">
                  <BadgeCheck className="h-6 w-6 text-glacial-500" /> {data.tag.label}
                </h1>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleTechClock('clock_in')}
                    className="rounded-2xl bg-glacial-500 px-5 py-4 text-sm font-bold text-white"
                  >
                    Tap to Clock In
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTechClock('arrive_site')}
                    className="rounded-2xl bg-slate-900 px-5 py-4 text-sm font-bold text-white"
                  >
                    Log Job Site Arrival
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTechClock('depart_site')}
                    className="rounded-2xl border border-slate-300 bg-white px-5 py-4 text-sm font-bold text-slate-900"
                  >
                    Log Job Site Departure
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTechClock('clock_out')}
                    className="rounded-2xl border border-slate-300 bg-white px-5 py-4 text-sm font-bold text-slate-900"
                  >
                    Tap to Clock Out
                  </button>
                </div>
              </div>
            )}

            {tagType === 'van' && (
              <form onSubmit={handleVanAuditSave} className="space-y-4">
                <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900">
                  <Truck className="h-6 w-6 text-glacial-500" /> Daily Truck Stock Audit ({data.tag.label})
                </h1>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {Object.entries(vanStock).map(([key, count]) => (
                    <label key={key} className="rounded-2xl border border-slate-200 bg-white/80 p-3 text-xs font-semibold">
                      {key.replace(/_/g, ' ').toUpperCase()}
                      <input
                        type="number"
                        min={0}
                        value={count}
                        onChange={(e) => setVanStock({ ...vanStock, [key]: Number(e.target.value) })}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm font-bold"
                      />
                    </label>
                  ))}
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-2xl bg-glacial-500 px-6 py-3.5 text-sm font-bold text-white"
                >
                  <Wrench className="h-4 w-4" /> Verify & Save Truck Inventory
                </button>
              </form>
            )}

            {tagType === 'promo' && (
              <form onSubmit={handleClaimPromo} className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  <Sparkles className="h-3.5 w-3.5" /> Same-Street Neighbor Offer
                </span>
                <h1 className="font-display text-2xl font-bold text-slate-900">
                  Claim $49 Precision Diagnostic / Tune-Up While Our Van Is on Your Street
                </h1>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    required
                    value={promoName}
                    onChange={(e) => setPromoName(e.target.value)}
                    placeholder="Your Name"
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                  />
                  <input
                    required
                    value={promoPhone}
                    onChange={(e) => setPromoPhone(e.target.value)}
                    placeholder="Mobile Phone"
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                  />
                  <input
                    required
                    value={promoAddress}
                    onChange={(e) => setPromoAddress(e.target.value)}
                    placeholder="Street Address"
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-2xl bg-dispatch-500 px-6 py-3.5 text-sm font-bold text-white hover:bg-dispatch-600"
                >
                  Reserve $49 Neighborhood Slot
                </button>
              </form>
            )}

            {actionBanner && (
              <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> {actionBanner}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
