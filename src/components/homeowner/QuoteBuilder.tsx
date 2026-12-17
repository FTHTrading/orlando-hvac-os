'use client';

import React, { useEffect, useState } from 'react';
import { Calculator, Check, FileDown, ShieldCheck, Zap } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import type { UiLang } from '@/lib/i18n/dictionaries';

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

interface FinancingPartnerDto {
  id: 'goodleap' | 'synchrony' | 'greensky';
  partnerName: string;
  planLabel: string;
  termMonths: number;
  aprBps: number;
  formattedMonthly: string;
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

const QUOTE_UI_COPY: Record<
  UiLang,
  {
    badgeMath: string;
    downloadPdf: string;
    tonnageLabel: string;
    seerLabel: string;
    symptomLabel: string;
    utilityLabel: string;
    unitAgeLabel: string;
    yrsSuffix: string;
    clubDiscountLabel: string;
    protectionSuffix: string;
    mosSuffix: string;
    moSuffix: string;
    taxNotePrefix: string;
    financingHeader: string;
    financingFooterNote: string;
    roiTitlePrefix: string;
    roiEffectiveNet: string;
    roiAnnualSavings: string;
    roiMonthlyOffset: string;
    roiFiveYear: string;
    roiTenYear: string;
    symptoms: Record<'no_cool' | 'water_leak' | 'unusual_noise' | 'thermostat_blank', string>;
  }
> = {
  en: {
    badgeMath: 'Exact Integer Rebate, Tax & Orlando kWh ROI Math',
    downloadPdf: 'Download Fillable Proposal PDF',
    tonnageLabel: 'System Tonnage',
    seerLabel: 'Current Unit SEER',
    symptomLabel: 'Symptom / Repair Type',
    utilityLabel: 'Central FL Electric Utility',
    unitAgeLabel: 'Unit Age',
    yrsSuffix: 'yrs',
    clubDiscountLabel: 'Comfort Club (-15% Repairs)',
    protectionSuffix: 'Yr Protection',
    mosSuffix: 'mos',
    moSuffix: 'mo',
    taxNotePrefix: 'Upfront zero-surprise pricing includes FL tax',
    financingHeader: '1-Click Consumer Financing Partners (Estimated Plans)',
    financingFooterNote: 'Live dealer pre-qualification activates when Admin Vault credentials are connected.',
    roiTitlePrefix: 'Orlando 3,360-CDD Electricity Savings Projection',
    roiEffectiveNet: 'Effective Monthly Net After Power Offset:',
    roiAnnualSavings: 'Annual Power Savings',
    roiMonthlyOffset: 'Monthly Bill Offset',
    roiFiveYear: '5-Year Utility Savings',
    roiTenYear: '10-Year Utility Savings',
    symptoms: {
      no_cool: 'No Cooling / Capacitor / Trim',
      water_leak: 'Air Handler Water Leak',
      unusual_noise: 'Compressor / Fan Noise',
      thermostat_blank: 'Blank Thermostat / 24V Fault',
    },
  },
  es: {
    badgeMath: 'Cálculo Exacto de Reembolso, Impuestos y Ahorro Eléctrico en Orlando',
    downloadPdf: 'Descargar Propuesta PDF Rellenable',
    tonnageLabel: 'Capacidad (Toneladas)',
    seerLabel: 'SEER Actual del Equipo',
    symptomLabel: 'Síntoma / Tipo de Reparación',
    utilityLabel: 'Eléctrica de Florida Central',
    unitAgeLabel: 'Antigüedad',
    yrsSuffix: 'años',
    clubDiscountLabel: 'Comfort Club (-15% Reparaciones)',
    protectionSuffix: 'Años Garantía',
    mosSuffix: 'meses',
    moSuffix: 'mes',
    taxNotePrefix: 'Precio transparente garantizado incluye impuesto FL',
    financingHeader: 'Socios de Financiamiento en 1 Clic (Planes Estimados)',
    financingFooterNote:
      'La precalificación en vivo se activa al conectar sus credenciales en la Bóveda de Administración.',
    roiTitlePrefix: 'Proyección de Ahorro Eléctrico en Orlando (3,360 CDD)',
    roiEffectiveNet: 'Cuota Mensual Neta tras Ahorro Eléctrico:',
    roiAnnualSavings: 'Ahorro Eléctrico Anual',
    roiMonthlyOffset: 'Reducción Mensual Recibo',
    roiFiveYear: 'Ahorro a 5 Años',
    roiTenYear: 'Ahorro a 10 Años',
    symptoms: {
      no_cool: 'No Enfría / Capacitor / Carga',
      water_leak: 'Fuga de Agua en Manejadora',
      unusual_noise: 'Ruido de Compresor / Ventilador',
      thermostat_blank: 'Termostato Apagado / Falla 24V',
    },
  },
  pt: {
    badgeMath: 'Cálculo Exato de Descontos, Impostos e Economia de Energia em Orlando',
    downloadPdf: 'Baixar Proposta PDF Preenchível',
    tonnageLabel: 'Capacidade (Toneladas)',
    seerLabel: 'SEER Atual do Sistema',
    symptomLabel: 'Sintoma / Tipo de Reparo',
    utilityLabel: 'Concessionária da Flórida Central',
    unitAgeLabel: 'Idade do Equipamento',
    yrsSuffix: 'anos',
    clubDiscountLabel: 'Comfort Club (-15% Reparos)',
    protectionSuffix: 'Anos Garantia',
    mosSuffix: 'meses',
    moSuffix: 'mês',
    taxNotePrefix: 'Preço transparente sem surpresas inclui imposto da FL',
    financingHeader: 'Parceiros de Financiamento em 1 Clique (Planos Estimados)',
    financingFooterNote:
      'A pré-qualificação ao vivo é ativada ao conectar suas credenciais no Cofre Administrativo.',
    roiTitlePrefix: 'Projeção de Economia de Energia em Orlando (3.360 CDD)',
    roiEffectiveNet: 'Parcela Líquida Após Economia de Energia:',
    roiAnnualSavings: 'Economia Anual de Energia',
    roiMonthlyOffset: 'Abatimento Mensal na Conta',
    roiFiveYear: 'Economia em 5 Anos',
    roiTenYear: 'Economia em 10 Anos',
    symptoms: {
      no_cool: 'Não Está Gelando / Capacitor / Carga',
      water_leak: 'Vazamento de Água na Evaporadora',
      unusual_noise: 'Barulho no Compressor / Ventilador',
      thermostat_blank: 'Termostato Apagado / Falha 24V',
    },
  },
};

export function QuoteBuilder() {
  const { lang, t } = useI18n();
  const ui = QUOTE_UI_COPY[lang];
  const [tonnageTenths, setTonnageTenths] = useState(35);
  const [unitAgeYears, setUnitAgeYears] = useState(12);
  const [currentSeer, setCurrentSeer] = useState(12);
  const [symptomCode, setSymptomCode] = useState<
    'no_cool' | 'water_leak' | 'unusual_noise' | 'thermostat_blank'
  >('no_cool');
  const [utilityProvider, setUtilityProvider] = useState<'OUC' | 'Duke' | 'KUA'>('OUC');
  const [comfortClubMember, setComfortClubMember] = useState(false);
  const [quotes, setQuotes] = useState<QuoteDto[]>([]);
  const [financingPartners, setFinancingPartners] = useState<FinancingPartnerDto[]>([]);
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
          if (Array.isArray(data.financingPartners)) {
            setFinancingPartners(data.financingPartners as FinancingPartnerDto[]);
          }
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
            <Calculator className="h-3.5 w-3.5" /> {ui.badgeMath}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.quoteSectionTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t.quoteSectionSubtitle}</p>
        </div>

