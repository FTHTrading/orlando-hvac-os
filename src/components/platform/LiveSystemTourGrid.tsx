'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, FileDown, Nfc, Shield, Sparkles, Wrench } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { getSiteCopy } from '@/lib/i18n/site-copy';

const MODULE_ICONS: Record<string, { image: string; icon: typeof Sparkles }> = {
  '/?view=homeowner': { image: '/images/photos/carrier-heat-pump.jpg', icon: Sparkles },
  '/tech': { image: '/images/photos/hvac-field-service.jpg', icon: Wrench },
  '/admin': { image: '/images/photos/ductwork-precision.jpg', icon: Shield },
  '/tap/unit/UNIT-CLIMATE-01': { image: '/images/photos/smart-thermostat-live.jpg', icon: Nfc },
  '/downloads': { image: '/images/photos/hero-lake-nona-home.jpg', icon: FileDown },
};

export function LiveSystemTourGrid() {
  const { lang } = useI18n();
  const copy = getSiteCopy(lang).liveTour;

  return (
    <section id="live-tour" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            {copy.badge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{copy.subtitle}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {copy.modules.map((mod) => {
          const meta = MODULE_ICONS[mod.href] ?? {
            image: '/images/photos/hero-lake-nona-home.jpg',
            icon: Sparkles,
          };
          const Icon = meta.icon;
          return (
            <Link
              key={mod.href}
              href={mod.href}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 shadow-sm transition hover:border-glacial-500"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={meta.image}
                    alt={mod.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-lg bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-sky-300 backdrop-blur-sm">
                    {mod.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                    <Icon className="h-4 w-4 shrink-0 text-glacial-500" />
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{mod.summary}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/80 px-5 py-3 text-xs font-bold text-glacial-600">
                <span>{mod.cta}</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
