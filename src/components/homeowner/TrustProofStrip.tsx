'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, Building2, CheckCircle2, CreditCard, ExternalLink, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { useBrand } from '@/components/BrandProvider';
import { formatSafeDispatchPhone, isPlaceholderPhone } from '@/lib/brand/phone';
import type { UiLang } from '@/lib/i18n/dictionaries';

interface TrustCopy {
  badge: string;
  heading: string;
  subtitle: string;
  licenseTitle: string;
  licenseDetail: string;
  nateTitle: string;
  nateDetail: string;
  epaTitle: string;
  epaDetail: string;
  accountingTitle: string;
  accountingDetail: string;
  gbpTitle: string;
  gbpConnected: string;
  gbpUnconfigured: string;
  gbpSetupLink: string;
  dispatchLabel: string;
}

const TRUST_COPY: Record<UiLang, TrustCopy> = {
  en: {
    badge: 'VERIFIED CREDENTIALS & DIRECT RAILS',
    heading: 'State-Licensed Mechanical Standards & Honest Review Verification',
    subtitle:
      'Every repair, tune-up, and high-efficiency replacement is backed by active Florida mechanical licensing, ACCA/NATE standards, QuickBooks sync, and direct homeowner financing.',
    licenseTitle: 'State Mechanical License',
    licenseDetail: 'Class A HVAC Contractor & Full General Liability Coverage',
    nateTitle: 'NATE & ACCA Manual J/S/D',
    nateDetail: 'Precision load calculations, static pressure, and 18–22F delta-T verification',
    epaTitle: 'EPA Section 608 · 2026 A2L',
    epaDetail: 'Certified R-454B / R-32 / R-410A refrigerant recovery & warranty logging',
    accountingTitle: 'QuickBooks + Direct Lenders',
    accountingDetail: 'QuickBooks Online 2-way sync · GoodLeap · Synchrony HOME · GreenSky',
    gbpTitle: 'Google Business Profile Reviews',
    gbpConnected: 'Google Business Profile connected — verified homeowner reviews open directly.',
    gbpUnconfigured:
      'Connect Google Business Profile in Back-Office Vault to stream verified live star ratings & homeowner reviews (zero fabricated ratings displayed).',
    gbpSetupLink: 'Connect in Vault',
    dispatchLabel: 'Dispatch Line',
  },
  es: {
    badge: 'CREDENCIALES VERIFICADAS Y FINANCIAMIENTO',
    heading: 'Licencia Estatal de Florida, Normas NATE/ACCA y Reseñas Reales',
    subtitle:
      'Cada reparación, afinación y reemplazo de alta eficiencia cuenta con licencia mecánica de Florida, normas NATE/ACCA, sincronización QuickBooks y financiamiento directo.',
    licenseTitle: 'Licencia Mecánica Estatal',
    licenseDetail: 'Contratista HVAC Clase A y Cobertura de Responsabilidad Civil',
    nateTitle: 'NATE y ACCA Manual J/S/D',
    nateDetail: 'Cálculo de carga térmica, presión estática y verificación delta-T 18–22F',
    epaTitle: 'EPA Sección 608 · 2026 A2L',
    epaDetail: 'Registro certificado R-454B / R-32 / R-410A y pasaportes de garantía',
    accountingTitle: 'QuickBooks + 3 Financieras',
    accountingDetail: 'QuickBooks Online bidireccional · GoodLeap · Synchrony HOME · GreenSky',
    gbpTitle: 'Reseñas de Perfil de Google',
    gbpConnected: 'Perfil de Empresa en Google conectado — consulte reseñas verificadas directo.',
    gbpUnconfigured:
      'Conecte su Perfil de Empresa en Google en la Bóveda para mostrar estrellas y reseñas verificadas en vivo (cero calificaciones simuladas).',
    gbpSetupLink: 'Conectar en Bóveda',
    dispatchLabel: 'Línea de Despacho',
  },
  pt: {
    badge: 'CREDENCIAIS VERIFICADAS E PARCEIROS',
    heading: 'Licença Estadual da Flórida, Padrões NATE/ACCA e Avaliações Reais',
    subtitle:
      'Todo reparo, revisão e substituição de alta eficiência conta com licença mecânica da Flórida, padrões NATE/ACCA, sincronização QuickBooks e financiamento direto.',
    licenseTitle: 'Licença Mecânica Estadual',
    licenseDetail: 'Empreiteiro HVAC Classe A com Seguro de Responsabilidade Civil',
    nateTitle: 'NATE e ACCA Manual J/S/D',
    nateDetail: 'Cálculo térmico, pressão estática e validação delta-T de 18–22F',
    epaTitle: 'EPA Seção 608 · 2026 A2L',
    epaDetail: 'Rastreamento certificado R-454B / R-32 / R-410A e certificado de garantia',
    accountingTitle: 'QuickBooks + 3 Parceiros',
    accountingDetail: 'QuickBooks Online bidirecional · GoodLeap · Synchrony HOME · GreenSky',
    gbpTitle: 'Avaliações no Google Perfil da Empresa',
    gbpConnected: 'Google Perfil da Empresa conectado — avaliações verificadas abertas ao cliente.',
    gbpUnconfigured:
      'Conecte o Perfil da Empresa no Google no Cofre de Conexões para exibir avaliações reais ao vivo (zero notas fabricadas).',
    gbpSetupLink: 'Conectar no Cofre',
    dispatchLabel: 'Linha de Plantão',
  },
};

