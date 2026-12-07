'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Download, Eye, FileCheck2, FileText, Smartphone, Sparkles } from 'lucide-react';
import { useBrand } from '@/components/BrandProvider';

interface CatalogCard {
  slug: string;
  filename: string;
  title: string;
  subtitle: string;
  pages: number;
  fieldsSummary: string;
  staticHref: string;
}

const CATALOG: CatalogCard[] = [
  {
    slug: 'proposal-quote',
    filename: '01-Good-Better-Best-Proposal-and-Rebate-Worksheet.pdf',
    title: 'Good / Better / Best HVAC Proposal & Rebate Worksheet',
    subtitle:
      'Interactive 2-page homeowner proposal pre-calculated with 30% Federal 25C tax credits, OUC/Duke/KUA rebates, Orlando 3,360-CDD kWh savings, and signature approval.',
    pages: 2,
    fieldsSummary: '28+ fillable text, dropdown, checkbox & signature fields',
    staticHref: '/downloads/01-Good-Better-Best-Proposal-and-Rebate-Worksheet.pdf',
  },
  {
    slug: 'diagnostic-epa',
    filename: '02-Field-Diagnostic-and-EPA-2026-Refrigerant-Report.pdf',
    title: 'Field Diagnostic & EPA 2026 Refrigerant Compliance Report',
    subtitle:
      '2-page mechanical telemetry sheet covering superheat, subcooling, delta-T, static pressure, capacitor health, 2026 A2L safety checks, and EPA Section 608 recovery/charge logs.',
    pages: 2,
    fieldsSummary: '32+ fillable telemetry, dropdown, safety & EPA 608 fields',
    staticHref: '/downloads/02-Field-Diagnostic-and-EPA-2026-Refrigerant-Report.pdf',
  },
  {
    slug: 'equipment-passport',
    filename: '03-Equipment-Health-Passport-and-Warranty-Certificate.pdf',
    title: 'Equipment Health Passport & Warranty Certificate',
    subtitle:
      'Executive 1-page homeowner equipment record with model/serial specs, filter dimensions, NFC tap URL, 5-visit maintenance log table, and protection coverage.',
    pages: 1,
    fieldsSummary: '30+ fillable equipment spec, log table & warranty fields',
    staticHref: '/downloads/03-Equipment-Health-Passport-and-Warranty-Certificate.pdf',
  },
  {
    slug: 'comfort-club',
    filename: '04-Comfort-Club-Preventive-Maintenance-Agreement.pdf',
    title: 'Comfort Club Preventive Maintenance Agreement',
    subtitle:
      '1-page membership enrollment & 12-point bi-annual precision tune-up checklist with filter delivery scheduling and heatwave priority dispatch terms.',
    pages: 1,
    fieldsSummary: '24+ fillable plan tier, 12-point checklist & authorization fields',
    staticHref: '/downloads/04-Comfort-Club-Preventive-Maintenance-Agreement.pdf',
  },
  {
    slug: 'operator-playbook',
    filename: '05-HVAC-Operator-Launch-Playbook-and-Setup-Checklist.pdf',
    title: 'HVAC Operator Launch Playbook & Setup Workbook',
    subtitle:
      '2-page deployment & onboarding workbook for Brand Studio, Telnyx 24/7 dispatch, Stripe/Financing Vault, NFC/QR stickers, and Google Play release.',
    pages: 2,
    fieldsSummary: '26+ fillable operator readiness checkboxes & status fields',
    staticHref: '/downloads/05-HVAC-Operator-Launch-Playbook-and-Setup-Checklist.pdf',
  },
];

export function DownloadsHub() {
  const { brand } = useBrand();
  const [homeowner, setHomeowner] = useState('');
  const [city, setCity] = useState('Lake Nona');
  const [tonnage, setTonnage] = useState('40');
  const [seer, setSeer] = useState('12');
  const [utility, setUtility] = useState<'OUC' | 'Duke' | 'KUA'>('OUC');

  const buildUrl = (slug: string, preview: boolean) => {
    const params = new URLSearchParams({
      tonnage,
      seer,
      utility,
      city,
      ...(homeowner.trim() ? { homeowner: homeowner.trim() } : {}),
      ...(preview ? { preview: '1' } : {}),
    });
    return `/api/pdfs/${slug}?${params.toString()}`;
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
              <FileCheck2 className="h-3.5 w-3.5" /> Interactive AcroForm Document Suite
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Executive Fillable HVAC PDFs & Worksheets
            </h1>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">
              Every document below includes live interactive text fields, dropdowns, checkboxes, and signature lines editable in Adobe Acrobat, Chrome, Edge, Apple Preview, and mobile PDF viewers — automatically branded for <strong>{brand.companyName}</strong> ({brand.licenseNumber}).
            </p>
          </div>
          <Link
            href="/platform#download-app"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800"
          >
            <Smartphone className="h-4 w-4 text-sky-300" />
            Download the Mobile & Desktop App Here
          </Link>
        </div>

        {/* Live Pre-Fill Customizer */}
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white/80 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-glacial-600">
            <Sparkles className="h-3.5 w-3.5" /> Optional Live Pre-Fill Parameters (Applied to Downloads Below)
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-5">
            <label className="text-xs font-semibold text-slate-700">
              Homeowner Name
              <input
                value={homeowner}
                onChange={(e) => setHomeowner(e.target.value)}
                placeholder="Optional (leave blank for blank form)"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              City / Submarket
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              System Tonnage
              <select
                value={tonnage}
                onChange={(e) => setTonnage(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs"
              >
                <option value="25">2.5 Ton</option>
                <option value="30">3.0 Ton</option>
                <option value="35">3.5 Ton</option>
                <option value="40">4.0 Ton</option>
                <option value="50">5.0 Ton</option>
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Current Unit SEER
              <select
                value={seer}
                onChange={(e) => setSeer(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs"
              >
                <option value="10">10 SEER</option>
                <option value="12">12 SEER</option>
                <option value="14">14 SEER</option>
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Electric Utility
              <select
                value={utility}
                onChange={(e) => setUtility(e.target.value as 'OUC' | 'Duke' | 'KUA')}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="OUC">OUC</option>
                <option value="Duke">Duke Energy</option>
                <option value="KUA">KUA</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CATALOG.map((item) => (
          <article
            key={item.slug}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 font-mono text-[11px] font-bold text-white">
                  <FileText className="h-3.5 w-3.5 text-sky-300" />
                  {item.pages} {item.pages === 1 ? 'PAGE' : 'PAGES'}
                </span>
                <span className="font-mono text-[11px] font-semibold text-glacial-600">
                  FILLABLE PDF
                </span>
              </div>

              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.subtitle}</p>
              <div className="mt-3 rounded-xl bg-slate-100/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                {item.fieldsSummary}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4">
              <a
                href={buildUrl(item.slug, false)}
                download={item.filename}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-glacial-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-glacial-600"
              >
                <Download className="h-3.5 w-3.5" /> Download Fillable
              </a>
              <a
                href={buildUrl(item.slug, true)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-900 hover:bg-slate-50"
              >
                <Eye className="h-3.5 w-3.5" /> Preview
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
