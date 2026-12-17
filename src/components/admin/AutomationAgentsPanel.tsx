'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  FileText,
  Inbox,
  KeyRound,
  Mail,
  PhoneCall,
  Send,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { speakWithAvaVoice } from '@/lib/voice/client-player';
import type { UiLang } from '@/lib/i18n/dictionaries';

interface ChannelStatus {
  connected: boolean;
  label: string;
}

interface AutomationStatusResponse {
  ok: boolean;
  brand: {
    companyName: string;
    licenseNumber: string;
    dispatchPhone: string;
    serviceRegion: string;
  };
  channels: Record<string, ChannelStatus>;
}

const COPY: Record<
  UiLang,
  {
    badge: string;
    title: string;
    subtitle: string;
    connectVaultBtn: string;
    connectedBadge: string;
    readyDraftBadge: string;
    campaignTopicLabel: string;
    cityLabel: string;
    emailTargetLabel: string;
    homeownerLabel: string;
    runSocialAllBtn: string;
    runEmailSeqBtn: string;
    runInboxTriageBtn: string;
    runDocAutoFillBtn: string;
    openDownloadsLink: string;
    socialCardTitle: string;
    socialCardDesc: string;
    emailCardTitle: string;
    emailCardDesc: string;
    inboxCardTitle: string;
    inboxCardDesc: string;
    docCardTitle: string;
    docCardDesc: string;
    running: string;
  }
> = {
  en: {
    badge: 'Autonomous Social Media, Email & Document AI Hub',
    title: 'All Channels & Emails Automated by AI Agents',
    subtitle:
      'Connect Telnyx, Meta (Instagram/Facebook), Google Business, YouTube, TikTok, LinkedIn, and SMTP/Resend inside your Vault once — then let AI agents run campaigns, triage emails, and auto-fill documents straight into your Approval Queue.',
    connectVaultBtn: 'Link Keys in Vault',
    connectedBadge: 'VAULT LINKED',
    readyDraftBadge: 'STAGING READY (LINK IN VAULT TO AUTO-SEND)',
    campaignTopicLabel: 'Campaign / Completed Job Topic',
    cityLabel: 'Target Central FL City',
    emailTargetLabel: 'Recipient Homeowner Email',
    homeownerLabel: 'Homeowner / Contact Name',
    runSocialAllBtn: 'Stage 6-Channel Social Blitz',
    runEmailSeqBtn: 'Stage Follow-Up Email Sequence',
    runInboxTriageBtn: 'Draft AI Inbox Reply',
    runDocAutoFillBtn: 'Stage Auto-Filled PDF Packet',
    openDownloadsLink: 'Open Trilingual AI PDF Hub',
    socialCardTitle: '6-Platform Social Media AI Agent',
    socialCardDesc:
      'Creates branded localized posts for Instagram, Facebook, Google Business Profile, YouTube Shorts, TikTok, and LinkedIn in one click.',
    emailCardTitle: 'Automated Quote & Comfort Club Emails',
    emailCardDesc:
      'Sends a 2-step 30% Tax Credit & $69 heatwave tune-up follow-up sequence in EN / ES / PT.',
    inboxCardTitle: 'Inbound Email Triage & Instant Reply Agent',
    inboxCardDesc:
      'Reads incoming homeowner questions, pairs live dispatch slot availability, and stages crisp replies for 1-click sign-off.',
    docCardTitle: 'AI Auto-Filled Executive Document Packet',
    docCardDesc:
      'Prepares pre-filled Proposal, EPA 2026 Report & Equipment Passport links in the active language and Brand header.',
    running: 'Running Agent...',
  },
  es: {
    badge: 'Centro Autónomo de Redes Sociales, Correo y Documentos IA',
    title: 'Todas las Redes y Correos Automatizados por Agentes IA',
    subtitle:
      'Conecta Telnyx, Meta (Instagram/Facebook), Google Business, YouTube, TikTok, LinkedIn y SMTP/Resend en tu Bóveda una vez — los agentes IA ejecutan campañas, responden correos y prellenan documentos hacia tu Cola de Aprobación.',
    connectVaultBtn: 'Conectar en Bóveda',
    connectedBadge: 'BÓVEDA CONECTADA',
    readyDraftBadge: 'LISTO EN BORRADOR (CONECTA EN BÓVEDA)',
    campaignTopicLabel: 'Tema de Campaña / Trabajo Completado',
    cityLabel: 'Ciudad Objetivo en Florida Central',
    emailTargetLabel: 'Correo del Propietario',
    homeownerLabel: 'Nombre del Propietario / Contacto',
    runSocialAllBtn: 'Generar Campaña en 6 Redes',
    runEmailSeqBtn: 'Preparar Secuencia de Correos',
    runInboxTriageBtn: 'Redactar Respuesta IA de Correo',
    runDocAutoFillBtn: 'Preparar Paquete PDF Prellenado',
    openDownloadsLink: 'Abrir Centro PDF con IA',
    socialCardTitle: 'Agente Social Omnicanal (6 Plataformas)',
    socialCardDesc:
      'Crea publicaciones con tu marca para Instagram, Facebook, Google Business, YouTube Shorts, TikTok y LinkedIn en un clic.',
    emailCardTitle: 'Correos Automáticos de Cotización y Club',
    emailCardDesc:
      'Genera secuencia en 2 pasos con crédito fiscal 30% y afinación de $69 en EN / ES / PT.',
    inboxCardTitle: 'Agente de Respuesta a Correos Entrantes',
    inboxCardDesc:
      'Analiza consultas de clientes y redacta respuestas listas con horarios disponibles para aprobar en 1 clic.',
    docCardTitle: 'Paquete Documental Prellenado por IA',
    docCardDesc:
      'Prepara Propuesta, Reporte EPA 2026 y Pasaporte prellenados en tu idioma y marca activa.',
    running: 'Ejecutando Agente...',
  },
  pt: {
    badge: 'Central Autônoma de Redes Sociais, E-mail e Documentos IA',
    title: 'Todas as Redes Sociais e E-mails Automatizados por Agentes IA',
    subtitle:
      'Conecte Telnyx, Meta (Instagram/Facebook), Google Business, YouTube, TikTok, LinkedIn e SMTP/Resend no seu Cofre uma vez — os agentes geram campanhas, respondem e-mails e preenchem documentos direto na sua Fila de Aprovação.',
    connectVaultBtn: 'Conectar no Cofre',
    connectedBadge: 'COFRE CONECTADO',
    readyDraftBadge: 'RASCUNHO PRONTO (CONECTE NO COFRE)',
    campaignTopicLabel: 'Tema da Campanha / Serviço Concluído',
    cityLabel: 'Cidade na Flórida Central',
    emailTargetLabel: 'E-mail do Cliente',
    homeownerLabel: 'Nome do Cliente / Contato',
    runSocialAllBtn: 'Gerar Campanha em 6 Redes',
    runEmailSeqBtn: 'Preparar Sequência de E-mails',
    runInboxTriageBtn: 'Redigir Resposta IA de E-mail',
    runDocAutoFillBtn: 'Preparar Pacote PDF Preenchido',
    openDownloadsLink: 'Abrir Central PDF com IA',
    socialCardTitle: 'Agente Social em 6 Plataformas',
    socialCardDesc:
      'Cria publicações com sua marca para Instagram, Facebook, Google Business, YouTube Shorts, TikTok e LinkedIn em um clique.',
    emailCardTitle: 'E-mails Automáticos de Proposta e Clube',
    emailCardDesc:
      'Monta sequência de 2 etapas com crédito fiscal 30% e revisão de $69 em EN / ES / PT.',
    inboxCardTitle: 'Agente de Triagem de Caixa de Entrada',
    inboxCardDesc:
      'Prepara respostas rápidas com disponibilidade de técnicos pronta para aprovação em 1 clique.',
    docCardTitle: 'Pacote de Documentos Preenchido por IA',
    docCardDesc:
      'Gera Proposta, Relatório EPA 2026 e Passaporte preenchidos no idioma e marca ativos.',
    running: 'Executando Agente...',
  },
};

