'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Cpu,
  Gauge,
  Play,
  ShieldCheck,
  Square,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { LiquidGlassCard } from '@/components/ui/LiquidGlassCard';
import { formatCents } from '@/lib/finance/money';
import {
  calculateOperatorRevenueUplift,
  type OperatorPlanTier,
} from '@/lib/finance/operator-roi';
import { speakWithAvaVoice, stopAvaVoice } from '@/lib/voice/client-player';
import type { UiLang } from '@/lib/i18n/dictionaries';

export interface StandardBadgeSpec {
  id: 'acca' | 'nate' | 'epa' | 'qbo_financing';
  code: string;
  title: string;
  detail: string;
}

export interface WalkthroughChapterSpec {
  id: string;
  timestamp: string;
  title: string;
  summary: string;
  href: string;
  cta: string;
}

export interface MigrationBenchmarkSpec {
  id: string;
  profileTitle: string;
  legacySource: string;
  targetPlanLabel: string;
  serviceVans: number;
  missedCallsPerWeek: number;
  avgRepairDollars: number;
  avgReplacementDollars: number;
  selectedTier: OperatorPlanTier;
  highlights: [string, string];
}

export const STANDARDS_PROOF_COPY: Record<
  UiLang,
  {
    badge: string;
    title: string;
    subtitle: string;
    standards: StandardBadgeSpec[];
    walkthroughBadge: string;
    walkthroughTitle: string;
    playAllBtn: string;
    stopBtn: string;
    fullWalkthroughScript: string;
    chapters: WalkthroughChapterSpec[];
    benchmarksTitle: string;
    benchmarksSubtitle: string;
    annualUpliftLabel: string;
    crmSavedLabel: string;
    paybackLabel: string;
    daySingular: string;
    dayPlural: string;
    perYearSuffix: string;
    perMonthSuffix: string;
    disclosureNote: string;
    migrationProfiles: MigrationBenchmarkSpec[];
  }
