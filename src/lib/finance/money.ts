/**
 * Integer-Only Financial Math Engine
 * Strict bigint cents arithmetic with explicit half-up rounding and zero floating-point math.
 */

export type Cents = bigint;

export type UtilityProvider = 'OUC' | 'Duke' | 'KUA';

export type QuoteTier = 'good' | 'better' | 'best';

export interface QuoteOption {
  tier: QuoteTier;
  title: string;
  subtitle: string;
  basePriceCents: Cents;
  taxCents: Cents;
  federalCreditCents: Cents;
  utilityRebateCents: Cents;
  manufacturerRebateCents: Cents;
  netPriceCents: Cents;
  monthlyFinancingCents: Cents;
  termMonths: number;
  aprBps: number;
  features: string[];
  warrantyYears: number;
}

export interface QuoteBuilderInput {
  tonnageTenths: number; // e.g. 30 = 3.0 ton, 35 = 3.5 ton, 40 = 4.0 ton, 50 = 5.0 ton
  unitAgeYears: number;
  symptomCode: string;
  utilityProvider: UtilityProvider;
  comfortClubMember: boolean;
}

const SCALE = 1_000_000_000_000n; // 10^12 fixed-point scale for exact integer financing math
const FLORIDA_SALES_TAX_BPS = 650n; // 6.50% (FL 6% + 0.5% Central FL county surtax average)
const IRA_25C_CREDIT_BPS = 3000n; // 30.00%
const IRA_25C_MAX_CREDIT_CENTS = 200_000n; // $2,000.00 cap

/**
 * Formats integer cents to a localized USD currency string using pure bigint math.
 */
export function formatCents(cents: Cents, locale: 'en' | 'es' | 'pt' = 'en'): string {
  const negative = cents < 0n;
  const abs = negative ? -cents : cents;
  const dollars = abs / 100n;
  const rem = abs % 100n;

  const dollarStr = dollars.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const centStr = rem.toString().padStart(2, '0');
  const prefix = negative ? '-$' : '$';
  if (locale === 'pt' || locale === 'es') {
    return `${prefix}${dollarStr}.${centStr}`;
  }
  return `${prefix}${dollarStr}.${centStr}`;
}

/**
 * Applies basis points (10000n = 100%) using explicit half-up integer rounding.
 */
export function applyBpsHalfUp(amountCents: Cents, bps: bigint): Cents {
  if (amountCents <= 0n || bps <= 0n) return 0n;
  return (amountCents * bps + 5000n) / 10000n;
}

/**
 * Computes fixed-rate monthly payment in integer cents using pure bigint fixed-point arithmetic.
 * Formula: P * r * (1 + r)^n / ((1 + r)^n - 1), rounded half-up.
 */
export function calculateMonthlyPaymentCents(
  principalCents: Cents,
  annualAprBps: bigint,
  termMonths: number
): Cents {
  if (principalCents <= 0n || termMonths <= 0) return 0n;
  const n = BigInt(termMonths);
  if (annualAprBps === 0n) {
    return (principalCents + n / 2n) / n;
  }

  // Monthly rate r scaled by SCALE = annualAprBps * SCALE / (10000 * 12)
  const monthlyRateScaled = (annualAprBps * SCALE + 60_000n) / 120_000n;
  const onePlusR = SCALE + monthlyRateScaled;

  // Compute (1 + r)^n in fixed point using integer binary exponentiation
  let powScaled = SCALE;
  let base = onePlusR;
  let exp = n;
  while (exp > 0n) {
    if ((exp & 1n) === 1n) {
      powScaled = (powScaled * base + SCALE / 2n) / SCALE;
    }
    exp >>= 1n;
    if (exp > 0n) {
      base = (base * base + SCALE / 2n) / SCALE;
    }
  }

  const denominator = powScaled - SCALE;
  if (denominator <= 0n) {
    return (principalCents + n / 2n) / n;
  }

  const numerator = principalCents * monthlyRateScaled * powScaled;
  const scaledDenominator = denominator * SCALE;
  return (numerator + scaledDenominator / 2n) / scaledDenominator;
}

