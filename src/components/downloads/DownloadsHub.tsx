'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Mic,
  MicOff,
  Send,
  Smartphone,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import { useBrand } from '@/components/BrandProvider';
import { useI18n } from '@/components/I18nProvider';
import { getSiteCopy } from '@/lib/i18n/site-copy';
import { parseVerbalDocumentCommand } from '@/lib/voice/verbal-parser';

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
    speakFillBtn: 'Speak to Fill PDFs',
    speakListening: 'Listening...',
    verbalPlaceholder:
      'Say or type: "Fill quote for Maria Silva at 9420 Narcoossee Rd Lake Nona 4 ton 12 SEER OUC 407-555-0148 in Spanish"',
    applyVerbalBtn: 'Apply Voice / AI Fill',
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
    speakFillBtn: 'Habla para Llenar PDFs',
    speakListening: 'Escuchando...',
    verbalPlaceholder:
      'Di o escribe: "Llenar para Maria Silva en 9420 Narcoossee Rd Lake Nona 4 toneladas 12 SEER OUC 407-555-0148"',
    applyVerbalBtn: 'Aplicar Llenado por Voz',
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
    speakFillBtn: 'Fale para Preencher PDFs',
    speakListening: 'Ouvindo...',
    verbalPlaceholder:
      'Fale ou digite: "Preencher para Maria Silva em 9420 Narcoossee Rd Lake Nona 4 toneladas 12 SEER OUC 407-555-0148"',
    applyVerbalBtn: 'Aplicar Preenchimento por Voz',
  },
} as const;

export function DownloadsHub() {
  const { brand } = useBrand();
  const { lang, setLang } = useI18n();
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
  const [verbalCommand, setVerbalCommand] = useState('');
  const [listening, setListening] = useState(false);

  const speakConfirmation = async (text: string, voiceLang: 'en' | 'es' | 'pt') => {
    try {
      const res = await fetch('/api/voice/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, lang: voiceLang }),
      });
      if (res.ok && typeof Audio !== 'undefined') {
        const url = URL.createObjectURL(await res.blob());
        const audio = new Audio(url);
        audio.onended = () => URL.revokeObjectURL(url);
        await audio.play().catch(() => undefined);
        return;
      }
    } catch {
      // Fallback below
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.98;
      utter.lang = voiceLang === 'es' ? 'es-US' : voiceLang === 'pt' ? 'pt-BR' : 'en-US';
      window.speechSynthesis.speak(utter);
    }
  };

  const applyVerbalTranscript = (transcript: string) => {
    const clean = transcript.trim();
    if (!clean) return;
    const parsed = parseVerbalDocumentCommand(clean, lang);
    if (parsed.homeownerName) setHomeowner(parsed.homeownerName);
    if (parsed.propertyAddress) setAddress(parsed.propertyAddress);
    if (parsed.phone) setPhone(parsed.phone);
    if (parsed.email) setRecipientEmail(parsed.email);
    if (parsed.city) setCity(parsed.city);
    if (parsed.tonnage) setTonnage(parsed.tonnage);
    if (parsed.seer) setSeer(parsed.seer);
    if (parsed.utility) setUtility(parsed.utility);
    if (parsed.detectedLang !== lang) setLang(parsed.detectedLang);
    setAiAutofill(true);
    setStageNotice(parsed.summary);
    void speakConfirmation(parsed.summary, parsed.detectedLang);
  };

  const handleSpeakFill = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecCtor = (
      window as unknown as {
        SpeechRecognition?: new () => {
          lang: string;
          onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
          onerror: (() => void) | null;
          onend: (() => void) | null;
          start: () => void;
        };
        webkitSpeechRecognition?: new () => {
          lang: string;
          onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
          onerror: (() => void) | null;
          onend: (() => void) | null;
          start: () => void;
        };
      }
    ).SpeechRecognition ??
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => {
            lang: string;
            onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
            onerror: (() => void) | null;
            onend: (() => void) | null;
            start: () => void;
          };
        }
      ).webkitSpeechRecognition;

    if (!SpeechRecCtor) {
      setStageNotice('Voice microphone unavailable in this browser — type a sentence in the box below.');
      return;
    }

    const rec = new SpeechRecCtor();
    rec.lang = lang === 'es' ? 'es-US' : lang === 'pt' ? 'pt-BR' : 'en-US';
    rec.onresult = (e) => {
      const spoken = e.results?.[0]?.[0]?.transcript?.trim() ?? '';
      if (spoken) {
        setVerbalCommand(spoken);
        applyVerbalTranscript(spoken);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  };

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
              onClick={handleSpeakFill}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm transition ${
                listening
                  ? 'animate-pulse bg-red-600 text-white'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5 text-sky-300" />}
              {listening ? aiCopy.speakListening : aiCopy.speakFillBtn}
            </button>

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

          {/* Voice / Natural Language Fill Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyVerbalTranscript(verbalCommand);
            }}
            className="mt-3 flex w-full flex-col gap-2 sm:flex-row"
          >
            <div className="relative flex-1">
              <Volume2 className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-glacial-600" />
              <input
                value={verbalCommand}
                onChange={(e) => setVerbalCommand(e.target.value)}
                placeholder={aiCopy.verbalPlaceholder}
                className="w-full rounded-xl border border-sky-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-glacial-500 px-4 py-2 text-xs font-bold text-white hover:bg-glacial-600"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {aiCopy.applyVerbalBtn}
            </button>
          </form>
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