> = {
  en: {
    badge: 'Engineering Standards, Integrations & Fleet Benchmarks',
    title: 'NATE / ACCA Discipline + QuickBooks & Financing Readiness',
    subtitle:
      'Built directly around residential mechanical engineering standards, two-way accounting sync, and transparent replacement financing—without fabricated reviews or hidden per-van taxes.',
    standards: [
      {
        id: 'acca',
        code: 'ACCA MANUAL J / S / D',
        title: 'ACCA Load, Sizing & Duct Alignment',
        detail:
          'Captures tonnage, static pressure (<0.60 IWC), and sealed plenum transitions across proposals and field checklists.',
      },
      {
        id: 'nate',
        code: 'NATE FIELD DISCIPLINE',
        title: 'NATE-Aligned Diagnostic Checklists',
        detail:
          'Enforces superheat, subcooling, 18–22F delta-T cooling split, and ±6% capacitor health verification on every service call.',
      },
      {
        id: 'epa',
        code: 'EPA 608 + 2026 A2L',
        title: 'Offline Attic R-454B / R-32 Compliance',
        detail:
          'IndexedDB attic offline cylinder recovery/charge logging paired with fillable EPA Section 608 PDFs.',
      },
      {
        id: 'qbo_financing',
        code: 'QUICKBOOKS + 3 LENDERS',
        title: 'QuickBooks 2-Way Sync & Consumer Financing',
        detail:
          'Two-way QuickBooks Online accounting sync plus GoodLeap, Synchrony HOME & GreenSky plans inside quotes.',
      },
    ],
    walkthroughBadge: '60-SECOND EXECUTIVE AUDIO WALKTHROUGH (AVA NEURAL)',
    walkthroughTitle: 'Hear How Owners Replace Legacy FSM Software in One Weekend',
    playAllBtn: 'Play 60-Second Walkthrough',
    stopBtn: 'Stop Walkthrough',
    fullWalkthroughScript:
      'Welcome to hvac dot unykorn dot ai. First: instead of three hundred to four hundred fifty dollars per truck seat, you pay one flat branch rate starting at two ninety-nine a month with zero per-van penalties. Second: six autonomous AI agents capture missed calls in twenty seconds across English, Spanish, and Portuguese, run six social channels, automate emails, and auto-fill five AcroForm PDFs. Third: two-way QuickBooks Online sync keeps invoices and job costing aligned while GoodLeap, Synchrony HOME, and GreenSky monthly plans appear directly inside every Good, Better, Best proposal. Fourth: physical NFC air-handler passports turn one-time repairs into repeat dispatch. Fifth: every portal—homeowner, offline attic technician tablet, dispatch desk, and fillable PDFs—is live right now with zero gatekeeping.',
    chapters: [
      {
        id: 'flat-rate',
        timestamp: '0:00–0:12',
        title: 'Flat Branch Rate vs. Per-Seat Tax',
        summary: '$299 / $599 / $1,299 flat branch licensing with zero per-tech penalties.',
        href: '#pricing',
        cta: 'View Pricing',
      },
      {
        id: 'ai-workforce',
        timestamp: '0:12–0:24',
        title: '24/7 EN/ES/PT AI Workforce',
        summary: 'Telnyx missed-call capture, 6 social platforms, email sequences & verbal PDFs.',
        href: '#ai-agents',
        cta: 'Hear Agents',
      },
      {
        id: 'qbo-financing',
        timestamp: '0:24–0:36',
        title: 'QuickBooks Sync & 3 Named Lenders',
        summary: 'Intuit QBO 2-way Vault + GoodLeap, Synchrony HOME & GreenSky quote math.',
        href: '/?view=homeowner#quotes',
        cta: 'Inspect Quotes',
      },
      {
        id: 'nfc-epa',
        timestamp: '0:36–0:48',
        title: 'NFC Passports & Offline EPA 2026 Tablet',
        summary: 'Indoor unit tap passports plus IndexedDB A2L logging in zero-signal attics.',
        href: '/tap/unit/UNIT-CLIMATE-01',
        cta: 'Tap NFC Passport',
      },
      {
        id: 'live-sandbox',
        timestamp: '0:48–1:00',
        title: 'Zero-Gate Live Sandbox & Launch',
        summary: 'Test Admin, Tech, Client & Fillable PDFs before booking a single call.',
        href: '/admin',
        cta: 'Open Admin Desk',
      },
    ],
    benchmarksTitle: 'Deterministic Fleet Migration Profiles (Modeled Benchmarks)',
    benchmarksSubtitle:
      'Calculated directly from published legacy per-seat SaaS rates ($350/van/mo) and deterministic recovery arithmetic.',
    annualUpliftLabel: 'Modeled Annual Uplift + Savings',
    crmSavedLabel: 'Seat Fee Savings',
    paybackLabel: 'Est. Payback',
    daySingular: 'Day',
    dayPlural: 'Days',
    perYearSuffix: '/yr',
    perMonthSuffix: '/mo',
    disclosureNote:
      'Transparency Notice: Figures above are deterministic arithmetic benchmarks using our integer ROI engine and published legacy $350/van/mo seat pricing—never fabricated customer testimonials or synthetic revenue claims.',
    migrationProfiles: [
      {
        id: 'servicetitan-10',
        profileTitle: '10-Van Central FL Service & Replace Fleet',
        legacySource: 'Migrating from ServiceTitan ($3,500+/mo est. seats)',
        targetPlanLabel: 'Regional Fleet OS ($599/mo flat)',
        serviceVans: 10,
        missedCallsPerWeek: 18,
        avgRepairDollars: 375,
        avgReplacementDollars: 10800,
        selectedTier: 'fleet',
        highlights: [
          'Eliminates ~$2,901/mo in per-truck seat overhead',
          'Includes QuickBooks 2-way sync + GoodLeap / Synchrony / GreenSky options',
        ],
      },
      {
        id: 'hcp-5',
        profileTitle: '5-Van Growing Residential Operator',
        legacySource: 'Upgrading from Housecall Pro + separate agency tools',
        targetPlanLabel: 'Regional Fleet OS ($599/mo flat)',
        serviceVans: 5,
        missedCallsPerWeek: 12,
        avgRepairDollars: 350,
        avgReplacementDollars: 9800,
        selectedTier: 'fleet',
        highlights: [
          'Adds EN/ES/PT 24/7 missed-call text-back & NFC unit stickers',
          'Replaces manual PDF proposals with interactive Good/Better/Best sheets',
        ],
      },
      {
        id: 'launch-3',
        profileTitle: '3-Van New Branch Launch',
        legacySource: 'Replacing spreadsheets, voicemail & paper invoices',
        targetPlanLabel: 'Growth Branch ($299/mo flat)',
        serviceVans: 3,
        missedCallsPerWeek: 8,
        avgRepairDollars: 340,
        avgReplacementDollars: 9200,
        selectedTier: 'growth',
        highlights: [
          'Pays back software cost within days on recovered no-cool calls',
          'Includes PWA install + 25 NFC equipment passports out of the box',
        ],
      },
    ],
  },
  es: {
    badge: 'Estándares de Ingeniería, Integraciones y Referencias de Flota',
    title: 'Rigor NATE / ACCA + QuickBooks Bidireccional y Financiamiento',
    subtitle:
      'Diseñado sobre estándares reales de ingeniería mecánica residencial, sincronización contable bidireccional y financiamiento claro — sin reseñas fabricadas ni cobros ocultos por camioneta.',
    standards: [
      {
        id: 'acca',
        code: 'ACCA MANUAL J / S / D',
        title: 'Carga Térmica y Ductería ACCA',
        detail:
          'Registra tonelaje, presión estática (<0.60 IWC) y plenums sellados en propuestas y listas técnicas de campo.',
      },
      {
        id: 'nate',
        code: 'DISCIPLINA DE CAMPO NATE',
        title: 'Checklists Alineados con NATE',
        detail:
          'Valida recalentamiento, subenfriamiento, salto térmico delta-T de 18–22F y tolerancia ±6% de capacitor en cada visita.',
      },
      {
        id: 'epa',
        code: 'EPA 608 + 2026 A2L',
        title: 'Cumplimiento Offline R-454B / R-32',
        detail:
          'Registro offline en áticos mediante IndexedDB para cilindros de recuperación/carga y PDFs rellenables EPA 608.',
      },
      {
        id: 'qbo_financing',
        code: 'QUICKBOOKS + 3 FINANCIERAS',
        title: 'QuickBooks Bidireccional y Financiamiento',
        detail:
          'Sincronización bidireccional con QuickBooks Online y planes GoodLeap, Synchrony HOME y GreenSky en cotizaciones.',
      },
    ],
    walkthroughBadge: 'RECORRIDO EJECUTIVO DE 60 SEGUNDOS (VOZ NEURAL AVA)',
    walkthroughTitle: 'Escucha Cómo los Dueños Reemplazan Software por Asiento en Un Fin de Semana',
    playAllBtn: 'Reproducir Recorrido (60s)',
    stopBtn: 'Detener Audio',
    fullWalkthroughScript:
      'Bienvenido a hvac punto unykorn punto ai. Primero: en lugar de pagar trescientos a cuatrocientos cincuenta dólares por cada técnico, pagas una tarifa fija por sucursal desde doscientos noventa y nueve dólares al mes. Segundo: seis agentes de inteligencia artificial capturan llamadas perdidas en segundos en Español, Inglés y Portugués, publican en seis redes sociales y prellenan cinco documentos PDF. Tercero: la sincronización bidireccional con QuickBooks Online mantiene facturas y costos al día mientras GoodLeap, Synchrony HOME y GreenSky aparecen dentro de cada cotización Bueno, Mejor y Óptimo. Cuarto: los pasaportes físicos NFC en manejadoras convierten reparaciones únicas en despacho recurrente. Quinto: todos los portales están abiertos en vivo ahora mismo sin llamadas previas de ventas.',
    chapters: [
      {
        id: 'flat-rate',
        timestamp: '0:00–0:12',
        title: 'Tarifa Fija vs. Impuesto por Asiento',
        summary: 'Planes fijos de $299 / $599 / $1,299 sin multas por añadir camionetas.',
        href: '#pricing',
        cta: 'Ver Precios',
      },
      {
        id: 'ai-workforce',
        timestamp: '0:12–0:24',
        title: 'Fuerza Laboral IA EN/ES/PT 24/7',
        summary: 'Captura Telnyx, 6 redes sociales, correos automáticos y PDFs dictados por voz.',
        href: '#ai-agents',
        cta: 'Escuchar Agentes',
      },
      {
        id: 'qbo-financing',
        timestamp: '0:24–0:36',
        title: 'QuickBooks Online y 3 Financieras',
        summary: 'Bóveda Intuit bidireccional + planes GoodLeap, Synchrony HOME y GreenSky.',
        href: '/?view=homeowner#quotes',
        cta: 'Ver Cotizador',
      },
      {
        id: 'nfc-epa',
        timestamp: '0:36–0:48',
        title: 'Pasaportes NFC y Tableta EPA 2026',
        summary: 'Stickers de 1 toque en manejadora más bitácora A2L offline en áticos.',
        href: '/tap/unit/UNIT-CLIMATE-01',
        cta: 'Probar NFC',
      },
      {
        id: 'live-sandbox',
        timestamp: '0:48–1:00',
        title: 'Sandbox Abierto Sin Barreras',
        summary: 'Prueba Administración, Tableta Técnica, Clientes y PDFs rellenables hoy mismo.',
        href: '/admin',
        cta: 'Abrir Centro Mando',
      },
    ],
    benchmarksTitle: 'Perfiles Determinísticos de Migración de Flota (Referencias Modeladas)',
    benchmarksSubtitle:
      'Calculados directamente con tarifas públicas por asiento ($350/camioneta/mes) y matemática entera determinística.',
    annualUpliftLabel: 'Incremento + Ahorro Anual Modelado',
    crmSavedLabel: 'Ahorro en Licencias',
    paybackLabel: 'Retorno Est.',
    daySingular: 'Día',
    dayPlural: 'Días',
    perYearSuffix: '/año',
    perMonthSuffix: '/mes',
    disclosureNote:
      'Nota de Transparencia: Las cifras superiores son proyecciones determinísticas basadas en nuestro motor entero y tarifas de referencia ($350/camioneta/mes) — nunca testimonios fabricados ni datos simulados.',
    migrationProfiles: [
      {
        id: 'servicetitan-10',
        profileTitle: 'Flota de 10 Camionetas Servicio y Reemplazo',
        legacySource: 'Migrando desde ServiceTitan (~$3,500/mes est.)',
        targetPlanLabel: 'Flota Regional OS ($599/mes fijo)',
        serviceVans: 10,
        missedCallsPerWeek: 18,
        avgRepairDollars: 375,
        avgReplacementDollars: 10800,
        selectedTier: 'fleet',
        highlights: [
          'Elimina ~$2,901/mes en sobrecosto de licencias por camioneta',
          'Incluye QuickBooks bidireccional + planes GoodLeap / Synchrony / GreenSky',
        ],
      },
      {
        id: 'hcp-5',
        profileTitle: 'Operador Residencial de 5 Camionetas',
        legacySource: 'Actualizando desde Housecall Pro + agencias aparte',
        targetPlanLabel: 'Flota Regional OS ($599/mes fijo)',
        serviceVans: 5,
        missedCallsPerWeek: 12,
        avgRepairDollars: 350,
        avgReplacementDollars: 9800,
        selectedTier: 'fleet',
        highlights: [
          'Suma SMS automático EN/ES/PT 24/7 y stickers NFC en manejadoras',
          'Reemplaza PDFs estáticos con hojas interactivas Bueno/Mejor/Óptimo',
        ],
      },
      {
        id: 'launch-3',
        profileTitle: 'Lanzamiento de Sucursal con 3 Camionetas',
        legacySource: 'Reemplazando hojas de cálculo y facturas en papel',
        targetPlanLabel: 'Sucursal Crecimiento ($299/mes fijo)',
        serviceVans: 3,
        missedCallsPerWeek: 8,
        avgRepairDollars: 340,
        avgReplacementDollars: 9200,
        selectedTier: 'growth',
        highlights: [
          'Se paga en días al recuperar llamadas urgentes sin enfriamiento',
          'Incluye instalación PWA + 25 pasaportes NFC listos para pegar',
        ],
      },
    ],
  },
  pt: {
    badge: 'Padrões de Engenharia, Integrações e Benchmarks de Frota',
    title: 'Rigor NATE / ACCA + QuickBooks Bidirecional e Financiamento',
    subtitle:
      'Construído sobre normas reais de engenharia mecânica residencial, sincronização contábil bidirecional e financiamento claro — sem depoimentos fabricados nem taxas ocultas por veículo.',
    standards: [
      {
        id: 'acca',
        code: 'ACCA MANUAL J / S / D',
        title: 'Carga Térmica e Dutos ACCA',
        detail:
          'Registra capacidade, pressão estática (<0.60 IWC) e transições vedadas nas propostas e checklists técnicos.',
      },
      {
        id: 'nate',
        code: 'DISCIPLINA DE CAMPO NATE',
        title: 'Checklists Alinhados à NATE',
        detail:
          'Valida superaquecimento, subresfriamento, delta-T de 18–22F e tolerância ±6% do capacitor em cada atendimento.',
      },
      {
        id: 'epa',
        code: 'EPA 608 + 2026 A2L',
        title: 'Conformidade Offline R-454B / R-32',
        detail:
          'Registro offline no sótão via IndexedDB para cilindros de recolhimento/carga e PDFs preenchíveis EPA 608.',
      },
      {
        id: 'qbo_financing',
        code: 'QUICKBOOKS + 3 PARCEIROS',
        title: 'QuickBooks Bidirecional e Financiamento',
        detail:
          'Sincronização bidirecional QuickBooks Online além de planos GoodLeap, Synchrony HOME e GreenSky nas cotações.',
      },
    ],
    walkthroughBadge: 'APRESENTAÇÃO EXECUTIVA DE 60 SEGUNDOS (VOZ NEURAL AVA)',
    walkthroughTitle: 'Ouça Como Donos Substituem Sistemas por Assento em Um Fim de Semana',
    playAllBtn: 'Ouvir Apresentação (60s)',
    stopBtn: 'Parar Áudio',
    fullWalkthroughScript:
      'Bem-vindo ao hvac ponto unykorn ponto ai. Primeiro: em vez de pagar trezentos a quatrocentos e cinquenta dólares por técnico, você paga um valor fixo por filial a partir de duzentos e noventa e nove dólares por mês. Segundo: seis agentes de inteligência artificial capturam ligações perdidas em segundos em Português, Espanhol e Inglês, publicam em seis redes sociais e preenchem cinco PDFs por voz. Terceiro: a sincronização bidirecional com QuickBooks Online mantém faturas e custos alinhados enquanto GoodLeap, Synchrony HOME e GreenSky aparecem diretamente em cada proposta Bom, Melhor e Ideal. Quarto: passaportes físicos NFC nas unidades transformam reparos pontuais em recorrência. Quinto: todos os portais estão abertos ao vivo agora mesmo sem agendar reunião de vendas.',
    chapters: [
      {
        id: 'flat-rate',
        timestamp: '0:00–0:12',
        title: 'Valor Fixo vs. Taxa por Assento',
        summary: 'Planos fixos de $299 / $599 / $1,299 sem cobrança por técnico extra.',
        href: '#pricing',
        cta: 'Ver Planos',
      },
      {
        id: 'ai-workforce',
        timestamp: '0:12–0:24',
        title: 'Equipe IA EN/ES/PT 24/7',
        summary: 'Captura Telnyx, 6 redes sociais, e-mails automáticos e PDFs falados.',
        href: '#ai-agents',
        cta: 'Ouvir Agentes',
      },
      {
        id: 'qbo-financing',
        timestamp: '0:24–0:36',
        title: 'QuickBooks Online e 3 Financeiras',
        summary: 'Cofre Intuit bidirecional + planos GoodLeap, Synchrony HOME e GreenSky.',
        href: '/?view=homeowner#quotes',
        cta: 'Ver Orçamentos',
      },
      {
        id: 'nfc-epa',
        timestamp: '0:36–0:48',
        title: 'Passaportes NFC e Tablet EPA 2026',
        summary: 'Adesivos 1-toque na unidade e registro A2L offline sem sinal no sótão.',
        href: '/tap/unit/UNIT-CLIMATE-01',
        cta: 'Testar NFC',
      },
      {
        id: 'live-sandbox',
        timestamp: '0:48–1:00',
        title: 'Sandbox Aberto Sem Barreiras',
        summary: 'Teste Central do Dono, Tablet Técnico, Cliente e PDFs preenchíveis hoje.',
        href: '/admin',
        cta: 'Abrir Central',
      },
    ],
    benchmarksTitle: 'Perfis Determinísticos de Migração de Frota (Benchmarks Modelados)',
    benchmarksSubtitle:
      'Calculados diretamente sobre tarifas públicas por técnico ($350/veículo/mês) e matemática inteira exata.',
    annualUpliftLabel: 'Ganho + Economia Anual Modelada',
    crmSavedLabel: 'Economia em Licenças',
    paybackLabel: 'Retorno Est.',
    daySingular: 'Dia',
    dayPlural: 'Dias',
    perYearSuffix: '/ano',
    perMonthSuffix: '/mês',
    disclosureNote:
      'Aviso de Transparência: Os números acima são projeções determinísticas do nosso motor inteiro usando tarifas de referência ($350/veículo/mês) — nunca depoimentos fabricados ou dados simulados.',
    migrationProfiles: [
      {
        id: 'servicetitan-10',
        profileTitle: 'Frota de 10 Veículos Serviço e Troca',
        legacySource: 'Migrando do ServiceTitan (~$3,500/mês est.)',
        targetPlanLabel: 'Frota Regional OS ($599/mês fixo)',
        serviceVans: 10,
        missedCallsPerWeek: 18,
        avgRepairDollars: 375,
        avgReplacementDollars: 10800,
        selectedTier: 'fleet',
        highlights: [
          'Elimina ~$2,901/mês em taxas por assento de caminhão',
          'Inclui QuickBooks bidirecional + opções GoodLeap / Synchrony / GreenSky',
        ],
      },
      {
        id: 'hcp-5',
        profileTitle: 'Operação Residencial de 5 Veículos',
        legacySource: 'Atualizando do Housecall Pro + ferramentas extras',
        targetPlanLabel: 'Frota Regional OS ($599/mês fixo)',
        serviceVans: 5,
        missedCallsPerWeek: 12,
        avgRepairDollars: 350,
        avgReplacementDollars: 9800,
        selectedTier: 'fleet',
        highlights: [
          'Adiciona retorno SMS EN/ES/PT 24/7 e adesivos NFC nas máquinas',
          'Substitui PDFs estáticos por propostas interativas Bom/Melhor/Ideal',
        ],
      },
      {
        id: 'launch-3',
        profileTitle: 'Lançamento de Filial com 3 Veículos',
        legacySource: 'Saindo de planilhas, caixa postal e papel',
        targetPlanLabel: 'Filial Crescimento ($299/mês fixo)',
        serviceVans: 3,
        missedCallsPerWeek: 8,
        avgRepairDollars: 340,
        avgReplacementDollars: 9200,
        selectedTier: 'growth',
        highlights: [
          'Retorno em poucos dias recuperando chamados urgentes sem ar frio',
          'Inclui instalação PWA + 25 passaportes NFC prontos para uso',
        ],
      },
    ],
  },
};

