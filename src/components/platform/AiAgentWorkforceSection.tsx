'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CloudSun,
  Mail,
  PhoneCall,
  Share2,
  Square,
  Volume2,
  Wand2,
  Wrench,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { LiquidGlassCard } from '@/components/ui/LiquidGlassCard';
import { speakWithAvaVoice, stopAvaVoice } from '@/lib/voice/client-player';
import type { UiLang } from '@/lib/i18n/dictionaries';

export interface AiWorkforceAgentSpec {
  id: string;
  badge: string;
  name: string;
  summary: string;
  voiceScript: string;
  href: string;
  cta: string;
}

export const AI_AGENT_WORKFORCE_BY_LANG: Record<
  UiLang,
  {
    sectionBadge: string;
    sectionTitle: string;
    sectionSubtitle: string;
    listenAllBtn: string;
    stopVoiceBtn: string;
    listenCardBtn: string;
    speakingCardBtn: string;
    allBriefScript: string;
    agents: AiWorkforceAgentSpec[];
  }
> = {
  en: {
    sectionBadge: '6 Autonomous AI Agents | Unified Ava Neural Voice (EN / ES / PT)',
    sectionTitle: 'Your 24/7 Autonomous HVAC AI Workforce — Ready Out of the Box',
    sectionSubtitle:
      'Every agent speaks and operates in English, Spanish, and Portuguese with the exact executive voice persona across phone dispatch, social media, email automation, field repair diagnostics, and verbal PDF filling.',
    listenAllBtn: 'Hear Full AI Workforce Brief',
    stopVoiceBtn: 'Stop Voice',
    listenCardBtn: 'Hear Agent Briefing',
    speakingCardBtn: 'Speaking...',
    allBriefScript:
      'Your HVAC AI Workforce includes six specialized agents operating in English, Spanish, and Portuguese: 24-7 Telnyx voice and text capture, six-channel social media publishing, automated email follow-up and inbox triage, verbal document auto-fill across all five PDFs, offline field technician fault diagnosis, and live Orlando heatwave advisory automation.',
    agents: [
      {
        id: 'telnyx-voice-sms',
        badge: '24/7 TELEPHONY AI',
        name: 'Telnyx Voice & Missed-Call SMS Agent',
        summary:
          'Answers after-hours overflow calls in EN / ES / PT, qualifies emergency no-cool homes, sends instant missed-call texts, and books dispatch slots.',
        voiceScript:
          'The Telnyx 24-7 Voice and SMS Agent captures every missed call within seconds in English, Spanish, or Portuguese, prioritizes high-heat emergencies, and routes jobs straight to your dispatch board.',
        href: '/admin',
        cta: 'Open Telnyx Simulator',
      },
      {
        id: 'omnichannel-social',
        badge: '6-PLATFORM SOCIAL AI',
        name: 'Social Media & Visual Proof Agent',
        summary:
          'Publishes neighborhood job wins, short-form scripts, and $69 seasonal promos across Instagram, Facebook, Google Business, YouTube Shorts, TikTok, and LinkedIn.',
        voiceScript:
          'The six-platform Social Media AI drafts localized posts and short-form video scripts for Instagram, Facebook, Google Business Profile, YouTube Shorts, TikTok, and LinkedIn under owner approval control.',
        href: '/admin',
        cta: 'Run Social Blitz Agent',
      },
      {
        id: 'email-automation',
        badge: 'EMAIL & INBOX AI',
        name: 'Email Follow-Up & Inbox Triage Agent',
        summary:
          'Automates 48-hour quote follow-ups, Comfort Club renewals, and priority inbox replies connected to your SMTP or Resend credentials.',
        voiceScript:
          'Once your email is linked in the Vault, the Email Automation and Inbox Triage Agent writes trilingual quote follow-ups and dispatches ready replies through your approval queue.',
        href: '/admin',
        cta: 'Open Email AI Desk',
      },
      {
        id: 'verbal-pdf-autofill',
        badge: 'VERBAL DOCUMENT AI',
        name: 'Speak-to-Fill Executive PDF Agent',
        summary:
          'Speak a client name, address, tonnage, and utility out loud (or click once) to auto-fill all 5 interactive AcroForm PDFs in EN, ES, or PT.',
        voiceScript:
          'Inside the PDF hub, speak one natural sentence out loud and the Document AI fills all five editable HVAC PDFs in English, Spanish, or Portuguese under your active company brand.',
        href: '/downloads',
        cta: 'Try Speak-to-Fill PDFs',
      },
      {
        id: 'field-fault-ai',
        badge: 'ATTIC FIELD TECH AI',
        name: 'OEM Manual & 2026 A2L Fault Assistant',
        summary:
          'Instant wiring lookups, R-454B / R-32 A2L sensor diagnostics, and hands-free spoken repair steps for field technicians offline in closets or attics.',
        voiceScript:
          'Field technicians enter a model or error code inside the tablet to pull step-by-step OEM repairs and tap Speak Fix Aloud for hands-free attic audio guidance.',
        href: '/tech',
        cta: 'Launch Field Tech AI',
      },
      {
        id: 'weather-maintenance',
        badge: 'CLIMATE & RETENTION AI',
        name: 'NOAA Heatwave & Comfort Club Loop Agent',
        summary:
          'Watches live KMCO Orlando weather to trigger 90F+ heatwave emergency priority banners, surge reminders, and 6-month filter renewal loops.',
        voiceScript:
          'The Climate and Retention Agent monitors live Orlando NOAA weather to shift banners during heatwaves and severe storms while scheduling six-month Comfort Club tune-ups automatically.',
        href: '/admin',
        cta: 'Inspect Climate Triggers',
      },
    ],
  },
  es: {
    sectionBadge: '6 Agentes IA Autonomos | Voz Neural Unificada Ava (EN / ES / PT)',
    sectionTitle: 'Tu Fuerza Laboral IA HVAC 24/7 — Lista Desde el Primer Minuto',
    sectionSubtitle:
      'Cada agente habla y opera en Espanol, Portugues e Ingles con la misma voz ejecutiva en telefono, redes sociales, correos automaticos, tabletas de campo y llenado verbal de PDFs.',
    listenAllBtn: 'Escuchar Resumen Completo IA',
    stopVoiceBtn: 'Detener Voz',
    listenCardBtn: 'Escuchar Agente',
    speakingCardBtn: 'Hablando...',
    allBriefScript:
      'Tu equipo de agentes IA incluye seis especialistas trabajando en Espanol, Portugues e Ingles: atencion Telnyx 24 horas por voz y texto, publicacion en seis redes sociales, secuencias y respuestas automaticas de correo, llenado por voz de cinco PDFs ejecutivos, diagnostico tecnico sin senal y alertas climaticas NOAA para Orlando.',
    agents: [
      {
        id: 'telnyx-voice-sms',
        badge: 'TELEFONIA IA 24/7',
        name: 'Agente Telnyx Voz y SMS Llamada Perdida',
        summary:
          'Atiende llamadas nocturnas en EN / ES / PT, clasifica emergencias sin frio, envia SMS al instante y agenda turnos de despacho.',
        voiceScript:
          'El agente Telnyx 24 horas responde cada llamada perdida en segundos en Espanol, Portugues o Ingles, prioriza emergencias por calor y crea la orden en tu tablero.',
        href: '/admin',
        cta: 'Probar Simulador Telnyx',
      },
      {
        id: 'omnichannel-social',
        badge: 'IA 6 REDES SOCIALES',
        name: 'Agente Social y Prueba Visual Local',
        summary:
          'Publica instalaciones reales, guiones cortos y ofertas de $69 en Instagram, Facebook, Google Business, YouTube Shorts, TikTok y LinkedIn.',
        voiceScript:
          'El agente de redes sociales redacta publicaciones y guiones cortos para seis plataformas con tu marca, pasando siempre por la cola de aprobacion del dueno.',
        href: '/admin',
        cta: 'Ejecutar Campana Social',
      },
      {
        id: 'email-automation',
        badge: 'CORREO E INBOX IA',
        name: 'Agente de Secuencias y Bandeja de Correo',
        summary:
          'Automatiza seguimientos a 48 horas, renovaciones Comfort Club y respuestas prioritarias conectadas a tu SMTP o Resend.',
        voiceScript:
          'Al conectar tu correo en la Boveda, el agente de correo redacta seguimientos trilingues de cotizaciones y respuestas urgentes listas para aprobar.',
        href: '/admin',
        cta: 'Abrir Centro Correo IA',
      },
      {
        id: 'verbal-pdf-autofill',
        badge: 'DOCUMENTOS POR VOZ IA',
        name: 'Agente PDF Rellenable por Voz',
        summary:
          'Dicta nombre del propietario, direccion, toneladas y compania electrica para llenar automaticamente los 5 PDFs AcroForm en ES, PT o EN.',
        voiceScript:
          'Dentro del centro de descargas solo di una frase en voz alta y la inteligencia artificial llena los cinco documentos PDF editables en tu idioma y con tu marca.',
        href: '/downloads',
        cta: 'Probar PDFs por Voz',
      },
      {
        id: 'field-fault-ai',
        badge: 'ASISTENTE TECNICO IA',
        name: 'Asistente de Fallas OEM y EPA 2026 A2L',
        summary:
          'Diagnostico instantaneo de codigos, sensores R-454B / R-32 y lectura por voz manos libres para tecnicos en aticos.',
        voiceScript:
          'Los tecnicos ingresan el modelo o codigo de error en la tableta para obtener pasos de reparacion y escuchar las instrucciones por voz sin soltar sus herramientas.',
        href: '/tech',
        cta: 'Abrir Asistente Tecnico',
      },
      {
        id: 'weather-maintenance',
        badge: 'CLIMA Y RETENCION IA',
        name: 'Agente Ola de Calor NOAA y Comfort Club',
        summary:
          'Monitorea clima NOAA en Orlando para activar alertas de emergencia 90F+, supresores de tormenta y renovaciones semestrales.',
        voiceScript:
          'El agente climatico vigila el radar NOAA de Orlando para ajustar promociones de calor extremo y programar mantenimientos Comfort Club cada seis meses.',
        href: '/admin',
        cta: 'Ver Alertas Climaticas',
      },
    ],
  },
  pt: {
    sectionBadge: '6 Agentes IA Autonomos | Voz Neural Unificada Ava (EN / ES / PT)',
    sectionTitle: 'Sua Equipe de Agentes IA HVAC 24/7 — Pronta para Operar',
    sectionSubtitle:
      'Cada agente fala e atua em Portugues, Espanhol e Ingles com a mesma voz executiva no telefone, redes sociais, e-mails automaticos, tablets de campo e preenchimento verbal de PDFs.',
    listenAllBtn: 'Ouvir Resumo Completo IA',
    stopVoiceBtn: 'Parar Voz',
    listenCardBtn: 'Ouvir Agente',
    speakingCardBtn: 'Falando...',
    allBriefScript:
      'Sua equipe de agentes IA conta com seis especialistas em Portugues, Espanhol e Ingles: atendimento Telnyx 24 horas por voz e SMS, publicacao em seis redes sociais, sequencias e triagem automatica de e-mails, preenchimento por voz de cinco PDFs executivos, diagnostico tecnico offline e alertas climaticos NOAA.',
    agents: [
      {
        id: 'telnyx-voice-sms',
        badge: 'TELEFONIA IA 24/7',
        name: 'Agente Telnyx Voz e SMS Chamada Perdida',
        summary:
          'Atende ligacoes noturnas em EN / ES / PT, prioriza emergencias sem ar frio, envia SMS na hora e agenda horarios de despacho.',
        voiceScript:
          'O agente Telnyx 24 horas responde chamadas perdidas em segundos em Portugues, Espanhol ou Ingles, prioriza emergencias de calor e registra o chamado.',
        href: '/admin',
        cta: 'Testar Simulador Telnyx',
      },
      {
        id: 'omnichannel-social',
        badge: 'IA 6 REDES SOCIAIS',
        name: 'Agente Social e Prova Visual Local',
        summary:
          'Cria postagens de obras concluidas, roteiros curtos e ofertas de $69 no Instagram, Facebook, Google Business, YouTube Shorts, TikTok e LinkedIn.',
        voiceScript:
          'O agente de redes sociais gera postagens localizadas e roteiros curtos para seis plataformas com a sua marca, sempre passando pela fila de aprovacao.',
        href: '/admin',
        cta: 'Rodar Campanha Social',
      },
      {
        id: 'email-automation',
        badge: 'E-MAIL E INBOX IA',
        name: 'Agente de Sequencias e Caixa de Entrada',
        summary:
          'Automatiza follow-ups em 48h, renovacoes Comfort Club e respostas prioritarias conectadas ao seu SMTP ou Resend.',
        voiceScript:
          'Ao vincular seu SMTP ou Resend no Cofre, o agente prepara sequencias de orcamento e respostas rapidas na sua fila de aprovacao em um clique.',
        href: '/admin',
        cta: 'Abrir Central E-mail IA',
      },
      {
        id: 'verbal-pdf-autofill',
        badge: 'DOCUMENTOS POR VOZ IA',
        name: 'Agente PDF Preenchivel por Voz',
        summary:
          'Fale nome do cliente, endereco, capacidade e concessionaria para preencher todos os 5 PDFs AcroForm em PT, ES ou EN.',
        voiceScript:
          'Na central de downloads basta falar uma frase em voz alta e a inteligencia artificial preenche os cinco PDFs editaveis no seu idioma e com a sua marca.',
        href: '/downloads',
        cta: 'Testar PDFs por Voz',
      },
      {
        id: 'field-fault-ai',
        badge: 'ASSISTENTE TECNICO IA',
        name: 'Assistente OEM e Falhas EPA 2026 A2L',
        summary:
          'Diagnostico rapido de codigos, sensores R-454B / R-32 e leitura por voz maos livres para tecnicos no sotao.',
        voiceScript:
          'Os tecnicos digitam o modelo ou codigo de erro no tablet para receber instrucoes de reparo e ouvir o passo a passo por voz sem largar as ferramentas.',
        href: '/tech',
        cta: 'Abrir Tablet Tecnico IA',
      },
      {
        id: 'weather-maintenance',
        badge: 'CLIMA E RETENCAO IA',
        name: 'Agente Onda de Calor NOAA e Comfort Club',
        summary:
          'Monitora clima NOAA em Orlando para ativar alertas de calor acima de 90F, protetores de surto e revisoes semestrais.',
        voiceScript:
          'O agente climatico acompanha os dados NOAA de Orlando para priorizar emergencias em ondas de calor e programar revisoes Comfort Club a cada seis meses.',
        href: '/admin',
        cta: 'Ver Gatilhos Climaticos',
      },
    ],
  },
};