export function AutomationAgentsPanel({
  onSwitchToVault,
  onStaged,
}: {
  onSwitchToVault: () => void;
  onStaged: (message: string) => void;
}) {
  const { lang } = useI18n();
  const copy = COPY[lang] ?? COPY.en;

  const [status, setStatus] = useState<AutomationStatusResponse | null>(null);
  const [topic, setTopic] = useState('18.5 SEER2 Inverter Install & Hurricane Surge Shield');
  const [city, setCity] = useState('Lake Nona');
  const [recipientEmail, setRecipientEmail] = useState('homeowner@orlandoclimate.com');
  const [homeownerName, setHomeownerName] = useState('Elena Vargas');
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [resultBanner, setResultBanner] = useState<string | null>(null);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const fetchStatus = async () => {
    const res = await fetch('/api/agents/automation');
    if (res.ok) {
      setStatus((await res.json()) as AutomationStatusResponse);
    }
  };

  useEffect(() => {
    fetchStatus().catch(() => undefined);
  }, []);

  const triggerAction = async (
    action:
      | 'social_all_channels'
      | 'email_sequence'
      | 'email_inbox_triage'
      | 'autofill_doc_package',
    label: string
  ) => {
    setBusyAction(action);
    setResultBanner(null);
    try {
      const res = await fetch('/api/agents/automation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          language: lang,
          topic,
          city,
          recipientEmail,
          homeownerName,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        const msg = `${label}: ${data.stagedCount} outbound draft(s) staged in Approval Queue (${lang.toUpperCase()}).`;
        setResultBanner(msg);
        onStaged(msg);
        if (voiceEnabled) {
          const spoken =
            lang === 'es'
              ? `${label} completado. ${data.stagedCount} borradores listos en la cola de aprobación.`
              : lang === 'pt'
                ? `${label} concluído. ${data.stagedCount} rascunhos prontos na fila de aprovação.`
                : `${label} complete. ${data.stagedCount} drafts staged in your owner approval queue.`;
          void speakWithAvaVoice(spoken, lang);
        }
      } else {
        setResultBanner(data.error || `${label} failed`);
      }
    } finally {
      setBusyAction(null);
    }
  };

  const channels = status ? Object.entries(status.channels) : [];

  return (
    <section className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
              <Sparkles className="h-3.5 w-3.5 text-glacial-600" /> {copy.badge}
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">{copy.title}</h2>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">{copy.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setVoiceEnabled((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-bold transition ${
                voiceEnabled
                  ? 'bg-glacial-500 text-white hover:bg-glacial-600'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              {voiceEnabled ? 'Ava Voice: ON' : 'Ava Voice: OFF'}
            </button>
            <button
              type="button"
              onClick={onSwitchToVault}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              <KeyRound className="h-3.5 w-3.5 text-sky-300" /> {copy.connectVaultBtn}
            </button>
          </div>
        </div>

        {/* Live Channel Linkage Matrix */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {channels.map(([key, info]) => (
            <div
              key={key}
              className="rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 text-xs"
            >
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                {key === 'telnyx' ? (
                  <PhoneCall className="h-3.5 w-3.5 text-dispatch-500" />
                ) : key === 'email_automation' ? (
                  <Mail className="h-3.5 w-3.5 text-glacial-600" />
                ) : (
                  <Share2 className="h-3.5 w-3.5 text-glacial-600" />
                )}
                <span>{info.label}</span>
              </div>
              <div
                className={`mt-2 inline-flex rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${
                  info.connected
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'bg-amber-100 text-amber-900'
                }`}
              >
                {info.connected ? copy.connectedBadge : copy.readyDraftBadge}
              </div>
            </div>
          ))}
        </div>

        {/* Shared Context Controls */}
        <div className="mt-5 grid gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 sm:grid-cols-4">
          <label className="text-xs font-semibold text-slate-700">
            {copy.campaignTopicLabel}
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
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
            {copy.homeownerLabel}
            <input
              value={homeownerName}
              onChange={(e) => setHomeownerName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700">
            {copy.emailTargetLabel}
            <input
              type="email"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
            />
          </label>
        </div>

        {resultBanner && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            {resultBanner}
          </div>
        )}
      </div>

      {/* 4 Autonomous Agent Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        <article className="glass-panel flex flex-col justify-between rounded-3xl p-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 font-mono text-[11px] font-bold text-sky-900">
              <Share2 className="h-3.5 w-3.5" /> IG / FB / GBP / YT / TIKTOK / LINKEDIN
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
              {copy.socialCardTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{copy.socialCardDesc}</p>
          </div>
          <button
            type="button"
            disabled={busyAction === 'social_all_channels'}
            onClick={() => triggerAction('social_all_channels', copy.socialCardTitle)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-glacial-500 px-4 py-3 text-xs font-bold text-white hover:bg-glacial-600 disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            {busyAction === 'social_all_channels' ? copy.running : copy.runSocialAllBtn}
          </button>
        </article>

        <article className="glass-panel flex flex-col justify-between rounded-3xl p-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold text-amber-900">
              <Mail className="h-3.5 w-3.5" /> SMTP / RESEND SEQUENCE
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
              {copy.emailCardTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{copy.emailCardDesc}</p>
          </div>
          <button
            type="button"
            disabled={busyAction === 'email_sequence'}
            onClick={() => triggerAction('email_sequence', copy.emailCardTitle)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-dispatch-500 px-4 py-3 text-xs font-bold text-white hover:bg-dispatch-600 disabled:opacity-60"
          >
            <Mail className="h-3.5 w-3.5" />
            {busyAction === 'email_sequence' ? copy.running : copy.runEmailSeqBtn}
          </button>
        </article>

        <article className="glass-panel flex flex-col justify-between rounded-3xl p-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-mono text-[11px] font-bold text-emerald-900">
              <Inbox className="h-3.5 w-3.5" /> INBOX TRIAGE AI
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
              {copy.inboxCardTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{copy.inboxCardDesc}</p>
          </div>
          <button
            type="button"
            disabled={busyAction === 'email_inbox_triage'}
            onClick={() => triggerAction('email_inbox_triage', copy.inboxCardTitle)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60"
          >
            <Inbox className="h-3.5 w-3.5 text-sky-300" />
            {busyAction === 'email_inbox_triage' ? copy.running : copy.runInboxTriageBtn}
          </button>
        </article>

        <article className="glass-panel flex flex-col justify-between rounded-3xl p-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 font-mono text-[11px] font-bold text-sky-900">
              <Wand2 className="h-3.5 w-3.5" /> AI ACROFORM AUTO-FILL
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
              {copy.docCardTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{copy.docCardDesc}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busyAction === 'autofill_doc_package'}
              onClick={() => triggerAction('autofill_doc_package', copy.docCardTitle)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              <Wand2 className="h-3.5 w-3.5" />
              {busyAction === 'autofill_doc_package' ? copy.running : copy.runDocAutoFillBtn}
            </button>
            <Link
              href="/downloads"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-900 hover:bg-slate-50"
            >
              <FileText className="h-3.5 w-3.5 text-glacial-600" />
              {copy.openDownloadsLink}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