function getUtilityRebateCents(provider: UtilityProvider, tonnageTenths: number): Cents {
  const tonnageTierBonus = tonnageTenths >= 40 ? 15_000n : 0n;
  switch (provider) {
    case 'OUC':
      return 125_000n + tonnageTierBonus; // $1,250 - $1,400 OUC high-efficiency heat pump rebate tier
    case 'Duke':
      return 100_000n + tonnageTierBonus; // $1,000 - $1,150 Duke Energy FL rebate tier
    case 'KUA':
      return 90_000n + tonnageTierBonus; // $900 - $1,050 Kissimmee Utility Authority rebate tier
  }
}

function getRepairBaseCents(symptomCode: string): Cents {
  switch (symptomCode) {
    case 'water_leak':
      return 24_900n; // $249.00 drain clearing + float safety switch service
    case 'thermostat_blank':
      return 22_900n; // $229.00 low-voltage board/transformer/float diagnostic & repair
    case 'unusual_noise':
      return 38_500n; // $385.00 condenser fan / capacitor / isolation mount repair
    case 'maintenance':
      return 6_900n; // $69.00 seasonal precision tune-up
    case 'no_cool':
    default:
      return 34_900n; // $349.00 capacitor + contactor + refrigerant trim repair
  }
}

export interface FinancingPartnerPlan {
  id: 'goodleap' | 'synchrony' | 'greensky';
  partnerName: string;
  planLabel: string;
  termMonths: number;
  aprBps: number;
  monthlyPaymentCents: Cents;
}

/**
 * Computes exact integer monthly payment plans for named consumer HVAC financing partners.
 */
export function buildFinancingPartnerPlans(principalCents: Cents): FinancingPartnerPlan[] {
  return [
    {
      id: 'goodleap',
      partnerName: 'GoodLeap',
      planLabel: '10-Yr Low Monthly Fixed',
      termMonths: 120,
      aprBps: 799,
      monthlyPaymentCents: calculateMonthlyPaymentCents(principalCents, 799n, 120),
    },
    {
      id: 'synchrony',
      partnerName: 'Synchrony HOME',
      planLabel: '18-Mo Same-As-Cash Promo',
      termMonths: 18,
      aprBps: 0,
      monthlyPaymentCents: calculateMonthlyPaymentCents(principalCents, 0n, 18),
    },
    {
      id: 'greensky',
      partnerName: 'GreenSky',
      planLabel: '5-Yr Fast-Payoff Fixed',
      termMonths: 60,
      aprBps: 999,
      monthlyPaymentCents: calculateMonthlyPaymentCents(principalCents, 999n, 60),
    },
  ];
}

/**
 * Generates Good / Better / Best integer-only pricing options tailored for Central Florida homes.
 */