const AGENT_ICONS: Record<string, typeof Bot> = {
  'telnyx-voice-sms': PhoneCall,
  'omnichannel-social': Share2,
  'email-automation': Mail,
  'verbal-pdf-autofill': Wand2,
  'field-fault-ai': Wrench,
  'weather-maintenance': CloudSun,
};

export function AiAgentWorkforceSection() {
  const { lang } = useI18n();
  const copy = AI_AGENT_WORKFORCE_BY_LANG[lang] ?? AI_AGENT_WORKFORCE_BY_LANG.en;
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const handleSpeak = async (id: string, script: string) => {
    if (speakingId === id) {
      stopAvaVoice();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(id);
    await speakWithAvaVoice(script, lang);
    setSpeakingId((current) => (current === id ? null : current));
  };

  return (
    <section id="ai-agents" className="glass-panel scroll-mt-24 rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1 font-mono text-xs font-bold text-sky-300">
            <Bot className="h-3.5 w-3.5" /> {copy.sectionBadge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {copy.sectionTitle}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">{copy.sectionSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => handleSpeak('all', copy.allBriefScript)}
          className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold shadow-sm transition ${
            speakingId === 'all'
              ? 'bg-dispatch-500 text-white hover:bg-dispatch-600'
              : 'bg-glacial-500 text-white hover:bg-glacial-600'
          }`}
        >
          {speakingId === 'all' ? (
            <>
              <Square className="h-3.5 w-3.5" /> {copy.stopVoiceBtn}
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4" /> {copy.listenAllBtn}
            </>
          )}
        </button>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {copy.agents.map((agent) => {
          const Icon = AGENT_ICONS[agent.id] ?? Bot;
          const isSpeaking = speakingId === agent.id;
          return (
            <LiquidGlassCard key={agent.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 font-mono text-[10px] font-bold text-sky-900">
                    <Icon className="h-3.5 w-3.5 text-glacial-600" />
                    {agent.badge}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                  {agent.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{agent.summary}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3.5">
                <button
                  type="button"
                  onClick={() => handleSpeak(agent.id, agent.voiceScript)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                    isSpeaking
                      ? 'bg-dispatch-500 text-white'
                      : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Volume2 className="h-3.5 w-3.5 text-glacial-600" />
                  {isSpeaking ? copy.speakingCardBtn : copy.listenCardBtn}
                </button>

                <Link
                  href={agent.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-glacial-600 hover:underline"
                >
                  {agent.cta} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </LiquidGlassCard>
          );
        })}
      </div>
    </section>
  );
}
