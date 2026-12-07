/**
 * Pure BigInt Operator Revenue Recovery & Software ROI Calculator
 * Zero floating-point math. All monetary inputs/outputs in integer cents.
 */

import type { Cents } from './money';

export type OperatorPlanTier = 'growth' | 'fleet' | 'enterprise';

export interface OperatorPlanSpec {
  tier: OperatorPlanTier;
  name: string;
  tagline: string;
  monthlyCents: Cents;
  includedVansLabel: string;
  badge: string;
  features: string[];
}

export const OPERATOR_PLANS: OperatorPlanSpec[] = [
  {
    tier: 'growth',
    name: 'Growth Branch',
    tagline: 'For 1-3 truck owner-operators replacing spreadsheets & missed voicemails.',
    monthlyCents: 29_900n, // $299.00/mo
    includedVansLabel: 'Up to 3 Service Vans (Flat Rate)',
    badge: 'SOLO & GROWTH',
    features: [
      'Branded EN / ES / PT Homeowner Triage & Live Dispatch Tracker',
      'Good / Better / Best Quotes + 30% Tax Credit & Utility Rebate Engine',
      'Field Tech Tablet with Offline EPA 2026 Refrigerant & Delta-T Logging',
      'Telnyx 24/7 Missed-Call Text-Back & Approval Queue Protection',
      '25 Starter NFC Equipment Health Passport Stickers + QR Sheet',
    ],
  },
  {
    tier: 'fleet',
    name: 'Regional Fleet OS',
    tagline: 'For 4-15 truck Central Florida & metro HVAC fleets scaling replacement close rates.',
    monthlyCents: 59_900n, // $599.00/mo
    includedVansLabel: 'Up to 15 Service Vans (Zero Per-Tech Seat Fees)',
    badge: 'MOST POPULAR',
    features: [
      'Everything in Growth Branch + Multi-Van Dispatch & ZIP Demand Matrix',
      'Live NOAA Heat-Index & Severe Storm Banner + Automated Advisory Staging',
      'Local SEO / GEO / AEO Submarket Pages + AI Assistant Booking APIs',
      'Executive Fillable AcroForm PDF Suite Branded to Your Company',
      '100 NFC Equipment Passports, Van Audit Tags & Yard-Sign Promos',
    ],
  },
  {
    tier: 'enterprise',
    name: 'Multi-Market Enterprise',
    tagline: 'For 16+ truck multi-county operators launching custom Android Play Store apps.',
    monthlyCents: 129_900n, // $1,299.00/mo
    includedVansLabel: 'Unlimited Service Vans & Multi-County Branches',
    badge: 'FULL FLEET SCALE',
    features: [
      'Everything in Regional Fleet OS + Dedicated Custom Domain & White-Label App',
      'Google Play Store (TWA + Capacitor) Packaged Under Your Developer Account',
      'Trilingual Social Visual-Proof & Policy-Safe Google Review Velocity Agents',
      'Encrypted API Vault for Stripe, Financing, Meta Graph, Maps & Diagnostic AI',
      'Priority Onboarding, PostgreSQL Dedicated Instance & 500 NFC Tags',
    ],
  },
];

export interface OperatorRoiInput {
  serviceVans: number;
  missedCallsPerWeek: number;
  avgRepairDollars: number;
  avgReplacementDollars: number;
  selectedTier: OperatorPlanTier;
}

export interface OperatorRoiResult {
  monthlyPlanCents: Cents;
  monthlyMissedCallRecoveryCents: Cents;
  monthlyReplacementLiftCents: Cents;
  monthlyCrmSeatSavingsCents: Cents;
  totalMonthlyUpliftCents: Cents;
  totalAnnualUpliftCents: Cents;
  paybackDaysInteger: number;
}

const LEGACY_PER_VAN_SEAT_CENTS = 35_000n; // $350/van/mo typical legacy HVAC SaaS + add-ons

export function getOperatorPlanCents(tier: OperatorPlanTier): Cents {
  const found = OPERATOR_PLANS.find((p) => p.tier === tier);
  return found ? found.monthlyCents : 59_900n;
}

export function calculateOperatorRevenueUplift(input: OperatorRoiInput): OperatorRoiResult {
  const vans = BigInt(Math.max(1, Math.min(100, Math.round(input.serviceVans))));
  const missedPerWeek = BigInt(Math.max(0, Math.min(200, Math.round(input.missedCallsPerWeek))));
  const avgRepairCents = BigInt(Math.max(100, Math.min(5000, Math.round(input.avgRepairDollars)))) * 100n;
  const avgReplaceCents =
    BigInt(Math.max(3000, Math.min(35000, Math.round(input.avgReplacementDollars)))) * 100n;

  const monthlyPlanCents = getOperatorPlanCents(input.selectedTier);

  // Conservative 35% recovery on missed calls over 4 weeks/month: (missedPerWeek * 4 * 35 * avgRepairCents + 50) / 100
  const monthlyMissedCallRecoveryCents = (missedPerWeek * 4n * 35n * avgRepairCents + 50n) / 100n;

  // Conservative replacement close lift: 1 additional high-efficiency close per 3 vans/month (min 1)
  // Crediting 30% incremental margin contribution so projections stay realistic and defensible
  const extraClosesPerMonth = vans >= 3n ? vans / 3n : 1n;
  const monthlyReplacementLiftCents = (extraClosesPerMonth * avgReplaceCents * 30n + 50n) / 100n;

  // Legacy per-van seat software savings vs flat monthly plan
  const legacyCostCents = vans * LEGACY_PER_VAN_SEAT_CENTS;
  const monthlyCrmSeatSavingsCents =
    legacyCostCents > monthlyPlanCents ? legacyCostCents - monthlyPlanCents : 0n;

  const totalMonthlyUpliftCents =
    monthlyMissedCallRecoveryCents + monthlyReplacementLiftCents + monthlyCrmSeatSavingsCents;
  const totalAnnualUpliftCents = totalMonthlyUpliftCents * 12n;

  let paybackDaysInteger = 30;
  if (totalMonthlyUpliftCents > 0n) {
    const rawDays = (monthlyPlanCents * 30n + totalMonthlyUpliftCents / 2n) / totalMonthlyUpliftCents;
    paybackDaysInteger = Math.max(1, Number(rawDays));
  }

  return {
    monthlyPlanCents,
    monthlyMissedCallRecoveryCents,
    monthlyReplacementLiftCents,
    monthlyCrmSeatSavingsCents,
    totalMonthlyUpliftCents,
    totalAnnualUpliftCents,
    paybackDaysInteger,
  };
}
