'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  CheckCircle2,
  Copy,
  Download,
  Monitor,
  Play,
  QrCode,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { useBrand } from '@/components/BrandProvider';
import { LiquidGlassCard } from '@/components/ui/LiquidGlassCard';
import { getSiteCopy } from '@/lib/i18n/site-copy';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms?: string[];
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

type OsPlatform = 'android' | 'ios' | 'desktop';
type AppRoleTarget = 'homeowner' | 'tech' | 'admin';

const ROLE_PATHS: Record<AppRoleTarget, string> = {
  homeowner: '/?view=homeowner#download-app',
  tech: '/tech',
  admin: '/admin',
};

export function AppDownloadSection({
  variant = 'platform',
}: {
  variant?: 'platform' | 'homeowner';
}) {
  const { lang, t } = useI18n();
  const { brand } = useBrand();
  const copy = getSiteCopy(lang).downloadApp;

  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [installNotice, setInstallNotice] = useState<string | null>(null);
  const [selectedOs, setSelectedOs] = useState<OsPlatform>('android');
  const [selectedRole, setSelectedRole] = useState<AppRoleTarget>(
    variant === 'homeowner' ? 'homeowner' : 'tech'
  );
  const [origin, setOrigin] = useState('https://hvac.unykorn.ai');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [highlightGuide, setHighlightGuide] = useState(false);

  const guideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    setOrigin(window.location.origin);

    const ua = window.navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) {
      setSelectedOs('ios');
    } else if (/android/.test(ua)) {
      setSelectedOs('android');
    } else {
      setSelectedOs('desktop');
    }

    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) {
      setInstalled(true);
    }

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setInstallNotice(copy.installedNotice);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, [copy.installedNotice]);

  const roleTargets = useMemo(
    () =>
      (['homeowner', 'tech', 'admin'] as AppRoleTarget[]).map((id) => ({
        id,
        path: ROLE_PATHS[id],
        label: copy.roles[id].label,
        note: copy.roles[id].note,
      })),
    [copy.roles]
  );

  const activeRole = useMemo(
    () => roleTargets.find((r) => r.id === selectedRole) ?? roleTargets[0],
    [roleTargets, selectedRole]
  );

  const targetUrl = `${origin}${activeRole.path}`;

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(targetUrl, {
      width: 220,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((dataUrl) => {
        if (!cancelled) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [targetUrl]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setInstalled(true);
        setInstallNotice(copy.installingNotice);
        setDeferredPrompt(null);
        return;
      }
      setInstallNotice(copy.dismissedNotice);
    }

    setHighlightGuide(true);
    guideRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setInstallNotice(selectedOs === 'ios' ? copy.iosFocusNotice : copy.defaultFocusNotice);
    window.setTimeout(() => setHighlightGuide(false), 2400);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setInstallNotice(`${copy.directUrlPrefix} ${targetUrl}`);
    }
  };

  return (
    <section
      id="download-app"
      className="glass-panel scroll-mt-24 rounded-3xl p-6 sm:p-10"
      aria-labelledby="download-app-heading"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Native 1-Tap Install + Platform Tabs */}
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1 font-mono text-xs font-bold text-sky-300">
              <Smartphone className="h-3.5 w-3.5" />
              {copy.badgeDevices}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
              <WifiOff className="h-3.5 w-3.5" /> {copy.badgeOffline}
            </span>
          </div>

          <div>
            <h2
              id="download-app-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {t.downloadAppTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {variant === 'platform' ? copy.platformSubtitle : t.downloadAppSubtitle}
            </p>
          </div>

          {/* Primary Native Install CTA + Copy Link */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleInstallClick}
              disabled={installed}
              className="inline-flex items-center gap-2 rounded-2xl bg-glacial-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-glacial-600 disabled:cursor-default disabled:bg-emerald-600"
            >
              {installed ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> {copy.installedBtn}
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" /> {copy.installBtn}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-4 py-3.5 text-xs font-bold text-slate-900 transition hover:bg-white"
            >
              <Copy className="h-4 w-4 text-glacial-600" />
              {copied ? copy.copiedBtn : copy.copyBtn}
            </button>
          </div>

          {installNotice && (
            <div className="rounded-2xl border border-sky-300/80 bg-sky-50/90 px-4 py-3 text-xs font-medium text-sky-950">
              {installNotice}
            </div>
          )}

          {/* Device Quick-Install Guide Tabs */}
          <div
            ref={guideRef}
            className={`rounded-2xl border p-4 transition-all ${
              highlightGuide
                ? 'border-dispatch-500 bg-orange-50/70 ring-2 ring-dispatch-400/50'
                : 'border-slate-200/80 bg-white/75'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={copy.badgeDevices}>
                {(Object.keys(copy.osTabs) as OsPlatform[]).map((osKey) => {
                  const active = selectedOs === osKey;
                  return (
                    <button
                      key={osKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedOs(osKey)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                        active
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {osKey === 'desktop' ? (
                        <Monitor className="h-3.5 w-3.5" />
                      ) : (
                        <Smartphone className="h-3.5 w-3.5" />
                      )}
                      {copy.osTabs[osKey].label}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-[11px] font-semibold text-glacial-600">
                {copy.osTabs[selectedOs].badge}
              </span>
            </div>

            <ol className="mt-3 space-y-2 text-xs text-slate-700">
              {copy.osTabs[selectedOs].steps.map((step, index) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-glacial-500 font-mono text-[11px] font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* White-label Google Play / Multi-Device Capability Footer */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white/75 p-3.5 text-xs">
              <Play className="mt-0.5 h-4 w-4 shrink-0 text-dispatch-500" />
              <div>
                <div className="font-bold text-slate-900">{copy.playStoreTitle}</div>
                <p className="mt-0.5 text-slate-600">{copy.playStoreBody}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white/75 p-3.5 text-xs">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <div className="font-bold text-slate-900">
                  {copy.brandedTitle} {brand.companyName}
                </div>
                <p className="mt-0.5 text-slate-600">{copy.brandedBodyText}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Scannable QR Launcher */}
        <div className="lg:col-span-5">
          <LiquidGlassCard className="p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-900">
                <QrCode className="h-4 w-4 text-glacial-600" />
                {copy.qrTitle}
              </span>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-900">
                {copy.qrBadge}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {roleTargets.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                    selectedRole === role.id
                      ? 'bg-glacial-500 text-white shadow-sm'
                      : 'border border-slate-200 bg-white/85 text-slate-700 hover:bg-white'
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-4 shadow-inner">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`QR: ${activeRole.label}`}
                  width={200}
                  height={200}
                  className="h-48 w-48 rounded-xl"
                />
              ) : (
                <div className="flex h-48 w-48 items-center justify-center rounded-xl bg-slate-100 font-mono text-xs text-slate-500">
                  {copy.qrGenerating}
                </div>
              )}
              <div className="mt-3 w-full truncate rounded-lg bg-slate-100 px-2.5 py-1.5 text-center font-mono text-[11px] text-slate-700">
                {targetUrl}
              </div>
            </div>

            <p className="mt-3 text-center text-xs leading-relaxed text-slate-600">
              {activeRole.note}
            </p>
          </LiquidGlassCard>
        </div>
      </div>
    </section>
  );
}