export function buildGoodBetterBestQuotes(input: QuoteBuilderInput): QuoteOption[] {
  const clampedTonnage = Math.max(20, Math.min(50, Math.round(input.tonnageTenths)));
  const tonnageStepsFrom2Ton = BigInt(Math.max(0, Math.round((clampedTonnage - 20) / 5)));

  // Tier 1: Good - Basic Targeted Repair
  const goodRawBase = getRepairBaseCents(input.symptomCode);
  const goodDiscount = input.comfortClubMember ? applyBpsHalfUp(goodRawBase, 1500n) : 0n;
  const goodBase = goodRawBase - goodDiscount;
  const goodTax = applyBpsHalfUp(goodBase, FLORIDA_SALES_TAX_BPS);
  const goodNet = goodBase + goodTax;

  // Tier 2: Better - Comprehensive Longevity Repair (Surge Protection + Coil Seal/Clean + Hard Start + 2-Yr Warranty)
  const betterRawBase = goodRawBase + 69_000n + tonnageStepsFrom2Ton * 4_500n;
  const betterDiscount = input.comfortClubMember ? applyBpsHalfUp(betterRawBase, 1500n) : 0n;
  const betterBase = betterRawBase - betterDiscount;
  const betterTax = applyBpsHalfUp(betterBase, FLORIDA_SALES_TAX_BPS);
  const betterNet = betterBase + betterTax;

  // Tier 3: Best - 18+ SEER2 Variable-Speed Heat Pump System (R-454B Ready + Hurricane Pad + Smart Thermostat)
  // Base 2.0 ton = $8,900.00; +$650 per 0.5 ton increment
  const bestBase = 890_000n + tonnageStepsFrom2Ton * 65_000n;
  const bestTax = applyBpsHalfUp(bestBase, FLORIDA_SALES_TAX_BPS);
  const rawFederalCredit = applyBpsHalfUp(bestBase, IRA_25C_CREDIT_BPS);
  const federalCreditCents =
    rawFederalCredit > IRA_25C_MAX_CREDIT_CENTS ? IRA_25C_MAX_CREDIT_CENTS : rawFederalCredit;
  const utilityRebateCents = getUtilityRebateCents(input.utilityProvider, clampedTonnage);
  const manufacturerRebateCents = clampedTonnage >= 35 ? 75_000n : 50_000n; // $750 / $500

  const totalIncentives = federalCreditCents + utilityRebateCents + manufacturerRebateCents;
  const bestGross = bestBase + bestTax;
  const bestNet = bestGross > totalIncentives ? bestGross - totalIncentives : 0n;

  return [
    {
      tier: 'good',
      title: 'Targeted Precision Repair',
      subtitle: 'Restore immediate cooling with OEM-grade replacement part',
      basePriceCents: goodBase,
      taxCents: goodTax,
      federalCreditCents: 0n,
      utilityRebateCents: 0n,
      manufacturerRebateCents: 0n,
      netPriceCents: goodNet,
      monthlyFinancingCents: calculateMonthlyPaymentCents(goodNet, 0n, 6),
      termMonths: 6,
      aprBps: 0,
      warrantyYears: 1,
      features: [
        'Primary fault component replacement (OEM spec)',
        'Condensate drain flush & float switch verification',
        'Digital superheat, subcooling & delta-T verification',
        '1-year parts & labor protection',
      ],
    },
    {
      tier: 'better',
      title: 'Comprehensive Longevity Repair',
      subtitle: 'Built for 3,300+ Orlando cooling-degree-day reliability',
      basePriceCents: betterBase,
      taxCents: betterTax,
      federalCreditCents: 0n,
      utilityRebateCents: 0n,
      manufacturerRebateCents: 0n,
      netPriceCents: betterNet,
      monthlyFinancingCents: calculateMonthlyPaymentCents(betterNet, 799n, 24),
      termMonths: 24,
      aprBps: 799,
      warrantyYears: 3,
      features: [
        'Everything in Targeted Precision Repair',
        'HVAC surge-protector installation for Florida lightning storms',
        'Evaporator & condenser deep coil antimicrobial wash',
        'Compressor hard-start kit & blower amp calibration',
        '3-year parts & labor protection + 6-month tune-up included',
      ],
    },
    {
      tier: 'best',
      title: '18.5 SEER2 Variable-Speed Heat Pump',
      subtitle: 'R-454B compliant system with hurricane tie-down pad & smart thermostat',
      basePriceCents: bestBase,
      taxCents: bestTax,
      federalCreditCents,
      utilityRebateCents,
      manufacturerRebateCents,
      netPriceCents: bestNet,
      monthlyFinancingCents: calculateMonthlyPaymentCents(bestNet, 799n, 120),
      termMonths: 120,
      aprBps: 799,
      warrantyYears: 10,
      features: [
        '2026-compliant R-454B inverter heat pump + variable-speed air handler',
        '30% Federal 25C Tax Credit (up to $2,000) + local utility rebate applied',
        'Miami-Dade / Florida Building Code hurricane pad & tie-down kit',
        'Mastic-sealed plenum transition, UV coil shield & smart thermostat',
        '10-year parts & compressor warranty + Equipment Health Passport',
      ],
    },
  ];
}
