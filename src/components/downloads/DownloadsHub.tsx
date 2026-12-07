'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Send,
  Smartphone,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useBrand } from '@/components/BrandProvider';
import { useI18n } from '@/components/I18nProvider';
import { getSiteCopy } from '@/lib/i18n/site-copy';

interface CatalogCard {
  slug: string;
  filename: string;
  pages: number;
}

const CATALOG: CatalogCard[] = [
  {
    slug: 'proposal-quote',
    filename: '01-Good-Better-Best-Proposal-and-Rebate-Worksheet.pdf',
    pages: 2,
  },
  {
    slug: 'diagnostic-epa',
    filename: '02-Field-Diagnostic-and-EPA-2026-Refrigerant-Report.pdf',
    pages: 2,
  },
  {
    slug: 'equipment-passport',
    filename: '03-Equipment-Health-Passport-and-Warranty-Certificate.pdf',
    pages: 1,
  },
  {
    slug: 'comfort-club',
    filename: '04-Comfort-Club-Preventive-Maintenance-Agreement.pdf',
    pages: 1,
  },
  {
    slug: 'operator-playbook',
    filename: '05-HVAC-Operator-Launch-Playbook-and-Setup-Checklist.pdf',
    pages: 2,
  },
];

const AI_PANEL_COPY = {
  en: {
    aiAutoBtnOff: 'AI Agent Auto-Fill All Fields',
    aiAutoBtnOn: 'AI Auto-Fill Active (Every Field Populated)',
    aiStageEmailBtn: 'Stage Auto-Filled Packet Email',
    aiStaging: 'Staging Packet...',
    aiStagedOk: 'Auto-filled packet email staged in /admin Approval Queue',
    addressLabel: 'Street Address (Optional)',
    addressPlaceholder: '9420 Narcoossee Rd',
    phoneLabel: 'Phone (Optional)',
    phonePlaceholder: '(407) 555-0148',
    emailLabel: 'Recipient Email (For AI Send)',
    activeLanguageNote: 'All PDFs below automatically render in English with active Brand header.',
  },
  es: {
    aiAutoBtnOff: 'Agente IA: Rellenar Todos los Campos',
    aiAutoBtnOn: 'Auto-Relleno IA Activo (Todo Prellenado)',
    aiStageEmailBtn: 'Preparar Envio del Paquete por Correo',
    aiStaging: 'Preparando Paquete...',
    aiStagedOk: 'Paquete prellenado enviado a la Cola de Aprobacion en /admin',
    addressLabel: 'Direccion (Opcional)',
    addressPlaceholder: '9420 Narcoossee Rd',
    phoneLabel: 'Telefono (Opcional)',
    phonePlaceholder: '(407) 555-0148',
    emailLabel: 'Correo Destino (Envio IA)',
    activeLanguageNote: 'Todos los PDFs se generan en Espanol con tu Marca activa arriba.',
  },
  pt: {
    aiAutoBtnOff: 'Agente IA: Preencher Todos os Campos',
    aiAutoBtnOn: 'Auto-Preenchimento IA Ativo (Tudo Preenchido)',
    aiStageEmailBtn: 'Preparar Envio do Pacote por E-mail',
    aiStaging: 'Preparando Pacote...',
    aiStagedOk: 'Pacote preenchido enviado para a Fila de Aprovacao em /admin',
    addressLabel: 'Endereco (Opcional)',
    addressPlaceholder: '9420 Narcoossee Rd',
    phoneLabel: 'Telefone (Opcional)',
    phonePlaceholder: '(407) 555-0148',
    emailLabel: 'E-mail Destino (Envio IA)',
    activeLanguageNote: 'Todos os PDFs sao gerados em Portugues com sua Marca ativa no topo.',
  },
} as const;