        <a
          href={`/api/pdfs/proposal-quote?tonnage=${tonnageTenths}&seer=${currentSeer}&utility=${utilityProvider}&symptom=${symptomCode}&club=${comfortClubMember ? '1' : '0'}&lang=${lang}`}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-slate-800"
        >
          <FileDown className="h-4 w-4 text-sky-300" /> {ui.downloadPdf}
        </a>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200/80 bg-white/75 p-4 sm:grid-cols-5">
        <label className="text-xs font-semibold text-slate-700">
          {ui.tonnageLabel}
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
          {ui.seerLabel}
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
          {ui.symptomLabel}
          <select
            value={symptomCode}
            onChange={(e) =>
              setSymptomCode(
                e.target.value as 'no_cool' | 'water_leak' | 'unusual_noise' | 'thermostat_blank'
              )
            }
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
          >
            <option value="no_cool">{ui.symptoms.no_cool}</option>
            <option value="water_leak">{ui.symptoms.water_leak}</option>
            <option value="unusual_noise">{ui.symptoms.unusual_noise}</option>
            <option value="thermostat_blank">{ui.symptoms.thermostat_blank}</option>
          </select>
        </label>

        <label className="text-xs font-semibold text-slate-700">
          {ui.utilityLabel}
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
            {ui.unitAgeLabel}: <span className="font-mono">{unitAgeYears} {ui.yrsSuffix}</span>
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
            {ui.clubDiscountLabel}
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
                    {q.warrantyYears}-{ui.protectionSuffix}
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
                    {t.monthlyLabel}: {q.formattedMonthly}/{ui.moSuffix} ({q.termMonths} {ui.mosSuffix})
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

                {isBest && financingPartners.length > 0 && (
                  <div className="mt-3 rounded-xl border border-sky-200/90 bg-white/90 p-3 text-xs">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wide text-glacial-700">
                      {ui.financingHeader}
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {financingPartners.map((fp) => (
                        <div
                          key={fp.id}
                          className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5"
                        >
                          <div>
                            <span className="font-bold text-slate-900">{fp.partnerName}</span>
                            <span className="ml-1.5 text-[11px] text-slate-500">
                              ({fp.planLabel})
                            </span>
                          </div>
                          <span className="font-mono font-bold text-glacial-700">
                            {fp.formattedMonthly}/{ui.moSuffix}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 text-[10px] text-slate-500">{ui.financingFooterNote}</p>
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
                {ui.taxNotePrefix} ({q.formattedTax})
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
              {ui.roiTitlePrefix} ({energyRoi.currentSeer} SEER → {energyRoi.newSeer2} SEER2 · {utilityProvider})
            </div>
            <span className="font-mono text-xs font-bold text-emerald-700">
              {ui.roiEffectiveNet} {energyRoi.formattedEffectiveNetMonthly}/{ui.moSuffix}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">{ui.roiAnnualSavings}</div>
              <div className="mt-1 text-base font-bold text-emerald-700">
                {energyRoi.formattedAnnualSavings}/yr
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">{ui.roiMonthlyOffset}</div>
              <div className="mt-1 text-base font-bold text-glacial-600">
                -{energyRoi.formattedMonthlyOffset}/{ui.moSuffix}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">{ui.roiFiveYear}</div>
              <div className="mt-1 text-base font-bold text-slate-900">
                {energyRoi.formattedFiveYearSavings}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">{ui.roiTenYear}</div>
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
