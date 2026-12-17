'use client';

import React, { useEffect, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  ClipboardCheck,
  FileDown,
  MapPin,
  MessageSquare,
  RefreshCw,
  Volume2,
  WifiOff,
  Wrench,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { speakWithAvaVoice } from '@/lib/voice/client-player';
import {
  enqueueOfflineDiagnostic,
  flushQueuedDiagnostics,
  listQueuedDiagnostics,
} from '@/lib/offline/sync-queue';

interface TechJob {
  id: string;
  trackingCode: string;
  homeownerName: string;
  homeownerPhone: string;
  preferredLanguage: 'en' | 'es' | 'pt';
  propertyAddress: string;
  city: string;
  zipCode: string;
  unitId: string | null;
  symptomCode: string;
  urgencyLevel: string;
  status: 'confirmed' | 'assigned' | 'en_route' | 'on_site' | 'completed';
  scheduledWindow: string;
}

interface FaultResult {
  source: string;
  matchedBrand: string;
  faultCode: string;
  probableCause: string;
  checklistSteps: string[];
  a2lSafetyNote: string | null;
}

export function TechFieldWorkspace() {
  const { lang, t } = useI18n();
  const [jobs, setJobs] = useState<TechJob[]>([]);
  const [offlineCount, setOfflineCount] = useState(0);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  // Diagnostic & EPA 2026 Refrigerant form state
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  const [unitId, setUnitId] = useState('UNIT-CLIMATE-01');
  const [techName, setTechName] = useState('Mateo Alvarez');
  const [epaCertNumber, setEpaCertNumber] = useState('EPA-608-941022');
  const [superheatF, setSuperheatF] = useState('11.8');
  const [subcoolingF, setSubcoolingF] = useState('10.4');
  const [supplyTempF, setSupplyTempF] = useState('54.2');
  const [returnTempF, setReturnTempF] = useState('74.0');
  const [staticPressureIwc, setStaticPressureIwc] = useState('0.48');
  const [capacitorRatedUf, setCapacitorRatedUf] = useState('45');
  const [capacitorMeasuredUf, setCapacitorMeasuredUf] = useState('44');
  const [floatSwitchOk, setFloatSwitchOk] = useState(true);
  const [drainLineCleared, setDrainLineCleared] = useState(true);
  const [summaryNotes, setSummaryNotes] = useState(
    'Verified delta-T, cleared condensate drain, checked dual-run capacitor under load.'
  );
  const [logRefrigerant, setLogRefrigerant] = useState(false);
  const [refrigerantType, setRefrigerantType] = useState<'R-410A' | 'R-454B' | 'R-32' | 'R-22'>('R-454B');
  const [actionType, setActionType] = useState<'recovered' | 'charged' | 'leak_check_only'>('charged');
  const [ouncesAmount, setOuncesAmount] = useState('12');
  const [cylinderSerial, setCylinderSerial] = useState('CYL-R454B-2026-04');
  const [a2lSensorVerified, setA2lSensorVerified] = useState(true);
  const [diagBanner, setDiagBanner] = useState<string | null>(null);

  // Fault assistant state
  const [faultModel, setFaultModel] = useState('25VNA848A003');
  const [faultQuery, setFaultQuery] = useState('A2L leak sensor mitigation board');
  const [faultResult, setFaultResult] = useState<FaultResult | null>(null);

  const loadData = async () => {
    try {
      const res = await fetch('/api/triage');
      if (res.ok) {
        const data = await res.json();
        const list = (data.jobs as TechJob[]) ?? [];
        setJobs(list);
        if (list[0] && !selectedJobId) {
          setSelectedJobId(list[0].id);
          if (list[0].unitId) setUnitId(list[0].unitId);
        }
      }
    } catch {
      // Offline mode tolerated cleanly
    }
    const queued = await listQueuedDiagnostics();
    setOfflineCount(queued.length);
  };

  useEffect(() => {
    loadData().catch(() => undefined);
  }, []);

  const handleStatusChange = async (jobId: string, status: TechJob['status']) => {
    const res = await fetch('/api/triage', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobId,
        status,
        assignedTechName: techName,
        assignedTechLicense: 'FL-CAC1821904',
      }),
    });
    if (res.ok) {
      loadData().catch(() => undefined);
    }
  };

  const handleStagePreArrivalSms = async (job: TechJob) => {
    const body =
      job.preferredLanguage === 'es'
        ? `Central Florida Climate Craft: Su tecnico ${techName} esta en camino a ${job.propertyAddress} (${job.trackingCode}).`
        : job.preferredLanguage === 'pt'
          ? `Central Florida Climate Craft: Seu tecnico ${techName} esta a caminho de ${job.propertyAddress} (${job.trackingCode}).`
          : `Central Florida Climate Craft: Your technician ${techName} is en route to ${job.propertyAddress} (${job.trackingCode}).`;

    const res = await fetch('/api/approvals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'stage',
        channel: 'sms',
        recipient: job.homeownerPhone,
        language: job.preferredLanguage,
        subject: `Pre-Arrival Alert (${job.trackingCode})`,
        body,
        relatedEntityId: job.id,
        agentName: 'field-tech-prearrival',
      }),
    });
    if (res.ok) {
      setSyncMessage(`Pre-arrival SMS staged in Dispatch Approval Queue for ${job.trackingCode}.`);
    }
  };

  const handleSubmitDiagnostic = async (e: React.FormEvent) => {
    e.preventDefault();
    setDiagBanner(null);

    const payload = {
      jobId: selectedJobId || null,
      unitId,
      techName,
      epaCertNumber,
      superheatTenths: Math.round(Number(superheatF) * 10),
      subcoolingTenths: Math.round(Number(subcoolingF) * 10),
      supplyTempTenths: Math.round(Number(supplyTempF) * 10),
      returnTempTenths: Math.round(Number(returnTempF) * 10),
      staticPressureHundredths: Math.round(Number(staticPressureIwc) * 100),
      capacitorRatedUf: Number(capacitorRatedUf),
      capacitorMeasuredUf: Number(capacitorMeasuredUf),
      floatSwitchOk,
      drainLineCleared,
      summaryNotes,
      refrigerant: logRefrigerant
        ? {
            refrigerantType,
            actionType,
            ouncesAmount: Number(ouncesAmount),
            cylinderSerial,
            a2lSensorVerified,
          }
        : null,
    };

    try {
      const res = await fetch('/api/diagnostics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        setDiagBanner(err.error || 'Could not save diagnostic');
        return;
      }
      const data = await res.json();
      setDiagBanner(
        `Saved & Verified (${data.diagnostic.verifiedRecordCode})${
          data.refrigerantLog ? ` + EPA Log ${data.refrigerantLog.verifiedRecordCode}` : ''
        }`
      );
      loadData().catch(() => undefined);
    } catch {
      await enqueueOfflineDiagnostic(payload);
      const queued = await listQueuedDiagnostics();
      setOfflineCount(queued.length);
      setDiagBanner('Offline in closet/attic: diagnostic saved locally and queued for auto-sync.');
    }
  };

  const handleSyncOffline = async () => {
    const res = await flushQueuedDiagnostics();
    setOfflineCount(res.remaining);
    setSyncMessage(`Synced ${res.synced} offline records. Remaining queued: ${res.remaining}.`);
    loadData().catch(() => undefined);
  };

  const handleFaultSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/tech/fault-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modelNumber: faultModel, query: faultQuery }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setFaultResult(data.result as FaultResult);
    }
  };

  const deltaTPreview = (Number(returnTempF || 0) - Number(supplyTempF || 0)).toFixed(1);

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <section className="glass-panel rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
              <Wrench className="h-3.5 w-3.5" /> Zero-Paperwork Mobile Command
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {t.techTitle}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t.techSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {offlineCount > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-2 font-mono text-xs font-bold text-amber-900">
                <WifiOff className="h-4 w-4" /> {offlineCount} Offline Queued
              </span>
            )}
            <button
              type="button"
              onClick={handleSyncOffline}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-900 hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4 text-glacial-500" /> Sync Queue ({offlineCount})
            </button>
            <a
              href={`/api/pdfs/diagnostic-epa?tech=${encodeURIComponent(techName)}&epa=${encodeURIComponent(epaCertNumber)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              <FileDown className="h-4 w-4 text-sky-300" /> Fillable EPA PDF
            </a>
          </div>
        </div>
        {syncMessage && (
          <div className="mt-3 rounded-xl bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-900">
            {syncMessage}
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Daily Dispatch Board */}
        <section className="glass-panel rounded-3xl p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-slate-900">Daily Dispatch Board</h2>
          <div className="mt-4 space-y-3">
            {jobs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 text-xs text-slate-600">
                No active dispatch tickets yet. Submit a Homeowner triage ticket or run dev seed to test routing.
              </div>
            ) : (
              jobs.map((job) => {
                const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${job.propertyAddress}, ${job.city}, FL ${job.zipCode}`
                )}`;
                return (
                  <div
                    key={job.id}
                    className={`rounded-2xl border p-4 transition ${
                      selectedJobId === job.id
                        ? 'border-glacial-500 bg-sky-50/70'
                        : 'border-slate-200/80 bg-white/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-glacial-600">
                        {job.trackingCode} | {job.urgencyLevel.toUpperCase()}
                      </span>
                      <span className="rounded-full bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                        {job.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-slate-900">{job.homeownerName}</div>
                    <div className="text-xs text-slate-600">
                      {job.propertyAddress}, {job.city} {job.zipCode}
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2.5 text-xs font-bold text-white"
                      >
                        <MapPin className="h-3.5 w-3.5" /> GPS Route
                      </a>
                      <button
                        type="button"
                        onClick={() => handleStagePreArrivalSms(job)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-900"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-dispatch-500" /> Pre-Arrival SMS
                      </button>
                    </div>

                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStatusChange(job.id, 'en_route')}
                        className="rounded-lg bg-sky-100 py-2 text-[11px] font-bold text-sky-900"
                      >
                        En Route
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(job.id, 'on_site')}
                        className="rounded-lg bg-amber-100 py-2 text-[11px] font-bold text-amber-900"
                      >
                        On Site
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedJobId(job.id);
                          if (job.unitId) setUnitId(job.unitId);
                        }}
                        className="rounded-lg bg-emerald-100 py-2 text-[11px] font-bold text-emerald-900"
                      >
                        Select Log
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Digital Diagnostic & EPA 2026 Refrigerant Checklist */}
        <section className="glass-panel rounded-3xl p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
              <ClipboardCheck className="h-5 w-5 text-glacial-500" />
              Digital Diagnostic & 2026 EPA Refrigerant Checklist
            </h2>
            <span className="font-mono text-xs font-bold text-glacial-600">Delta-T: {deltaTPreview} F</span>
          </div>

          <form onSubmit={handleSubmitDiagnostic} className="mt-4 space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="text-xs font-semibold text-slate-700">
                Unit ID / Tag
                <input
                  required
                  value={unitId}
                  onChange={(e) => setUnitId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-xs"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                Technician Name
                <input
                  required
                  value={techName}
                  onChange={(e) => setTechName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                EPA 608 Cert #
                <input
                  required
                  value={epaCertNumber}
                  onChange={(e) => setEpaCertNumber(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-xs"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <label className="text-xs font-semibold text-slate-700">
                Superheat (F)
                <input
                  type="number"
                  step="0.1"
                  value={superheatF}
                  onChange={(e) => setSuperheatF(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm font-bold"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                Subcooling (F)
                <input
                  type="number"
                  step="0.1"
                  value={subcoolingF}
                  onChange={(e) => setSubcoolingF(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm font-bold"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                Supply Temp (F)
                <input
                  type="number"
                  step="0.1"
                  value={supplyTempF}
                  onChange={(e) => setSupplyTempF(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm font-bold"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                Return Temp (F)
                <input
                  type="number"
                  step="0.1"
                  value={returnTempF}
                  onChange={(e) => setReturnTempF(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm font-bold"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <label className="text-xs font-semibold text-slate-700">
                Static Pressure (IWC)
                <input
                  type="number"
                  step="0.01"
                  value={staticPressureIwc}
                  onChange={(e) => setStaticPressureIwc(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                Cap Rated (uF)
                <input
                  type="number"
                  value={capacitorRatedUf}
                  onChange={(e) => setCapacitorRatedUf(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                Cap Measured (uF)
                <input
                  type="number"
                  value={capacitorMeasuredUf}
                  onChange={(e) => setCapacitorMeasuredUf(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm"
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setFloatSwitchOk(!floatSwitchOk)}
                className={`rounded-xl border px-3 py-3 text-xs font-bold ${
                  floatSwitchOk ? 'border-emerald-400 bg-emerald-50 text-emerald-900' : 'border-slate-300 bg-white'
                }`}
              >
                Float Switch: {floatSwitchOk ? 'VERIFIED OK' : 'NEEDS REPLACE'}
              </button>
              <button
                type="button"
                onClick={() => setDrainLineCleared(!drainLineCleared)}
                className={`rounded-xl border px-3 py-3 text-xs font-bold ${
                  drainLineCleared ? 'border-emerald-400 bg-emerald-50 text-emerald-900' : 'border-slate-300 bg-white'
                }`}
              >
                Drain Line: {drainLineCleared ? 'FLUSHED CLEAR' : 'PENDING'}
              </button>
              <button
                type="button"
                onClick={() => setLogRefrigerant(!logRefrigerant)}
                className={`rounded-xl border px-3 py-3 text-xs font-bold ${
                  logRefrigerant ? 'border-glacial-500 bg-sky-50 text-sky-900' : 'border-slate-300 bg-white'
                }`}
              >
                EPA 2026 Refrigerant: {logRefrigerant ? 'LOGGING' : 'NONE'}
              </button>
            </div>

            {logRefrigerant && (
              <div className="grid gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 sm:grid-cols-4">
                <select
                  value={refrigerantType}
                  onChange={(e) =>
                    setRefrigerantType(e.target.value as 'R-410A' | 'R-454B' | 'R-32' | 'R-22')
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs font-bold"
                >
                  <option value="R-454B">R-454B (2026 A2L)</option>
                  <option value="R-32">R-32 (A2L)</option>
                  <option value="R-410A">R-410A (Legacy)</option>
                  <option value="R-22">R-22 (Recovery Only)</option>
                </select>
                <select
                  value={actionType}
                  onChange={(e) =>
                    setActionType(e.target.value as 'recovered' | 'charged' | 'leak_check_only')
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold"
                >
                  <option value="charged">Charged</option>
                  <option value="recovered">Recovered</option>
                  <option value="leak_check_only">Leak Check Only</option>
                </select>
                <input
                  type="number"
                  value={ouncesAmount}
                  onChange={(e) => setOuncesAmount(e.target.value)}
                  placeholder="Ounces"
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs"
                />
                <input
                  value={cylinderSerial}
                  onChange={(e) => setCylinderSerial(e.target.value)}
                  placeholder="Cylinder Serial"
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs"
                />
                <label className="col-span-full flex items-center gap-2 text-xs font-semibold text-sky-900">
                  <input
                    type="checkbox"
                    checked={a2lSensorVerified}
                    onChange={(e) => setA2lSensorVerified(e.target.checked)}
                  />
                  2026 A2L Mitigation / Leak Sensor Safety Verified
                </label>
              </div>
            )}

            <textarea
              rows={2}
              value={summaryNotes}
              onChange={(e) => setSummaryNotes(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs"
            />

            <button
              type="submit"
              className="w-full rounded-2xl bg-glacial-500 px-6 py-4 text-sm font-bold text-white shadow-sm hover:bg-glacial-600"
            >
              Complete & Verify Service Record
            </button>

            {diagBanner && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> {diagBanner}
              </div>
            )}
          </form>
        </section>
      </div>

      {/* OEM Manual & Fault Assistant */}
      <section className="glass-panel rounded-3xl p-6">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
          <Bot className="h-5 w-5 text-dispatch-500" /> OEM Manual & 2026 A2L Fault Assistant
        </h2>
        <form onSubmit={handleFaultSearch} className="mt-4 grid gap-3 sm:grid-cols-12">
          <input
            value={faultModel}
            onChange={(e) => setFaultModel(e.target.value)}
            placeholder="Model # (e.g. 25VNA848A003)"
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-3 font-mono text-xs sm:col-span-3"
          />
          <input
            value={faultQuery}
            onChange={(e) => setFaultQuery(e.target.value)}
            placeholder="Error code or symptom (e.g. Code 41, A2L leak sensor, SS2 float)"
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-xs sm:col-span-7"
          />
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white sm:col-span-2"
          >
            Lookup Fix
          </button>
        </form>

        {faultResult && (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white/80 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm font-bold text-slate-900">
                {faultResult.matchedBrand}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    void speakWithAvaVoice(
                      `${faultResult.matchedBrand} ${faultResult.faultCode}. ${faultResult.probableCause}. Steps: ${faultResult.checklistSteps.join('. ')}`,
                      lang
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <Volume2 className="h-3.5 w-3.5 text-sky-300" /> Speak Fix Aloud
                </button>
                <span className="rounded-full bg-sky-100 px-3 py-0.5 font-mono text-xs font-bold text-sky-900">
                  {faultResult.faultCode}
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-700">{faultResult.probableCause}</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-xs text-slate-800">
              {faultResult.checklistSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            {faultResult.a2lSafetyNote && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-900">
                {faultResult.a2lSafetyNote}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