const STANDARD_ICONS: Record<StandardBadgeSpec['id'], typeof Award> = {
  acca: Gauge,
  nate: Award,
  epa: ShieldCheck,
  qbo_financing: Calculator,
};

export function StandardsAndMigrationProof() {
  const { lang } = useI18n();
  const copy = STANDARDS_PROOF_COPY[lang] ?? STANDARDS_PROOF_COPY.en;
  const [speaking, setSpeaking] = useState(false);

  const toggleWalkthrough = async () => {
    if (speaking) {
      stopAvaVoice();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    await speakWithAvaVoice(copy.fullWalkthroughScript, lang);
    setSpeaking(false);
  };

  return (
    <section id="standards-proof" className="space-y-6 scroll-mt-24">
      {/* Standards & Accounting/Financing Readiness */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1 font-mono text-xs font-bold text-sky-300">
          <BookOpenCheck className="h-3.5 w-3.5" /> {copy.badge}
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          {copy.title}
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">{copy.subtitle}</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {copy.standards.map((std) => {
            const Icon = STANDARD_ICONS[std.id];
            return (
              <LiquidGlassCard key={std.id} className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-sky-100 px-2.5 py-1 font-mono text-[10px] font-bold text-sky-900">
                    {std.code}
                  </span>
                  <Icon className="h-4 w-4 text-glacial-600" />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-slate-900">{std.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{std.detail}</p>
              </LiquidGlassCard>
            );
          })}
        </div>
      </div>

      {/* 60-Second Executive Walkthrough */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 font-mono text-xs font-bold text-sky-900">
              <Cpu className="h-3.5 w-3.5 text-glacial-600" /> {copy.walkthroughBadge}
            </span>
            <h3 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              {copy.walkthroughTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={toggleWalkthrough}
            className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold text-white shadow-sm transition ${
              speaking ? 'bg-dispatch-500 hover:bg-dispatch-600' : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {speaking ? (
              <>
                <Square className="h-3.5 w-3.5" /> {copy.stopBtn}
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-sky-300" /> {copy.playAllBtn}
              </>
            )}
          </button>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-5">
          {copy.chapters.map((chap) => (
            <div
              key={chap.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-4 text-xs"
            >
              <div>
                <div className="font-mono text-[10px] font-bold text-glacial-600">
                  {chap.timestamp}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-slate-900">{chap.title}</div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{chap.summary}</p>
              </div>
              <Link
                href={chap.href}
                className="mt-3 inline-flex items-center gap-1 font-bold text-glacial-600 hover:underline"
              >
                {chap.cta} <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Deterministic Fleet Migration Profiles */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
          {copy.benchmarksTitle}
        </h3>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">{copy.benchmarksSubtitle}</p>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {copy.migrationProfiles.map((profile) => {
            const roi = calculateOperatorRevenueUplift({
              serviceVans: profile.serviceVans,
              missedCallsPerWeek: profile.missedCallsPerWeek,
              avgRepairDollars: profile.avgRepairDollars,
              avgReplacementDollars: profile.avgReplacementDollars,
              selectedTier: profile.selectedTier,
            });
            return (
              <div
                key={profile.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-5 text-xs"
              >
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase text-dispatch-600">
                    {profile.legacySource}
                  </div>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                    {profile.profileTitle}
                  </h4>
                  <div className="mt-1 font-mono text-[11px] font-semibold text-glacial-600">
                    {profile.targetPlanLabel}
                  </div>

                  <div className="mt-4 rounded-xl bg-slate-900 p-3.5 text-white">
                    <div className="text-[10px] font-semibold uppercase text-sky-300">
                      {copy.annualUpliftLabel}
                    </div>
                    <div className="mt-1 font-mono text-2xl font-bold">
                      {formatCents(roi.totalAnnualUpliftCents, lang)}
                      <span className="text-xs font-normal text-slate-300">
                        {copy.perYearSuffix}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-300">
                      <span>
                        {copy.crmSavedLabel}: {formatCents(roi.monthlyCrmSeatSavingsCents, lang)}
                        {copy.perMonthSuffix}
                      </span>
                      <span>
                        {copy.paybackLabel}: {roi.paybackDaysInteger}{' '}
                        {roi.paybackDaysInteger === 1 ? copy.daySingular : copy.dayPlural}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 text-slate-700">
                    {profile.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-4 rounded-xl border border-slate-200/80 bg-white/75 px-4 py-2.5 text-[11px] text-slate-600">
          {copy.disclosureNote}
        </p>
      </div>
    </section>
  );
}
