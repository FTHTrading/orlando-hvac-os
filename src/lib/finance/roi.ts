/**
 * Pure BigInt Central Florida Energy & Cooling ROI Engine
 * Zero floating-point math. Uses 3,360+ Orlando cooling-degree-day full-load runtime hours.
 */

import type { Cents, UtilityProvider } from './money';

export interface EnergyRoiInput {
  tonnageTenths: number; // e.g., 40 = 4.0 Tons
  currentSeer: number; // e.g., 10, 12, 14
  newSeer2Tenths: number; // e.g., 185 = 18.5 SEER2
  utilityProvider: UtilityProvider;
  monthlyFinancingCents: Cents;
}

export interface EnergyRoiResult {
  currentAnnualElectricityCents: Cents;
  newAnnualElectricityCents: Cents;
  annualSavingsCents: Cents;
  fiveYearSavingsCents: Cents;
  tenYearSavingsCents: Cents;
  monthlyEnergyOffsetCents: Cents;
  effectiveNetMonthlyCents: Cents;
}

// Orlando utility rates in thousandths of a cent per kWh ($0.152 = 15.2 cents = 152 tenths of a cent)
const UTILITY_RATE_TENTHS_OF_CENT_PER_KWH: Record<UtilityProvider, bigint> = {
  OUC: 152n, // $0.152 / kWh
  Duke: 164n, // $0.164 / kWh
  KUA: 146n, // $0.146 / kWh
};

// Central Florida average annual full-load cooling hours (approx 2,800 hrs across 3,360+ CDD)
const ORLANDO_ANNUAL_COOLING_HOURS = 2800n;

/**
 * Computes annual electricity cost in integer cents:
 * kWh = (BTU/hr * hours) / (SEER * 1000)
 * where BTU/hr = (tonnageTenths * 12000) / 10 = tonnageTenths * 1200
 * CostCents = (kWh * rateTenthsOfCent + 5) / 10
 */
function computeAnnualCoolingCostCents(
  tonnageTenths: bigint,
  seerTenths: bigint,
  rateTenthsOfCentPerKwh: bigint
): Cents {
  // BTU/hr = tonnageTenths * 1200
  // Annual BTU = tonnageTenths * 1200 * 2800 = tonnageTenths * 3,360,000
  // SEER = seerTenths / 10
  // Annual kWh = (Annual BTU * 10) / (seerTenths * 1000) = (tonnageTenths * 33,600) / seerTenths
  // Annual Cost Cents = (Annual kWh * rateTenthsOfCentPerKwh) / 10
  const numerator = tonnageTenths * 3360n * rateTenthsOfCentPerKwh;
  return (numerator + seerTenths / 2n) / seerTenths;
}

export function calculateReplacementEnergyRoi(input: EnergyRoiInput): EnergyRoiResult {
  const tonnageTenths = BigInt(Math.max(20, Math.min(50, Math.round(input.tonnageTenths))));
  const currentSeerTenths = BigInt(Math.max(8, Math.min(20, Math.round(input.currentSeer))) * 10);
  const newSeer2Tenths = BigInt(Math.max(140, Math.min(260, Math.round(input.newSeer2Tenths))));
  const rate = UTILITY_RATE_TENTHS_OF_CENT_PER_KWH[input.utilityProvider];

  const currentAnnualElectricityCents = computeAnnualCoolingCostCents(tonnageTenths, currentSeerTenths, rate);
  const newAnnualElectricityCents = computeAnnualCoolingCostCents(tonnageTenths, newSeer2Tenths, rate);

  const annualSavingsCents =
    currentAnnualElectricityCents > newAnnualElectricityCents
      ? currentAnnualElectricityCents - newAnnualElectricityCents
      : 0n;

  const fiveYearSavingsCents = annualSavingsCents * 5n;
  const tenYearSavingsCents = annualSavingsCents * 10n;
  const monthlyEnergyOffsetCents = (annualSavingsCents + 6n) / 12n;

  const effectiveNetMonthlyCents =
    input.monthlyFinancingCents > monthlyEnergyOffsetCents
      ? input.monthlyFinancingCents - monthlyEnergyOffsetCents
      : 0n;

  return {
    currentAnnualElectricityCents,
    newAnnualElectricityCents,
    annualSavingsCents,
    fiveYearSavingsCents,
    tenYearSavingsCents,
    monthlyEnergyOffsetCents,
    effectiveNetMonthlyCents,
  };
}
