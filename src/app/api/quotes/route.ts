import { NextResponse } from 'next/server';
import { z } from 'zod';
import { buildFinancingPartnerPlans, buildGoodBetterBestQuotes, formatCents } from '@/lib/finance/money';
import { calculateReplacementEnergyRoi } from '@/lib/finance/roi';

const QuoteSchema = z.object({
  tonnageTenths: z.number().int().min(20).max(50).default(35),
  unitAgeYears: z.number().int().min(0).max(40).default(12),
  currentSeer: z.number().int().min(8).max(18).default(12),
  symptomCode: z
    .enum(['no_cool', 'water_leak', 'unusual_noise', 'thermostat_blank', 'maintenance'])
    .default('no_cool'),
  utilityProvider: z.enum(['OUC', 'Duke', 'KUA']).default('OUC'),
  comfortClubMember: z.boolean().default(false),
  language: z.enum(['en', 'es', 'pt']).default('en'),
});

export async function POST(request: Request) {
  try {
    const parsed = QuoteSchema.parse(await request.json());
    const rawQuotes = buildGoodBetterBestQuotes(parsed);
    const bestQuote = rawQuotes[2];

    const roi = calculateReplacementEnergyRoi({
      tonnageTenths: parsed.tonnageTenths,
      currentSeer: parsed.currentSeer,
      newSeer2Tenths: 185,
      utilityProvider: parsed.utilityProvider,
      monthlyFinancingCents: bestQuote.monthlyFinancingCents,
    });

    const quotes = rawQuotes.map((q) => ({
      ...q,
      basePriceCents: q.basePriceCents.toString(),
      taxCents: q.taxCents.toString(),
      federalCreditCents: q.federalCreditCents.toString(),
      utilityRebateCents: q.utilityRebateCents.toString(),
      manufacturerRebateCents: q.manufacturerRebateCents.toString(),
      netPriceCents: q.netPriceCents.toString(),
      monthlyFinancingCents: q.monthlyFinancingCents.toString(),
      formattedBasePrice: formatCents(q.basePriceCents, parsed.language),
      formattedTax: formatCents(q.taxCents, parsed.language),
      formattedFederalCredit: formatCents(q.federalCreditCents, parsed.language),
      formattedUtilityRebate: formatCents(q.utilityRebateCents, parsed.language),
      formattedManufacturerRebate: formatCents(q.manufacturerRebateCents, parsed.language),
      formattedNetPrice: formatCents(q.netPriceCents, parsed.language),
      formattedMonthly: formatCents(q.monthlyFinancingCents, parsed.language),
    }));

    const financingPartners = buildFinancingPartnerPlans(bestQuote.netPriceCents).map((p) => ({
      ...p,
      monthlyPaymentCents: p.monthlyPaymentCents.toString(),
      formattedMonthly: formatCents(p.monthlyPaymentCents, parsed.language),
    }));

    return NextResponse.json({
      ok: true,
      quotes,
      financingPartners,
      energyRoi: {
        currentSeer: parsed.currentSeer,
        newSeer2: '18.5',
        formattedCurrentAnnualCost: formatCents(roi.currentAnnualElectricityCents, parsed.language),
        formattedNewAnnualCost: formatCents(roi.newAnnualElectricityCents, parsed.language),
        formattedAnnualSavings: formatCents(roi.annualSavingsCents, parsed.language),
        formattedFiveYearSavings: formatCents(roi.fiveYearSavingsCents, parsed.language),
        formattedTenYearSavings: formatCents(roi.tenYearSavingsCents, parsed.language),
        formattedMonthlyOffset: formatCents(roi.monthlyEnergyOffsetCents, parsed.language),
        formattedEffectiveNetMonthly: formatCents(roi.effectiveNetMonthlyCents, parsed.language),
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid quote parameters' },
      { status: 400 }
    );
  }
}
