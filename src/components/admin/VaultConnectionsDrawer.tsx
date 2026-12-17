'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, KeyRound, PlugZap, ShieldAlert } from 'lucide-react';

interface FieldDef {
  key: string;
  label: string;
  secret: boolean;
  placeholder: string;
}

interface ProviderDef {
  providerKey:
    | 'telnyx'
    | 'payments_financing'
    | 'accounting_quickbooks'
    | 'google_ecosystem'
    | 'social_comms'
    | 'weather_ai';
  title: string;
  description: string;
  fields: FieldDef[];
}

interface ProviderState {
  providerKey: ProviderDef['providerKey'];
  maskedValues: Record<string, string>;
  lastTestedAt: string | null;
  lastTestStatus: 'ok' | 'error' | 'untested';
  lastTestMessage: string | null;
}

export function VaultConnectionsDrawer() {
  const [definitions, setDefinitions] = useState<ProviderDef[]>([]);
  const [providers, setProviders] = useState<ProviderState[]>([]);
  const [activeTab, setActiveTab] = useState<ProviderDef['providerKey']>('telnyx');
  const [draftValues, setDraftValues] = useState<Record<string, string>>({});
  const [warning, setWarning] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);

  const loadVault = async () => {
    const res = await fetch('/api/vault');
    if (!res.ok) return;
    const data = await res.json();
    setDefinitions(data.definitions ?? []);
    setProviders(data.providers ?? []);
    setWarning(data.vaultKeyStatus?.warning ?? null);

    const current = (data.providers as ProviderState[]).find((p) => p.providerKey === activeTab);
    if (current) {
      setDraftValues(current.maskedValues);
    }
  };

  useEffect(() => {
    loadVault().catch(() => undefined);
  }, []);

  const handleTabSwitch = (key: ProviderDef['providerKey']) => {
    setActiveTab(key);
    setStatusMsg(null);
    const current = providers.find((p) => p.providerKey === key);
    setDraftValues(current?.maskedValues ?? {});
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const res = await fetch('/api/vault', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ providerKey: activeTab, values: draftValues }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setProviders(data.providers);
      const updated = (data.providers as ProviderState[]).find((p) => p.providerKey === activeTab);
      if (updated) setDraftValues(updated.maskedValues);
      setStatusMsg('Credentials encrypted and saved in Vault.');
    } else {
      setStatusMsg(data.error || 'Could not save credentials.');
    }
  };

  const handleTest = async () => {
    setTesting(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/vault/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ providerKey: activeTab }),
      });
      const data = await res.json();
      if (res.ok && data.result) {
        setStatusMsg(data.result.message);
        await loadVault();
      }
    } finally {
      setTesting(false);
    }
  };

  const activeDef = definitions.find((d) => d.providerKey === activeTab);
  const activeState = providers.find((p) => p.providerKey === activeTab);

  return (
    <section className="glass-panel rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
            <KeyRound className="h-3.5 w-3.5 text-sky-300" /> Plug-and-Play API Vault (AES-256-GCM)
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
            Connections & Keys Settings Vault
          </h2>
          <p className="text-xs text-slate-600">
            Paste live Telnyx, Stripe, GoodLeap / Synchrony / GreenSky, QuickBooks Online, Google, Meta/SMTP, and Weather/AI credentials without editing code.
          </p>
        </div>

        {activeState && (
          <span
            className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
              activeState.lastTestStatus === 'ok'
                ? 'bg-emerald-100 text-emerald-900'
                : activeState.lastTestStatus === 'error'
                  ? 'bg-red-100 text-red-900'
                  : 'bg-slate-100 text-slate-700'
            }`}
          >
            Status: {activeState.lastTestStatus.toUpperCase()}
          </span>
        )}
      </div>

      {warning && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>{warning}</span>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {definitions.map((def) => (
          <button
            key={def.providerKey}
            type="button"
            onClick={() => handleTabSwitch(def.providerKey)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              activeTab === def.providerKey
                ? 'bg-glacial-500 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {def.title}
          </button>
        ))}
      </div>

      {activeDef && (
        <form onSubmit={handleSave} className="mt-5 space-y-4 rounded-2xl border border-slate-200/80 bg-white/80 p-5">
          <p className="text-xs text-slate-600">{activeDef.description}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {activeDef.fields.map((field) => (
              <label key={field.key} className="block text-xs font-semibold text-slate-700">
                {field.label}
                <input
                  type={field.secret ? 'password' : 'text'}
                  value={draftValues[field.key] ?? ''}
                  onChange={(e) => setDraftValues({ ...draftValues, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-mono text-xs text-slate-900"
                />
              </label>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              Encrypt & Save Credentials
            </button>
            <button
              type="button"
              disabled={testing}
              onClick={handleTest}
              className="inline-flex items-center gap-1.5 rounded-xl border border-glacial-500 bg-sky-50 px-4 py-2.5 text-xs font-bold text-glacial-600 hover:bg-sky-100"
            >
              <PlugZap className="h-3.5 w-3.5" />
              {testing ? 'Testing...' : 'Test Connection'}
            </button>
          </div>

          {(statusMsg || activeState?.lastTestMessage) && (
            <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs font-medium text-slate-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-glacial-500" />
              <span>{statusMsg ?? activeState?.lastTestMessage}</span>
            </div>
          )}
        </form>
      )}
    </section>
  );
}
