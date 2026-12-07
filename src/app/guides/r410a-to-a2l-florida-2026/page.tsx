import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { buildFaqPageJsonLd } from '@/lib/seo/jsonld';

export const metadata: Metadata = {
  title: '2026 R-410A to A2L (R-454B / R-32) Refrigerant Transition Guide for Orlando Homeowners',
  description:
    'What Central Florida homeowners need to know about the 2026 HFC refrigerant phase-down, R-454B safety sensors, and servicing existing R-410A systems.',
};

const FAQS = [
  {
    question: 'Do I have to replace my working R-410A AC unit in 2026?',
    answer:
      'No. Existing R-410A systems can legally continue operating and be serviced/recharged with reclaimed or stocked R-410A refrigerant.',
  },
  {
    question: 'What is R-454B and why do new 2026 systems include an A2L leak sensor?',
    answer:
      'R-454B has a 78% lower global warming potential than R-410A. Under 2026 EPA and Florida Mechanical Code rules, new air handlers integrate a Refrigerant Detection System (RDS) that automatically circulates the blower if trace vapor is ever detected.',
  },
];

export default function R410aToA2lGuidePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageJsonLd(FAQS)) }}
      />
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-glacial-600 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Central Florida Climate Craft
      </Link>
      <article className="glass-panel mt-6 rounded-3xl p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
          <ShieldCheck className="h-3.5 w-3.5" /> 2026 Florida Mechanical Guide
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold text-slate-900">
          The 2026 R-410A to A2L (R-454B / R-32) Transition in Central Florida
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          Beginning with the 2025-2026 EPA HFC phase-down milestone, residential cooling manufacturers transitioned new split heat pumps from R-410A to lower-GWP A2L refrigerants (primarily R-454B and R-32). Across Orange, Osceola, and Seminole Counties, our field vans carry EPA-certified recovery equipment for both legacy R-410A/R-22 systems and 2026 A2L installations.
        </p>
        <div className="mt-6 space-y-4">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 bg-white/80 p-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">{f.question}</h2>
              <p className="mt-2 text-sm text-slate-700">{f.answer}</p>
            </div>
          ))}
        </div>
      </article>
    </main>
  );
}