export function DownloadsHub() {
  const { brand } = useBrand();
  const { lang } = useI18n();
  const copy = getSiteCopy(lang).downloadsHub;
  const aiCopy = AI_PANEL_COPY[lang] ?? AI_PANEL_COPY.en;

  const [homeowner, setHomeowner] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('client@orlandohome.com');
  const [city, setCity] = useState('Lake Nona');
  const [tonnage, setTonnage] = useState('40');
  const [seer, setSeer] = useState('12');
  const [utility, setUtility] = useState<'OUC' | 'Duke' | 'KUA'>('OUC');
  const [aiAutofill, setAiAutofill] = useState(true);
  const [staging, setStaging] = useState(false);
  const [stageNotice, setStageNotice] = useState<string | null>(null);

  const buildUrl = (slug: string, preview: boolean) => {
    const params = new URLSearchParams({
      lang,
      tonnage,
      seer,
      utility,
      city,
      ...(aiAutofill ? { autofill: '1' } : {}),
      ...(homeowner.trim() ? { homeowner: homeowner.trim() } : {}),
      ...(address.trim() ? { address: address.trim() } : {}),
      ...(phone.trim() ? { phone: phone.trim() } : {}),
      ...(preview ? { preview: '1' } : {}),
    });
    return `/api/pdfs/${slug}?${params.toString()}`;
  };

  const handleStageEmailPacket = async () => {
    setStaging(true);
    setStageNotice(null);
    try {
      const res = await fetch('/api/agents/automation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'autofill_doc_package',
          language: lang,
          recipientEmail,
          homeownerName: homeowner.trim() || undefined,
          city,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStageNotice(`${aiCopy.aiStagedOk} (${data.staged?.[0]?.id ?? 'OK'}).`);
      } else {
        setStageNotice(data.error || 'Could not stage document email');
      }
    } catch {
      setStageNotice('Network error while staging document packet');
    } finally {
      setStaging(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
              <FileCheck2 className="h-3.5 w-3.5" /> {copy.badge}
            </span>
            <h1 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {copy.title}
            </h1>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">
              {copy.subtitleBeforeBrand} <strong>{brand.companyName}</strong> ({brand.licenseNumber}).
              {copy.subtitleAfterLicense}
            </p>
          </div>
          <Link
            href="/platform#download-app"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800"
          >
            <Smartphone className="h-4 w-4 text-sky-300" />
            {copy.downloadAppBtn}
          </Link>
        </div>

        {/* AI Document Auto-Fill Agent Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-glacial-500/40 bg-sky-50/85 p-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-900">
              <Wand2 className="h-4 w-4 text-glacial-600" />
              {aiCopy.activeLanguageNote}
            </div>
            {stageNotice && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" /> {stageNotice}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAiAutofill((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm transition ${
                aiAutofill
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Wand2 className="h-3.5 w-3.5" />
              {aiAutofill ? aiCopy.aiAutoBtnOn : aiCopy.aiAutoBtnOff}
            </button>

            <button
              type="button"
              disabled={staging}
              onClick={handleStageEmailPacket}
              className="inline-flex items-center gap-2 rounded-xl bg-dispatch-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-dispatch-600 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {staging ? aiCopy.aiStaging : aiCopy.aiStageEmailBtn}
            </button>
          </div>
        </div>

        {/* Live Pre-Fill Customizer */}
        <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white/85 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-glacial-600">
            <Sparkles className="h-3.5 w-3.5" /> {copy.prefillTitle}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-4">
            <label className="text-xs font-semibold text-slate-700">
              {copy.homeownerLabel}
              <input
                value={homeowner}
                onChange={(e) => setHomeowner(e.target.value)}
                placeholder={copy.homeownerPlaceholder}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              {aiCopy.addressLabel}
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={aiCopy.addressPlaceholder}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              {aiCopy.phoneLabel}
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={aiCopy.phonePlaceholder}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              {aiCopy.emailLabel}
              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              {copy.cityLabel}
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              {copy.tonnageLabel}
              <select
                value={tonnage}
                onChange={(e) => setTonnage(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
              >
                {copy.tonnageOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-700">
              {copy.seerLabel}
              <select
                value={seer}
                onChange={(e) => setSeer(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
              >
                {copy.seerOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-700">
              {copy.utilityLabel}
              <select
                value={utility}
                onChange={(e) => setUtility(e.target.value as 'OUC' | 'Duke' | 'KUA')}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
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
        {CATALOG.map((item) => {
          const localized = copy.catalog[item.slug] ?? {
            title: item.slug,
            subtitle: '',
            fieldsSummary: '',
          };
          const localizedFilename =
            lang === 'en' ? item.filename : item.filename.replace(/\.pdf$/i, `-${lang.toUpperCase()}.pdf`);

          return (
            <article
              key={item.slug}
              className="glass-panel flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 font-mono text-[11px] font-bold text-white">
                    <FileText className="h-3.5 w-3.5 text-sky-300" />
                    {item.pages} {item.pages === 1 ? copy.pageSingular : copy.pagePlural}
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase text-glacial-600">
                    {copy.fillableBadge} | {lang.toUpperCase()}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {localized.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{localized.subtitle}</p>
                <div className="mt-3 rounded-xl bg-slate-100/80 px-3 py-2 font-mono text-[11px] text-slate-700">
                  {localized.fieldsSummary}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4">
                <a
                  href={buildUrl(item.slug, false)}
                  download={localizedFilename}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-glacial-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-glacial-600"
                >
                  <Download className="h-3.5 w-3.5" /> {copy.downloadBtn}
                </a>
                <a
                  href={buildUrl(item.slug, true)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-900 hover:bg-slate-50"
                >
                  <Eye className="h-3.5 w-3.5" /> {copy.previewBtn}
                </a>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
