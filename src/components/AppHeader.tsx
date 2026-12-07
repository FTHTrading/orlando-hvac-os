'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fan, FileDown, Moon, Nfc, Rocket, Shield, Smartphone, Sun, Wrench } from 'lucide-react';
import { useI18n } from './I18nProvider';
import { useTheme } from './ThemeProvider';
import { useBrand } from './BrandProvider';
import type { UiLang } from '@/lib/i18n/dictionaries';

export function AppHeader() {
  const pathname = usePathname();
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { brand } = useBrand();

  const navItems = [
    { href: '/', label: t.navHomeowner, icon: Fan },
    { href: '/tech', label: t.navTech, icon: Wrench },
    { href: '/admin', label: t.navAdmin, icon: Shield },
    { href: '/downloads', label: t.navPdfs, icon: FileDown },
    { href: '/tap/unit/UNIT-CLIMATE-01', label: t.navNfcDemo, icon: Nfc },
    { href: '/platform', label: t.navContractors, icon: Rocket },
  ];

  const langs: UiLang[] = ['en', 'es', 'pt'];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-glacial-500 text-white shadow-sm">
            <Fan className="h-5 w-5" />
          </span>
          <div>
            <div className="font-display text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              {brand.companyName || t.brandName}
            </div>
            <div className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {brand.tagline === '20+ Years of Greater Orlando Climate Mastery'
                ? t.brandTagline
                : brand.tagline || t.brandTagline}
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-1 rounded-xl border border-slate-200/80 bg-slate-100/70 p-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href.split('/').slice(0, 2).join('/'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={pathname === '/' || pathname === '/platform' ? '#download-app' : '/platform#download-app'}
            className="inline-flex items-center gap-1.5 rounded-xl bg-glacial-500 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-glacial-600"
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>{t.navDownloadApp}</span>
          </Link>

          <div className="flex items-center rounded-xl border border-slate-200/80 bg-white/80 p-0.5">
            {langs.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-lg px-2 py-1 font-mono text-xs font-bold uppercase transition ${
                  lang === code
                    ? 'bg-glacial-500 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-700 transition hover:bg-slate-100"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
