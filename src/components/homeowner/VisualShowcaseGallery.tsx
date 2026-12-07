'use client';

import React from 'react';
import Link from 'next/link';
import { Camera, FileDown, ShieldCheck } from 'lucide-react';
import { LiquidGlassCard } from '@/components/ui/LiquidGlassCard';

const GALLERY_ITEMS = [
  {
    src: '/images/photos/carrier-heat-pump.jpg',
    title: 'High-Efficiency Inverter Condenser',
    tag: 'HURRICANE PAD + NEAT LINE SET',
    caption:
      'Variable-speed outdoor heat pump installed on a raised vibration-isolated pad for Central Florida storm resilience.',
  },
  {
    src: '/images/photos/refrigerant-gauge-check.jpg',
    title: 'Digital Manifold & EPA 608 Precision',
    tag: 'R-454B / R-410A SUBCOOLING',
    caption:
      'Gauge manifold verification of superheat, subcooling, and 2026 EPA refrigerant recovery & charge compliance.',
  },
  {
    src: '/images/photos/copper-refrigerant-piping.jpg',
    title: 'Copper Line-Set & Plenum Craft',
    tag: 'NITROGEN-PURGED BRAZING',
    caption:
      'Clean copper suction/liquid line fabrication and sealed sheet-metal air-handler transitions.',
  },
  {
    src: '/images/photos/florida-storm-surge.jpg',
    title: 'Central Florida Lightning & Surge Shield',
    tag: 'NOAA STORM ALERT READY',
    caption:
      'Dedicated condenser surge arrestors and wind-rated tie-downs engineered for afternoon Central Florida lightning storms.',
  },
  {
    src: '/images/photos/smart-thermostat-live.jpg',
    title: 'Precision Indoor Comfort Control',
    tag: '46% RH HUMIDITY TUNING',
    caption:
      'Multi-stage humidity-aware thermostat commissioning tuned for Orlando summer latent loads.',
  },
  {
    src: '/images/photos/ductwork-precision.jpg',
    title: 'Sealed Sheet-Metal Plenum Craft',
    tag: 'STATIC PRESSURE BALANCING',
    caption:
      'Insulated, mastic-sealed trunk ductwork engineered to eliminate attic heat gain and whisper-quiet airflow.',
  },
  {
    src: '/images/photos/hvac-field-service.jpg',
    title: 'Evaporator V-Coil & Airflow Diagnostics',
    tag: '18-22F DELTA-T TARGET',
    caption:
      'Hands-on coil inspection, static pressure testing, and condensate float safety verification.',
  },
  {
    src: '/images/photos/inverter-heat-pump-closeup.jpg',
    title: 'Side-Discharge Inverter Heat Pump',
    tag: '18.5 SEER2 COMPACT FOOTPRINT',
    caption:
      'Ultra-quiet side-discharge inverter condenser ideal for Winter Park, Lake Nona, and zero-lot-line subdivisions.',
  },
];

export function VisualShowcaseGallery() {
  return (
    <section className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            <Camera className="h-3.5 w-3.5" /> Central Florida Mechanical Craftsmanship
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Built for 3,300+ Orlando Cooling Hours a Year
          </h2>
        </div>

        <Link
          href="/downloads"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-900 hover:bg-slate-50"
        >
          <FileDown className="h-4 w-4 text-glacial-500" /> Open Fillable PDF Center
        </Link>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GALLERY_ITEMS.map((item) => (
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
