import Link from 'next/link';
import { ArrowRight, FileDown, Nfc, Shield, Sparkles, Wrench } from 'lucide-react';

const LIVE_MODULES = [
  {
    title: '60-Second No-Cool Triage & Quote Engine',
    badge: 'HOMEOWNER PORTAL',
    href: '/?view=homeowner',
    cta: 'Test Live Homeowner Flow',
    image: '/images/photos/carrier-heat-pump.jpg',
    icon: Sparkles,
    summary:
      'Instant EN/ES/PT symptom triage, unit photo upload, Good/Better/Best upfront pricing with 30% Federal 25C tax credit, utility rebates, and live dispatch tracker.',
  },
  {
    title: 'Offline Field Tech Tablet & EPA 2026 A2L',
    badge: 'FIELD TECH MODE',
    href: '/tech',
    cta: 'Open Field Tech Tablet',
    image: '/images/photos/hvac-field-service.jpg',
    icon: Wrench,
    summary:
      'Big-button GPS dispatch, superheat/subcooling/delta-T checklist, R-454B/R-32 EPA 608 logging with IndexedDB attic offline sync, and OEM fault lookup.',
  },
  {
    title: 'Owner Desk, Brand Studio & API Vault',
    badge: 'COMMAND CENTER',
    href: '/admin',
    cta: 'Inspect Owner Command Desk',
    image: '/images/photos/ductwork-precision.jpg',
    icon: Shield,
    summary:
      'Rebrand company name & license in 30 seconds, plug in Telnyx/Stripe/Maps keys via AES-256-GCM vault, monitor ZIP demand, and control the Hold Approval Queue.',
  },
  {
    title: 'Physical NFC Air-Handler & QR Stickers',
    badge: 'TAP-AND-GO NFC',
    href: '/tap/unit/UNIT-CLIMATE-01',
    cta: 'Preview Equipment Passport',
    image: '/images/photos/smart-thermostat-live.jpg',
    icon: Nfc,
    summary:
      'Homeowners tap the sticker on their air handler to view filter size, SEER2 specs, and trigger 1-tap emergency dispatch; techs tap for full repair history.',
  },
  {
    title: '5 Executive Fillable AcroForm HVAC PDFs',
    badge: 'FILLABLE PDF SUITE',
    href: '/downloads',
    cta: 'Open Fillable PDF Hub',
    image: '/images/photos/hero-lake-nona-home.jpg',
    icon: FileDown,
    summary:
      'Download or pre-fill interactive Proposal Worksheets, EPA 2026 Diagnostic Reports, Equipment Passports, Comfort Club Agreements, and Operator Launch Playbooks.',
  },
];

export function LiveSystemTourGrid() {
  return (
    <section id="live-tour" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            Zero Vaporware — Everything Is Live Inside This System
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Test-Drive Every Production Module Before You Sign Up
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Click any card below to inspect the live homeowner, technician, dispatch, NFC, or fillable PDF experience running right now.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {LIVE_MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <Link
              key={mod.href}
              href={mod.href}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 shadow-sm transition hover:border-glacial-500"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={mod.image}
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
