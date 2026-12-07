import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, CheckCircle2, MapPin, PhoneCall, ShieldCheck, Thermometer } from 'lucide-react';
import { CENTRAL_FLORIDA_SUBMARKETS, getSubmarketBySlug } from '@/lib/seo/submarkets';
import { buildFaqPageJsonLd, buildHvacBusinessJsonLd } from '@/lib/seo/jsonld';

export async function generateStaticParams() {
  return CENTRAL_FLORIDA_SUBMARKETS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const submarket = getSubmarketBySlug(slug);
  if (!submarket) {
    return { title: 'Service Area Not Found | Central Florida Climate Craft' };
  }
  return {
    title: `AC Repair & Heat Pump Installation in ${submarket.name}, FL | Central Florida Climate Craft`,
    description: submarket.localSummary,
  };
}

export default async function ServiceAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const submarket = getSubmarketBySlug(slug);
  if (!submarket) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const businessJsonLd = buildHvacBusinessJsonLd(baseUrl, submarket);
  const faqJsonLd = buildFaqPageJsonLd(submarket.faqs);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-glacial-600 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Greater Orlando Dispatch Portal
      </Link>

      <section className="glass-panel mt-6 rounded-3xl p-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-glacial-600">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-sky-900">
            <MapPin className="h-3.5 w-3.5" /> {submarket.county} County, Florida
          </span>
          <span className="font-mono rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            ZIPs: {submarket.zipCodes.join(', ')}
          </span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">
            Utility Rebates: {submarket.utilityProvider}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {submarket.name}, FL Emergency AC Repair & High-Efficiency Heat Pumps
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-700">{submarket.localSummary}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <Thermometer className="h-4 w-4 text-dispatch-500" /> Annual Cooling Load
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {submarket.coolingDegreeDays.toLocaleString()} CDD
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Central Florida systems run nearly 2x longer per year than northern climates.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 sm:col-span-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <ShieldCheck className="h-4 w-4 text-glacial-500" /> Local Housing & Equipment Profile
            </div>
            <p className="mt-2 text-sm text-slate-700">{submarket.boomEraNote}</p>
            <p className="mt-2 text-xs text-slate-500">
              Neighborhoods served: {submarket.neighborhoods.join(' | ')}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#triage"
            className="inline-flex items-center gap-2 rounded-xl bg-dispatch-500 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-dispatch-600"
          >
            <PhoneCall className="h-4 w-4" /> Start 60-Second No-Cool Triage
          </Link>
          <Link
            href="/#quotes"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            Calculate {submarket.utilityProvider} Rebate & Tax Credit
          </Link>
        </div>
      </section>

      <section className="glass-panel mt-6 rounded-3xl p-8">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Frequently Asked Questions in {submarket.name}
        </h2>
        <div className="mt-4 space-y-4">
          {submarket.faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-slate-200/80 bg-white/75 p-5">
              <h3 className="flex items-start gap-2 font-display text-base font-semibold text-slate-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-glacial-500" />
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
