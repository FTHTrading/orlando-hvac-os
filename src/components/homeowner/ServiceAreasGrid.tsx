'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, MapPin } from 'lucide-react';
import { CENTRAL_FLORIDA_SUBMARKETS } from '@/lib/seo/submarkets';
import { useI18n } from '@/components/I18nProvider';
import { getSiteCopy } from '@/lib/i18n/site-copy';

export function ServiceAreasGrid() {
  const { lang } = useI18n();
  const copy = getSiteCopy(lang).serviceAreas;

  return (
    <section className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            <MapPin className="h-3.5 w-3.5 text-glacial-500" /> {copy.badge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">{copy.title}</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/guides/r410a-to-a2l-florida-2026"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <BookOpen className="h-3.5 w-3.5 text-glacial-500" /> {copy.guideA2lBtn}
          </Link>
          <Link
            href="/guides/repair-vs-replace-orlando-ac"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <BookOpen className="h-3.5 w-3.5 text-dispatch-500" /> {copy.guideRepairBtn}
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CENTRAL_FLORIDA_SUBMARKETS.map((sub) => (
          <Link
            key={sub.slug}
            href={`/service-areas/${sub.slug}`}
            className="group rounded-2xl border border-slate-200/80 bg-white/75 p-4 transition hover:border-glacial-500/60"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-bold text-slate-900">{sub.name}</span>
              <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-glacial-500" />
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              {copy.countySuffix} {sub.county} | {sub.zipCodes.join(', ')}
            </div>
            <p className="mt-2 line-clamp-2 text-xs text-slate-600">
              {copy.summaries[sub.slug] ?? sub.localSummary}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
