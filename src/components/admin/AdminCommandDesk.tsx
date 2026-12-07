'use client';

import React, { useEffect, useState } from 'react';
import {
  Activity,
  Building2,
  CheckCircle2,
  CloudSun,
  Compass,
  FileDown,
  FlaskConical,
  KeyRound,
  Megaphone,
  Nfc,
  PhoneIncoming,
  RotateCcw,
  Send,
  Share2,
  ShieldCheck,
  Truck,
  XCircle,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { VaultConnectionsDrawer } from './VaultConnectionsDrawer';
import { BrandStudioPanel } from './BrandStudioPanel';
import { NfcStickerStudio } from './NfcStickerStudio';
import { AdminGuidedTour } from './AdminGuidedTour';
import { AutomationAgentsPanel } from './AutomationAgentsPanel';

type AdminTab = 'operations' | 'automation' | 'nfc' | 'brand' | 'vault';

const ADMIN_TAB_COPY = {
  en: {
    tourBtn: 'Interactive Guided Tour',
    hideTourBtn: 'Hide Tour',
    tabOps: 'Operations & Approvals',
    tabAuto: 'AI Social & Email',
    tabNfc: 'NFC & Sticker Studio',
    tabBrand: 'Launch & Brand Studio',
    tabVault: 'Connections & Keys Vault',
    playbookBtn: 'Playbook PDF',
  },
  es: {
    tourBtn: 'Tour Guiado Interactivo',
    hideTourBtn: 'Ocultar Tour',
    tabOps: 'Operaciones y Aprobaciones',
    tabAuto: 'Redes y Correo IA',
    tabNfc: 'Estudio NFC y Stickers',
    tabBrand: 'Lanzamiento y Marca',
    tabVault: 'Boveda de Conexiones y Claves',
    playbookBtn: 'Guia PDF',
  },
  pt: {
    tourBtn: 'Tour Guiado Interativo',
    hideTourBtn: 'Ocultar Tour',
    tabOps: 'Operacoes e Aprovacoes',
    tabAuto: 'Social e E-mail IA',
    tabNfc: 'Estudio NFC e Adesivos',
    tabBrand: 'Lancamento e Marca',
    tabVault: 'Cofre de Conexoes e Chaves',
    playbookBtn: 'Playbook PDF',
  },
} as const;

interface OverviewResponse {
  sandboxActive: boolean;
  metrics: {
    activeJobs: number;
    emergencyJobs: number;
    completedJobs: number;
    registeredVans: number;
    diagnosticsLogged: number;
    refrigerantLogsCount: number;
    pendingApprovals: number;
    comfortClubMembers: number;
    operatorSignupsCount: number;
    verifiedServiceRecords: number;
  };
  operatorSignups: Array<{
    id: string;
    reservationCode: string;
    companyName: string;
    ownerName: string;
    email: string;
    metroArea: string;
    zipCode: string;
    fleetSize: number;
    planTier: string;
    formattedMonthlyPlan: string;
    formattedEstimatedAnnualLift: string;
    status: string;
    createdAt: string;
  }>;
  jobs: Array<{
    id: string;
    trackingCode: string;
    homeownerName: string;
    city: string;
    zipCode: string;
    urgencyLevel: string;
    status: string;
    assignedTechName: string | null;
    scheduledWindow: string;
  }>;
  approvals: Array<{
    id: string;
    channel: string;
    recipient: string;
    language: string;
    subject: string;
    body: string;
    agentName: string;
    status: 'pending' | 'approved' | 'dispatched' | 'rejected';
    decisionNote: string | null;
    createdAt: string;
  }>;
  boomEraZipDemand: Array<{
    slug: string;
    name: string;
    county: string;
    zipCodes: string[];
    utilityProvider: string;
    coolingDegreeDays: number;
    boomEraNote: string;
    recordedJobs: number;
  }>;
  storageDiagnostics: {
    storageMode: string;
    provenanceIntegrity: { valid: boolean; count: number };
  };
}

export function AdminCommandDesk() {
  const { lang, t } = useI18n();
  const tabCopy = ADMIN_TAB_COPY[lang] ?? ADMIN_TAB_COPY.en;
  const [activeTab, setActiveTab] = useState<AdminTab>('operations');
  const [showTour, setShowTour] = useState<boolean>(true);
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [bannerForm, setBannerForm] = useState({
    headlineEn: '',
    headlineEs: '',
    headlinePt: '',
    ctaEn: '',
    ctaEs: '',
    ctaPt: '',
    isActive: true,
  });
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const loadAll = async () => {
    const [ovRes, banRes] = await Promise.all([
      fetch('/api/admin/overview').then((r) => r.json()),
      fetch('/api/banner').then((r) => r.json()),
    ]);
    if (ovRes.ok) setOverview(ovRes as OverviewResponse);
    if (banRes.ok && banRes.banner) {
      setBannerForm({
        headlineEn: banRes.banner.headlineEn,
        headlineEs: banRes.banner.headlineEs,
        headlinePt: banRes.banner.headlinePt,
        ctaEn: banRes.banner.ctaEn,
        ctaEs: banRes.banner.ctaEs,
        ctaPt: banRes.banner.ctaPt,
        isActive: banRes.banner.isActive,
      });
    }
  };

  useEffect(() => {
    loadAll().catch(() => undefined);
  }, []);

  const handleApproval = async (id: string, action: 'approve' | 'reject') => {
    const payload = action === 'approve' ? { command: `APPROVE ${id}` } : { action: 'reject', id };
    const res = await fetch('/api/approvals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setActionMsg(`Outbound item ${id} marked ${action === 'approve' ? 'APPROVED' : 'REJECTED'}.`);
      loadAll().catch(() => undefined);
    }
  };

  const handleSaveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/banner', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bannerForm),
    });
    if (res.ok) {
      setActionMsg('Top Trilingual Promo Banner updated.');
    }
  };

  const runAgent = async (endpoint: string, body: Record<string, unknown>, label: string) => {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (res.ok) {
      setActionMsg(`${label} executed. Outbound items staged in Approval Queue.`);
      loadAll().catch(() => undefined);
    } else {
      setActionMsg(data.error || `${label} failed.`);
    }
  };

  const handleSandboxAction = async (action: 'load_walkthrough' | 'reset_clean') => {
    const res = await fetch('/api/admin/sandbox', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setActionMsg(
        action === 'load_walkthrough'
          ? `Sandbox Walkthrough loaded (${data.unitsCreated} unit, ${data.tagsCreated} NFC tags, ${data.jobsCreated} job).`
          : 'Operational store reset to clean production state (Vault & Brand settings preserved).'
      );
      loadAll().catch(() => undefined);
    }
  };

  const simulateTelnyxWebhook = async (scenario: 'missed_call' | 'es_leak' | 'pt_emergency') => {
    const payload =
      scenario === 'missed_call'
        ? {
            data: {
              event_type: 'call.hangup',
              payload: {
                call_control_id: `cc-test-${Date.now()}`,
                from: '+14075550133',
                to: '+14075550199',
                hangup_cause: 'no_answer',
              },
            },
          }
        : scenario === 'es_leak'
          ? {
              data: {
                event_type: 'message.received',
                payload: {
                  from: { phone_number: '+14075550166' },
                  to: [{ phone_number: '+14075550199' }],
                  text: 'Hola, mi aire no enfria y hay agua goteando en el closet',
                },
              },
            }
          : {
              data: {
                event_type: 'message.received',
                payload: {
                  from: { phone_number: '+14075550177' },
                  to: [{ phone_number: '+14075550199' }],
                  text: 'Ola, meu ar condicionado nao esta gelando, casa a 88 F com bebe',
                },
              },
            };

    const res = await fetch('/api/webhooks/telnyx', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setActionMsg(
        `Telnyx Event (${data.eventType}) processed.${
          data.createdJobTrackingCode ? ` Job ${data.createdJobTrackingCode} created.` : ''
        }${data.stagedApprovalId ? ` Reply ${data.stagedApprovalId} staged for approval.` : ''}`
      );
      loadAll().catch(() => undefined);
    }
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      {overview?.sandboxActive && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-xs font-bold text-amber-900">
          <span className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-dispatch-600" />
            SANDBOX WALKTHROUGH ACTIVE — Sample Central Florida walkthrough records are loaded for demo testing.
          </span>
          <button
            type="button"
            onClick={() => handleSandboxAction('reset_clean')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-900 px-3 py-1.5 text-xs font-bold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset to Clean Production
          </button>
        </div>
      )}

      <section className="glass-panel rounded-3xl p-6 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
              <Activity className="h-3.5 w-3.5" /> Owner Command Center
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {t.adminTitle}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t.adminSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {overview && (
              <>
                <span className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700">
                  Store: {overview.storageDiagnostics.storageMode}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 px-3 py-2 font-bold text-emerald-900">
                  <ShieldCheck className="h-4 w-4" />
                  Records Verified ({overview.storageDiagnostics.provenanceIntegrity.count})
                </span>
              </>
            )}
            <button
              type="button"
              onClick={() => handleSandboxAction('load_walkthrough')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 font-sans text-xs font-bold text-amber-900 hover:bg-amber-100"
            >
              <FlaskConical className="h-3.5 w-3.5" /> Load Walkthrough Sandbox
            </button>
            <button
              type="button"
              onClick={() => handleSandboxAction('reset_clean')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 font-sans text-xs font-bold text-slate-800 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Clean Reset
            </button>
            <button
              type="button"
              onClick={() => setShowTour((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-glacial-500 px-3 py-2 font-sans text-xs font-bold text-white shadow-sm hover:bg-glacial-600"
            >
              <Compass className="h-3.5 w-3.5" />
              {showTour ? tabCopy.hideTourBtn : tabCopy.tourBtn}
            </button>
            <a
              href={`/api/pdfs/operator-playbook?lang=${lang}&autofill=1`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 font-sans text-xs font-bold text-white hover:bg-slate-800"
            >
              <FileDown className="h-3.5 w-3.5 text-sky-300" /> {tabCopy.playbookBtn}
            </a>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4">
          <button
            type="button"
            onClick={() => setActiveTab('operations')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'operations'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Activity className="h-3.5 w-3.5" /> {tabCopy.tabOps}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('automation')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'automation'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Share2 className="h-3.5 w-3.5" /> {tabCopy.tabAuto}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('nfc')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'nfc'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Nfc className="h-3.5 w-3.5" /> {tabCopy.tabNfc}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('brand')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'brand'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Building2 className="h-3.5 w-3.5" /> {tabCopy.tabBrand}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('vault')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'vault'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <KeyRound className="h-3.5 w-3.5" /> {tabCopy.tabVault}
          </button>
        </div>

        {actionMsg && (
          <div className="mt-4 rounded-xl bg-sky-50 px-4 py-2.5 text-xs font-semibold text-sky-900">
            {actionMsg}
          </div>
        )}
      </section>

      {showTour && (
        <AdminGuidedTour
          onSelectTab={(tab) => setActiveTab(tab)}
          onClose={() => setShowTour(false)}
        />
      )}

      {activeTab === 'automation' && (
        <AutomationAgentsPanel
          onSwitchToVault={() => setActiveTab('vault')}
          onStaged={(msg) => {
            setActionMsg(msg);
            loadAll().catch(() => undefined);
          }}
        />
      )}
      {activeTab === 'nfc' && <NfcStickerStudio />}
      {activeTab === 'brand' && <BrandStudioPanel />}
      {activeTab === 'vault' && <VaultConnectionsDrawer />}

      {activeTab === 'operations' && (
        <>
          {overview && (
            <>
              <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              <div className="glass-panel rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase text-slate-500">Active Jobs</div>
                <div className="mt-1 font-mono text-2xl font-bold text-slate-900">
                  {overview.metrics.activeJobs}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase text-dispatch-600">Emergencies</div>
                <div className="mt-1 font-mono text-2xl font-bold text-dispatch-600">
                  {overview.metrics.emergencyJobs}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase text-slate-500">Diagnostics</div>
                <div className="mt-1 font-mono text-2xl font-bold text-slate-900">
                  {overview.metrics.diagnosticsLogged}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase text-slate-500">EPA Logs</div>
                <div className="mt-1 font-mono text-2xl font-bold text-slate-900">
                  {overview.metrics.refrigerantLogsCount}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase text-glacial-600">Pending Hold</div>
                <div className="mt-1 font-mono text-2xl font-bold text-glacial-600">
                  {overview.metrics.pendingApprovals}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase text-slate-500">Comfort Club</div>
                <div className="mt-1 font-mono text-2xl font-bold text-slate-900">
                  {overview.metrics.comfortClubMembers}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase text-emerald-700">Operator Signups</div>
                <div className="mt-1 font-mono text-2xl font-bold text-emerald-700">
                  {overview.metrics.operatorSignupsCount}
                </div>
              </div>
            </section>

            {/* hvac.unykorn.ai Contractor Signups */}
            <section className="glass-panel rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Contractor Territory Reservations (hvac.unykorn.ai)
                  </h2>
                  <p className="text-xs text-slate-600">
                    Real HVAC branch reservations submitted via /platform. Onboarding outreach holds in the Approval Queue below.
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {overview.operatorSignups.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-4 text-xs text-slate-600">
                    No contractor reservations submitted yet.
                  </div>
                ) : (
                  overview.operatorSignups.map((s) => (
                    <div
                      key={s.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-3.5 text-xs"
                    >
                      <div>
                        <span className="font-mono font-bold text-glacial-600">{s.reservationCode}</span>{' '}
                        <strong className="text-slate-900">{s.companyName}</strong> ({s.ownerName} - {s.email})
                        <div className="mt-0.5 text-slate-600">
                          {s.metroArea} {s.zipCode} | {s.fleetSize} vans | Tier: {s.planTier.toUpperCase()} ({s.formattedMonthlyPlan}/mo)
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono font-bold text-emerald-900">
                        Projected Lift: {s.formattedEstimatedAnnualLift}/yr
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>
            </>
          )}

          {/* Autonomous Agents & Telnyx Live Tester */}
          <section className="glass-panel rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Autonomous Agent Runners & Live Telnyx Dispatch Tester
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => runAgent('/api/agents/weather-check', {}, 'Orlando Weather Alert Agent')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white"
              >
                <CloudSun className="h-3.5 w-3.5 text-sky-300" /> Run Live Weather Alert Scan
              </button>
              <button
                type="button"
                onClick={() =>
                  runAgent(
                    '/api/agents/social-proof',
                    {
                      neighborhood: 'Laureate Park',
                      city: 'Lake Nona',
                      serviceSummary: '18.5 SEER2 R-454B Inverter Heat Pump Retrofit',
                      seer2Rating: '18.5 SEER2',
                      estimatedSavingsPct: 31,
                    },
                    'Trilingual Social Proof Agent'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-900"
              >
                <Megaphone className="h-3.5 w-3.5 text-dispatch-500" /> Stage Trilingual Social Proof
              </button>
              <button
                type="button"
                onClick={() =>
                  runAgent(
                    '/api/agents/review-maintenance',
                    { mode: 'tuneup_reminders' },
                    'Predictive 6-Month Tune-Up Agent'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-900"
              >
                <Send className="h-3.5 w-3.5 text-glacial-500" /> Stage 6-Month Tune-Up Reminders
              </button>
              <button
                type="button"
                onClick={() => simulateTelnyxWebhook('missed_call')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-900"
              >
                <PhoneIncoming className="h-3.5 w-3.5" /> Test Telnyx Missed-Call Text-Back
              </button>
              <button
                type="button"
                onClick={() => simulateTelnyxWebhook('es_leak')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-900"
              >
                <PhoneIncoming className="h-3.5 w-3.5" /> Test ES Water-Leak SMS
              </button>
              <button
                type="button"
                onClick={() => simulateTelnyxWebhook('pt_emergency')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-900"
              >
                <PhoneIncoming className="h-3.5 w-3.5" /> Test PT 88F Emergency SMS
              </button>
            </div>
          </section>

          {/* Outbound Approval Queue (KEVAN HOLD RULE) */}
          <section className="glass-panel rounded-3xl p-6">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Outbound Approval Queue (Hold Before Send)
            </h2>
            <p className="text-xs text-slate-600">
              Every outbound SMS, social post, and review request waits here until explicitly approved.
            </p>

            <div className="mt-4 space-y-3">
              {!overview || overview.approvals.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 text-xs text-slate-600">
                  Approval queue is currently empty. Trigger triage, Telnyx tests, weather alerts, or social proof generation above to stage items.
                </div>
              ) : (
                overview.approvals.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-4"
                  >
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span className="font-bold text-slate-900">{item.id}</span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 uppercase text-slate-700">
                          {item.channel}
                        </span>
                        <span className="rounded bg-sky-100 px-2 py-0.5 uppercase text-sky-900">
                          {item.language}
                        </span>
                        <span className="text-slate-500">To: {item.recipient}</span>
                        <span
                          className={`rounded px-2 py-0.5 font-bold uppercase ${
                            item.status === 'pending'
                              ? 'bg-amber-100 text-amber-900'
                              : item.status === 'rejected'
                                ? 'bg-red-100 text-red-900'
                                : 'bg-emerald-100 text-emerald-900'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div className="mt-1.5 text-sm font-bold text-slate-900">{item.subject}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{item.body}</p>
                    </div>

                    {item.status === 'pending' && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleApproval(item.id, 'approve')}
                          className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> APPROVE {item.id}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApproval(item.id, 'reject')}
                          className="inline-flex items-center gap-1 rounded-xl border border-red-300 bg-white px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Boom-Era ZIP Demand Heatmap & Promo Banner Editor */}
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="glass-panel rounded-3xl p-6 lg:col-span-7">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
                <Truck className="h-5 w-5 text-glacial-500" />
                1995-2007 Boom-Era Central FL ZIP Replacement Demand
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {overview?.boomEraZipDemand.map((z) => (
                  <div key={z.slug} className="rounded-2xl border border-slate-200/80 bg-white/80 p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-slate-900">
                        {z.name} ({z.county})
                      </span>
                      <span className="rounded-full bg-sky-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-900">
                        {z.recordedJobs} jobs
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-500">
                      ZIPs: {z.zipCodes.join(', ')} | {z.utilityProvider} | {z.coolingDegreeDays} CDD
                    </div>
                    <p className="mt-2 text-xs text-slate-600">{z.boomEraNote}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass-panel rounded-3xl p-6 lg:col-span-5">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Editable Top Seasonal Promo Banner (EN / ES / PT)
              </h2>
              <form onSubmit={handleSaveBanner} className="mt-4 space-y-3">
                <label className="block text-xs font-semibold text-slate-700">
                  English Headline
                  <input
                    value={bannerForm.headlineEn}
                    onChange={(e) => setBannerForm({ ...bannerForm, headlineEn: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Spanish Headline
                  <input
                    value={bannerForm.headlineEs}
                    onChange={(e) => setBannerForm({ ...bannerForm, headlineEs: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-700">
                  Portuguese Headline
                  <input
                    value={bannerForm.headlinePt}
                    onChange={(e) => setBannerForm({ ...bannerForm, headlinePt: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    value={bannerForm.ctaEn}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaEn: e.target.value })}
                    placeholder="CTA EN"
                    className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs"
                  />
                  <input
                    value={bannerForm.ctaEs}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaEs: e.target.value })}
                    placeholder="CTA ES"
                    className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs"
                  />
                  <input
                    value={bannerForm.ctaPt}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaPt: e.target.value })}
                    placeholder="CTA PT"
                    className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-glacial-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-glacial-600"
                >
                  Update Live Header Banner
                </button>
              </form>
            </section>
          </div>
        </>
      )}
    </main>
  );
}
