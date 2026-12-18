'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  KeyRound,
  Mail,
  Nfc,
  PhoneCall,
  Share2,
  ShieldCheck,
  Volume2,
  Wand2,
  X,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { speakWithAvaVoice, stopAvaVoice } from '@/lib/voice/client-player';
import type { UiLang } from '@/lib/i18n/dictionaries';

export type GuidedTourTab = 'operations' | 'automation' | 'nfc' | 'brand' | 'vault';

interface TourStep {
  id: string;
  targetTab: GuidedTourTab;
  title: string;
  headline: string;
  description: string;
  checklist: string[];
  jumpLabel: string;
}

const TOUR_COPY: Record<
  UiLang,
  {
    badge: string;
    stepOf: string;
    closeBtn: string;
    prevBtn: string;
    nextBtn: string;
    finishBtn: string;
    steps: TourStep[];
  }
> = {
  en: {
    badge: 'Interactive Back-Office Guided Tour',
    stepOf: 'Step',
    closeBtn: 'Hide Tour',
    prevBtn: 'Previous',
    nextBtn: 'Next Step',
    finishBtn: 'Finish Tour',
    steps: [
      {
        id: 'brand',
        targetTab: 'brand',
        title: '1. Launch & Brand Studio',
        headline: 'White-Label Company Identity & Live Trilingual Banner',
        description:
          'Set your HVAC company name, state mechanical license, dispatch phone line, and primary metro region once — every web route, QR passport, and fillable PDF updates automatically.',
        checklist: [
          'Updates homepage hero, header, /downloads PDFs, and AI social drafts',
          'Supports live EN / ES / PT top seasonal promo banner editing',
        ],
        jumpLabel: 'Open Brand Studio',
      },
      {
        id: 'vault',
        targetTab: 'vault',
        title: '2. Telnyx 24/7 & API Vault',
        headline: 'Plug In Telnyx Phone, Meta, Google, Email & Payment Keys',
        description:
          'Enter your Telnyx 407/321/689 number, SMTP or Resend email credentials, Meta Graph, YouTube, TikTok, LinkedIn, Google Business, and Stripe keys once inside encrypted Connections Vault storage.',
        checklist: [
          '1-click live connection test checks Telnyx, Stripe, Google & Social APIs',
          'Never exposes raw secret keys back into the browser after saving',
        ],
        jumpLabel: 'Open Connections Vault',
      },
      {
        id: 'social',
        targetTab: 'automation',
        title: '3. Omnichannel Social Media AI',
        headline: 'AI Agents Run Instagram, Facebook, GBP, YouTube Shorts, TikTok & LinkedIn',
        description:
          'Select English, Spanish, or Portuguese and generate verified local neighborhood posts, short video scripts, and seasonal offers across all 6 social platforms automatically.',
        checklist: [
          'Generates neighborhood proof anchored to real HVAC installations & SEER2 specs',
          'Uses your linked Vault accounts or previews drafts safely when unlinked',
        ],
        jumpLabel: 'Open AI Social & Email Hub',
      },
      {
        id: 'email',
        targetTab: 'automation',
        title: '4. Automated Email & Inbox Triage',
        headline: 'AI Sequences, Comfort Club Follow-Ups & Priority Inbox Replies',
        description:
          'Once your SMTP or Resend account is connected in the Vault, AI agents draft personalized homeowner follow-ups, quote recaps, and priority no-cool inbox replies in EN / ES / PT.',
        checklist: [
          '48-hour follow-up cadence tuned for 95F heatwave urgency',
          'Every outbound email holds in the Owner Approval Queue until approved',
        ],
        jumpLabel: 'Test Email Agents',
      },
      {
        id: 'docs',
        targetTab: 'automation',
        title: '5. AI Auto-Filled Document Packets',
        headline: 'Every PDF Filled Automatically in English, Spanish, or Portuguese',
        description:
          'AI pre-fills proposal pricing, EPA 2026 A2L refrigerant readings, equipment passports, Comfort Club checks, and operator checklists — ready to download or stage by email.',
        checklist: [
          'Follows the top header language (EN / ES / PT) and active Brand header',
          'All AcroForm fields stay editable inside Chrome, Acrobat & mobile viewers',
        ],
        jumpLabel: 'Open Document Agent',
      },
      {
        id: 'approvals',
        targetTab: 'operations',
        title: '6. Owner Approval Queue & NFC Fleet',
        headline: 'Full Autonomous Speed with 1-Click Owner Safety Control',
        description:
          'Review every AI-drafted SMS, Telnyx callback, social post, and email side by side in Operations. Nothing leaves your company until you click Approve — plus track NFC air-handler stickers.',
        checklist: [
          'Inspect recipient, channel, language, and exact copy before dispatch',
          'Pair with physical NFC / QR stickers in the NFC & Sticker Studio tab',
        ],
        jumpLabel: 'View Operations & Queue',
      },
    ],
  },
  es: {
    badge: 'Tour Guiado Interactivo de Operaciones',
    stepOf: 'Paso',
    closeBtn: 'Ocultar Tour',
    prevBtn: 'Anterior',
    nextBtn: 'Siguiente',
    finishBtn: 'Finalizar Tour',
    steps: [
      {
        id: 'brand',
        targetTab: 'brand',
        title: '1. Estudio de Marca',
        headline: 'Identidad de Tu Empresa y Banner Trilingüe en Vivo',
        description:
          'Configura nombre comercial, licencia mecánica, teléfono de despacho y zona una sola vez: cada página, pasaporte NFC y PDF rellenable adopta tu marca al instante.',
        checklist: [
          'Actualiza portada, encabezado, PDFs y borradores sociales automáticamente',
          'Permite editar promociones estacionales en Inglés, Español y Portugués',
        ],
        jumpLabel: 'Abrir Estudio de Marca',
      },
      {
        id: 'vault',
        targetTab: 'vault',
        title: '2. Telnyx 24/7 y Bóveda API',
        headline: 'Conecta Telnyx, Redes Sociales, QuickBooks, Correo y Pagos en Un Lugar',
        description:
          'Guarda tu número Telnyx, credenciales SMTP/Resend, QuickBooks Online, GoodLeap/Synchrony/GreenSky, Meta, YouTube, TikTok, LinkedIn, Google Business y Stripe en la bóveda API cifrada.',
        checklist: [
          'Prueba en vivo Telnyx, Stripe, QuickBooks, Google y redes con un clic',
          'Protege tus llaves secretas sin exponerlas al navegador',
        ],
        jumpLabel: 'Abrir Bóveda de Conexiones',
      },
      {
        id: 'social',
        targetTab: 'automation',
        title: '3. Agentes IA de Redes Sociales',
        headline: 'Instagram, Facebook, Google Business, YouTube Shorts, TikTok y LinkedIn',
        description:
          'Genera publicaciones locales, guiones de video corto y ofertas estacionales en los 6 canales sociales en Inglés, Español o Portugués.',
        checklist: [
          'Destaca trabajos reales SEER2 y protección para olas de calor',
          'Se conecta con tu Bóveda o prepara borradores seguros al instante',
        ],
        jumpLabel: 'Ir al Centro IA Social y Correo',
      },
      {
        id: 'email',
        targetTab: 'automation',
        title: '4. Correo Automatizado e Inbox IA',
        headline: 'Secuencias Comfort Club y Respuestas Prioritarias por Correo',
        description:
          'Con tu SMTP o Resend conectado, los agentes IA redactan seguimientos de cotizaciones y respuestas urgentes en EN / ES / PT.',
        checklist: [
          'Secuencia de 48 horas calibrada para emergencias de calor extremo',
          'Todo envío pasa por la Cola de Aprobación del Dueño antes de salir',
        ],
        jumpLabel: 'Probar Agentes de Correo',
      },
      {
        id: 'docs',
        targetTab: 'automation',
        title: '5. Auto-Relleno IA de Documentos PDF',
        headline: 'Todos los PDFs Prellenados en Español, Portugués o Inglés',
        description:
          'La IA llena propuestas Bueno/Mejor/Óptimo, reportes EPA 2026 A2L, pasaportes de equipo y contratos Comfort Club listos para descargar o enviar.',
        checklist: [
          'Sincronizados con el idioma superior y tu encabezado de marca',
          'Todos los campos siguen editables en Chrome, Acrobat y celulares',
        ],
        jumpLabel: 'Abrir Agente Documental',
      },
      {
        id: 'approvals',
        targetTab: 'operations',
        title: '6. Cola de Aprobación y Flota NFC',
        headline: 'Automatización Total con Control de Aprobación en 1 Clic',
        description:
          'Revisa cada SMS Telnyx, publicación social y correo antes de enviarse, y emite stickers físicos NFC y QR para manejadoras.',
        checklist: [
          'Visualiza canal, idioma, destinatario y texto exacto antes de aprobar',
          'Administra etiquetas físicas desde el Estudio NFC y QR',
        ],
        jumpLabel: 'Ver Operaciones y Cola',
      },
    ],
  },
  pt: {
    badge: 'Tour Guiado Interativo do Escritório',
    stepOf: 'Passo',
    closeBtn: 'Ocultar Tour',
    prevBtn: 'Anterior',
    nextBtn: 'Próximo',
    finishBtn: 'Concluir Tour',
    steps: [
      {
        id: 'brand',
        targetTab: 'brand',
        title: '1. Estúdio de Marca',
        headline: 'Identidade da Sua Empresa e Banner Trilíngue ao Vivo',
        description:
          'Defina nome comercial, licença mecânica, telefone de plantão e região uma vez — todo o site, NFC e PDFs preenchíveis atualizam automaticamente.',
        checklist: [
          'Atualiza páginas, PDFs e rascunhos sociais com a sua marca',
          'Banner promocional no topo editável em Inglês, Espanhol e Português',
        ],
        jumpLabel: 'Abrir Estúdio de Marca',
      },
      {
        id: 'vault',
        targetTab: 'vault',
        title: '2. Telnyx 24/7 e Cofre API',
        headline: 'Conecte Telnyx, Redes Sociais, QuickBooks, E-mail e Pagamentos',
        description:
          'Cadastre telefone Telnyx, QuickBooks Online, GoodLeap/Synchrony/GreenSky, SMTP/Resend, Meta, YouTube, TikTok, LinkedIn, Google Business e Stripe no cofre API criptografado.',
        checklist: [
          'Teste real em 1 clique para Telnyx, Stripe, QuickBooks, Google e Redes',
          'Credenciais protegidas sem expor chaves secretas no navegador',
        ],
        jumpLabel: 'Abrir Cofre de Conexões',
      },
      {
        id: 'social',
        targetTab: 'automation',
        title: '3. Agentes IA de Redes Sociais',
        headline: 'Instagram, Facebook, Google Business, YouTube Shorts, TikTok e LinkedIn',
        description:
          'Gere posts locais, roteiros de vídeo curto e ofertas sazonais nos 6 canais em Inglês, Espanhol ou Português.',
        checklist: [
          'Conteúdo técnico focado em SEER2 e proteção no calor da Flórida',
          'Conectado ao seu Cofre ou gerando rascunhos seguros imediatamente',
        ],
        jumpLabel: 'Ir para Social e E-mail IA',
      },
      {
        id: 'email',
        targetTab: 'automation',
        title: '4. E-mail Automatizado e Triagem IA',
        headline: 'Sequências Comfort Club e Respostas Prioritárias de Caixa de Entrada',
        description:
          'Com SMTP ou Resend conectado no Cofre, os agentes preparam follow-ups e respostas urgentes em EN / ES / PT.',
        checklist: [
          'Cadência de 48h ajustada para picos de calor acima de 95F',
          'Nenhum envio sai sem o seu clique na Fila de Aprovação',
        ],
        jumpLabel: 'Testar Agentes de E-mail',
      },
      {
        id: 'docs',
        targetTab: 'automation',
        title: '5. Preenchimento IA de Documentos PDF',
        headline: 'Todos os PDFs Preenchidos Automaticamente no Seu Idioma',
        description:
          'A IA preenche propostas, relatórios EPA 2026 A2L, passaportes de equipamento e contratos Comfort Club prontos para baixar ou enviar.',
        checklist: [
          'Sincronizados com o seletor EN / ES / PT e sua Marca do topo',
          'Campos 100% editáveis em Chrome, Acrobat e celular',
        ],
        jumpLabel: 'Abrir Agente Documental',
      },
      {
        id: 'approvals',
        targetTab: 'operations',
        title: '6. Fila de Aprovação e Adesivos NFC',
        headline: 'Velocidade Autônoma Total com Trava de Segurança do Dono',
        description:
          'Confira cada SMS Telnyx, postagem social e e-mail em Operações antes de disparar, além de emitir adesivos NFC e QR.',
        checklist: [
          'Visualize canal, idioma, destinatário e texto completo antes de aprovar',
          'Emita etiquetas NFC físicas na aba Estúdio NFC e QR',
        ],
        jumpLabel: 'Ver Operações e Fila',
      },
    ],
  },
};

