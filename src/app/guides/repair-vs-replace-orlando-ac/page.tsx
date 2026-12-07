import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Calculator } from 'lucide-react';
import { buildFaqPageJsonLd } from '@/lib/seo/jsonld';

export const metadata: Metadata = {
  title: 'Repair vs. Replace a 12-Year-Old AC in Orlando, FL | Central Florida Climate Craft',
  description:
    'Transparent Central Florida repair-first math comparing targeted AC repair against high-efficiency SEER2 heat pumps with 30% federal tax credits and OUC/Duke/KUA rebates.',
};

const FAQS = [
  {
    question: 'Why does a 12-year-old AC in Orlando have more wear than a 12-year-old unit up north?',
    answer:
      'Greater Orlando averages over 3,300 cooling degree days annually. A Central Florida heat pump logs roughly 2,800 to 3,400 compressor hours per year, meaning 12 Florida years equals roughly 20+ years in mild climates.',
  },
  {
    question: 'When should I repair instead of replace?',
    answer:
      'If your coil is leak-free, compressor amp draw is within factory tolerance, and the repair (such as a dual-run capacitor, contactor, or drain line float switch) is under $500, repair-first almost always wins.',
  },
];

export default function RepairVsReplaceGuidePage() {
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
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
          <Calculator className="h-3.5 w-3.5" /> Repair-First Decision Math
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold text-slate-900">
          Should You Repair or Replace a 10-to-15 Year Old AC in Greater Orlando?
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          1995-2007 boom-era subdivisions across Hunters Creek, St. Cloud, Kissimmee, and Sanford are now on their second cooling system cycle. Before approving a major repair, compare upfront Good / Better / Best numbers side by side with 30% Federal 25C tax credits (up to $2,000) and OUC, Duke Energy, or KUA utility rebates.
        </p>
        <div className="mt-6 space-y-4">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 bg-white/80 p-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">{f.question}</h2>
              <p className="mt-2 text-sm text-slate-700">{f.answer}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/#quotes"
            className="inline-flex items-center gap-2 rounded-xl bg-glacial-500 px-5 py-3 text-sm font-semibold text-white hover:bg-glacial-600"
          >
            Open Interactive Good / Better / Best Quote Calculator
          </Link>
        </div>
      </article>
    </main>
  );
}
