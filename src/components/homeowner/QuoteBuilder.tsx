'use client';

import React, { useEffect, useState } from 'react';
import { Calculator, Check, FileDown, ShieldCheck, Zap } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';

interface QuoteDto {
  tier: 'good' | 'better' | 'best';
  title: string;
  subtitle: string;
  formattedBasePrice: string;
  formattedTax: string;
  formattedFederalCredit: string;
  formattedUtilityRebate: string;
  formattedManufacturerRebate: string;
  formattedNetPrice: string;
  formattedMonthly: string;
  termMonths: number;
  warrantyYears: number;
  features: string[];
}

interface EnergyRoiDto {
  currentSeer: number;
  newSeer2: string;
  formattedCurrentAnnualCost: string;
  formattedNewAnnualCost: string;
  formattedAnnualSavings: string;
  formattedFiveYearSavings: string;
  formattedTenYearSavings: string;
  formattedMonthlyOffset: string;
  formattedEffectiveNetMonthly: string;
}

export function QuoteBuilder() {
  const { lang, t } = useI18n();
  const [tonnageTenths, setTonnageTenths] = useState(35);
  const [unitAgeYears, setUnitAgeYears] = useState(12);
  const [currentSeer, setCurrentSeer] = useState(12);
  const [symptomCode, setSymptomCode] = useState<
    'no_cool' | 'water_leak' | 'unusual_noise' | 'thermostat_blank'
  >('no_cool');
  const [utilityProvider, setUtilityProvider] = useState<'OUC' | 'Duke' | 'KUA'>('OUC');
  const [comfortClubMember, setComfortClubMember] = useState(false);
  const [quotes, setQuotes] = useState<QuoteDto[]>([]);
  const [energyRoi, setEnergyRoi] = useState<EnergyRoiDto | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/quotes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tonnageTenths,
        unitAgeYears,
        currentSeer,
        symptomCode,
        utilityProvider,
        comfortClubMember,
        language: lang,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (active && data.ok) {
          setQuotes(data.quotes as QuoteDto[]);
          if (data.energyRoi) setEnergyRoi(data.energyRoi as EnergyRoiDto);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [tonnageTenths, unitAgeYears, currentSeer, symptomCode, utilityProvider, comfortClubMember, lang]);

  return (
    <section id="quotes" className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
            <Calculator className="h-3.5 w-3.5" /> Exact Integer Rebate, Tax & Orlando kWh ROI Math
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.quoteSectionTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t.quoteSectionSubtitle}</p>
        </div>

        <a
          href={`/api/pdfs/proposal-quote?tonnage=${tonnageTenths}&seer=${currentSeer}&utility=${utilityProvider}&symptom=${symptomCode}&club=${comfortClubMember ? '1' : '0'}`}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-slate-800"
        >
          <FileDown className="h-4 w-4 text-sky-300" /> Download Fillable Proposal PDF
        </a>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200/80 bg-white/75 p-4 sm:grid-cols-5">
        <label className="text-xs font-semibold text-slate-700">
          System Tonnage
          <select
            value={tonnageTenths}
            onChange={(e) => setTonnageTenths(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
          >
            <option value={20}>2.0 Ton</option>
            <option value={25}>2.5 Ton</option>
            <option value={30}>3.0 Ton</option>
            <option value={35}>3.5 Ton</option>
            <option value={40}>4.0 Ton</option>
            <option value={50}>5.0 Ton</option>
          </select>
        </label>

        <label className="text-xs font-semibold text-slate-700">
          Current Unit SEER
          <select
            value={currentSeer}
            onChange={(e) => setCurrentSeer(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
          >
            <option value={10}>10 SEER (1998-2005)</option>
            <option value={12}>12 SEER (2006-2014)</option>
            <option value={14}>14 SEER (2015-2022)</option>
          </select>
        </label>

        <label className="text-xs font-semibold text-slate-700">
          Symptom / Repair Type
          <select
            value={symptomCode}
            onChange={(e) =>
              setSymptomCode(
                e.target.value as 'no_cool' | 'water_leak' | 'unusual_noise' | 'thermostat_blank'
              )
            }
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
          >
            <option value="no_cool">No Cooling / Capacitor / Trim</option>
            <option value="water_leak">Air Handler Water Leak</option>
            <option value="unusual_noise">Compressor / Fan Noise</option>
            <option value="thermostat_blank">Blank Thermostat / 24V Fault</option>
          </select>
        </label>

        <label className="text-xs font-semibold text-slate-700">
          Central FL Electric Utility
          <select
            value={utilityProvider}
            onChange={(e) => setUtilityProvider(e.target.value as 'OUC' | 'Duke' | 'KUA')}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
          >
            <option value="OUC">OUC (Orlando / St. Cloud)</option>
            <option value="Duke">Duke Energy Florida</option>
            <option value="KUA">KUA (Kissimmee)</option>
          </select>
        </label>

        <div className="flex flex-col justify-between gap-2">
          <label className="text-xs font-semibold text-slate-700">
            Unit Age: <span className="font-mono">{unitAgeYears} yrs</span>
            <input
              type="range"
              min={1}
              max={22}
              value={unitAgeYears}
              onChange={(e) => setUnitAgeYears(Number(e.target.value))}
              className="mt-2 w-full accent-glacial-500"
            />
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={comfortClubMember}
              onChange={(e) => setComfortClubMember(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            Comfort Club (-15% Repairs)
          </label>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {quotes.map((q) => {
          const isBest = q.tier === 'best';
          const tierLabel = q.tier === 'good' ? t.tierGood : q.tier === 'better' ? t.tierBetter : t.tierBest;
          return (
            <div
              key={q.tier}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                isBest
                  ? 'border-glacial-500 bg-sky-50/70 shadow-md'
                  : 'border-slate-200/90 bg-white/80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-glacial-600">
                    {tierLabel}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                    {q.warrantyYears}-Yr Protection
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900">{q.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{q.subtitle}</p>

                <div className="mt-5 rounded-xl bg-slate-900/5 p-4">
                  <div className="text-[11px] font-semibold uppercase text-slate-500">
                    {t.netPriceLabel}
                  </div>
                  <div className="mt-1 font-mono text-3xl font-bold text-slate-900">
                    {q.formattedNetPrice}
                  </div>
                  <div className="mt-1 font-mono text-xs text-glacial-600">
                    {t.monthlyLabel}: {q.formattedMonthly}/mo ({q.termMonths} mos)
                  </div>
                </div>

                {isBest && (
                  <div className="mt-3 space-y-1 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs text-emerald-900">
                    <div className="flex justify-between">
                      <span>{t.federalCreditLabel}</span>
                      <span className="font-mono font-semibold">-{q.formattedFederalCredit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.utilityRebateLabel} ({utilityProvider})</span>
                      <span className="font-mono font-semibold">-{q.formattedUtilityRebate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.mfgRebateLabel}</span>
                      <span className="font-mono font-semibold">-{q.formattedManufacturerRebate}</span>
                    </div>
                  </div>
                )}

                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  {q.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-glacial-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-200/80 pt-4 text-[11px] font-medium text-slate-500">
                <ShieldCheck className="h-4 w-4 text-glacial-500" />
                Upfront zero-surprise pricing includes FL tax ({q.formattedTax})
              </div>
            </div>
          );
        })}
      </div>

      {energyRoi && (
        <div className="mt-6 rounded-2xl border border-sky-200/90 bg-white/80 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Zap className="h-4 w-4 text-dispatch-500" />
              Orlando 3,360-CDD Electricity Savings Projection ({energyRoi.currentSeer} SEER to {energyRoi.newSeer2} SEER2 on {utilityProvider})
            </div>
            <span className="font-mono text-xs font-bold text-emerald-700">
              Effective Monthly Net After Power Offset: {energyRoi.formattedEffectiveNetMonthly}/mo
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">Annual Power Savings</div>
              <div className="mt-1 text-base font-bold text-emerald-700">
                {energyRoi.formattedAnnualSavings}/yr
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">Monthly Bill Offset</div>
              <div className="mt-1 text-base font-bold text-glacial-600">
                -{energyRoi.formattedMonthlyOffset}/mo
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">5-Year Utility Savings</div>
              <div className="mt-1 text-base font-bold text-slate-900">
                {energyRoi.formattedFiveYearSavings}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">10-Year Utility Savings</div>
              <div className="mt-1 text-base font-bold text-slate-900">
                {energyRoi.formattedTenYearSavings}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