const STEP_ICONS = [Building2, KeyRound, Share2, Mail, Wand2, ShieldCheck];

export function AdminGuidedTour({
  onSelectTab,
  onClose,
}: {
  onSelectTab: (tab: GuidedTourTab) => void;
  onClose: () => void;
}) {
  const { lang } = useI18n();
  const copy = TOUR_COPY[lang] ?? TOUR_COPY.en;
  const [stepIndex, setStepIndex] = useState(0);

  const step = copy.steps[stepIndex] ?? copy.steps[0];
  const StepIcon = STEP_ICONS[stepIndex] ?? Compass;

  return (
    <section
      aria-label={copy.badge}
      className="glass-panel rounded-3xl border-2 border-glacial-500/40 bg-gradient-to-br from-white/95 via-sky-50/90 to-white/95 p-6 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 font-mono text-xs font-bold text-sky-300">
            <Compass className="h-3.5 w-3.5" /> {copy.badge}
          </span>
          <span className="rounded-full bg-sky-100 px-3 py-1 font-mono text-xs font-bold text-sky-900">
            {copy.stepOf} {stepIndex + 1} / {copy.steps.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void speakWithAvaVoice(`${step.headline}. ${step.description}`, lang)}
            className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
          >
            <Volume2 className="h-3.5 w-3.5 text-sky-300" />
            {lang === 'es' ? 'Escuchar Paso' : lang === 'pt' ? 'Ouvir Passo' : 'Listen to Step'}
          </button>
          <button
            type="button"
            onClick={() => {
              stopAvaVoice();
              onClose();
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <X className="h-3.5 w-3.5" /> {copy.closeBtn}
          </button>
        </div>
      </div>

      {/* Step Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {copy.steps.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setStepIndex(idx)}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              idx === stepIndex
                ? 'bg-glacial-500 text-white shadow-sm'
                : 'border border-slate-200 bg-white/80 text-slate-700 hover:bg-white'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      {/* Active Step Card */}
      <div className="mt-5 grid gap-5 rounded-2xl border border-slate-200/90 bg-white/90 p-5 lg:grid-cols-12 lg:items-center">
        <div className="space-y-2 lg:col-span-8">
          <div className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 sm:text-xl">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-glacial-500 text-white">
              <StepIcon className="h-4 w-4" />
            </span>
            {step.headline}
          </div>
          <p className="text-sm leading-relaxed text-slate-700">{step.description}</p>
          <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {step.checklist.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800"
              >
                <span className="mt-0.5 text-emerald-600">
                  {stepIndex === 1 ? <PhoneCall className="h-3.5 w-3.5" /> : <Nfc className="h-3.5 w-3.5" />}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2.5 lg:col-span-4">
          <button
            type="button"
            onClick={() => onSelectTab(step.targetTab)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-dispatch-500 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-dispatch-600"
          >
            {step.jumpLabel} <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> {copy.prevBtn}
            </button>
            {stepIndex < copy.steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.min(copy.steps.length - 1, i + 1))}
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                {copy.nextBtn} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                {copy.finishBtn}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