export function TrustProofStrip() {
  const { lang } = useI18n();
  const { brand } = useBrand();
  const copy = TRUST_COPY[lang] ?? TRUST_COPY.en;
  const [gbpConnected, setGbpConnected] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/vault')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.providers)) return;
        const google = data.providers.find(
          (p: { providerKey: string; configured?: boolean }) => p.providerKey === 'google_ecosystem'
        );
        if (google?.configured) setGbpConnected(true);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const hasValidPhone = !isPlaceholderPhone(brand.dispatchPhone);
  const safePhoneLabel = formatSafeDispatchPhone(brand.dispatchPhone);

  return (
    <section
      id="trust-proof"
      className="glass-panel rounded-3xl p-5 sm:p-6"
      aria-label={copy.heading}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
            <ShieldCheck className="h-3.5 w-3.5" /> {copy.badge}
          </span>
          <h2 className="mt-2 font-display text-lg font-bold text-slate-900 sm:text-xl">
            {copy.heading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">{copy.subtitle}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            {copy.dispatchLabel}
          </div>
          {hasValidPhone ? (
            <a href={`tel:${safePhoneLabel}`} className="font-mono font-bold text-slate-900 hover:underline">
              {safePhoneLabel}
            </a>
          ) : (
            <Link href="/admin?tab=vault" className="font-semibold text-glacial-700 hover:underline">
              {safePhoneLabel}
            </Link>
          )}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" /> {brand.licenseNumber}
          </div>
          <div className="mt-1 text-xs font-bold text-slate-900">{copy.licenseTitle}</div>
          <p className="mt-0.5 text-[11px] text-slate-600">{copy.licenseDetail}</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-glacial-700">
            <Award className="h-3.5 w-3.5" /> NATE · ACCA
          </div>
          <div className="mt-1 text-xs font-bold text-slate-900">{copy.nateTitle}</div>
          <p className="mt-0.5 text-[11px] text-slate-600">{copy.nateDetail}</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-dispatch-600">
            <ShieldCheck className="h-3.5 w-3.5" /> EPA 608 · R-454B
          </div>
          <div className="mt-1 text-xs font-bold text-slate-900">{copy.epaTitle}</div>
          <p className="mt-0.5 text-[11px] text-slate-600">{copy.epaDetail}</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-slate-800">
            <CreditCard className="h-3.5 w-3.5 text-emerald-700" /> QBO · 3 LENDERS
          </div>
          <div className="mt-1 text-xs font-bold text-slate-900">{copy.accountingTitle}</div>
          <p className="mt-0.5 text-[11px] text-slate-600">{copy.accountingDetail}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/75 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-slate-700">
          <Building2 className="h-4 w-4 shrink-0 text-glacial-600" />
          <span>
            <strong className="text-slate-900">{copy.gbpTitle}:</strong>{' '}
            {gbpConnected ? copy.gbpConnected : copy.gbpUnconfigured}
          </span>
        </div>
        {gbpConnected && brand.googleReviewUrl ? (
          <a
            href={brand.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-glacial-700 hover:underline"
          >
            <span>Google Business Profile</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <Link href="/admin?tab=vault" className="font-bold text-glacial-700 hover:underline">
            {copy.gbpSetupLink}
          </Link>
        )}
      </div>
    </section>
  );
}
