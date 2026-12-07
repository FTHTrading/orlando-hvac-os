'use client';

import React from 'react';
import Link from 'next/link';
import { Camera, FileDown, ShieldCheck } from 'lucide-react';
import { LiquidGlassCard } from '@/components/ui/LiquidGlassCard';
import { useI18n } from '@/components/I18nProvider';
import { getSiteCopy } from '@/lib/i18n/site-copy';

export function VisualShowcaseGallery() {
  const { lang } = useI18n();
  const copy = getSiteCopy(lang).gallery;

  return (
    <section className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            <Camera className="h-3.5 w-3.5" /> {copy.badge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {copy.title}
          </h2>
        </div>

        <Link
          href="/downloads"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-900 hover:bg-slate-50"
        >
          <FileDown className="h-4 w-4 text-glacial-500" /> {copy.pdfCenterBtn}
        </Link>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {copy.items.map((item) => (
          <LiquidGlassCard key={item.src} className="group overflow-hidden">
            <div className="relative h-44 overflow-hidden rounded-t-3xl bg-slate-900">
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-sky-300 backdrop-blur-sm">
                {item.tag}
              </span>
            </div>
            <div className="p-4">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900">
                <ShieldCheck className="h-4 w-4 shrink-0 text-glacial-500" />
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.caption}</p>
            </div>
          </LiquidGlassCard>
        ))}
      </div>
    </section>
  );
}
