import { describe, expect, it } from 'vitest';
import {
  calculateOperatorRevenueUplift,
  getOperatorPlanCents,
} from '../src/lib/finance/operator-roi';
import {
  createOperatorSignup,
  listOperatorSignups,
  resetToCleanProduction,
} from '../src/lib/db/repository';

describe('hvac.unykorn.ai Operator ROI & Signup Pipeline', () => {
  it('computes pure bigint revenue recovery & CRM seat savings deterministically', () => {
    const smallFleet = calculateOperatorRevenueUplift({
      serviceVans: 2,
      missedCallsPerWeek: 5,
      avgRepairDollars: 350,
      avgReplacementDollars: 10000,
      selectedTier: 'growth',
    });

    const regionalFleet = calculateOperatorRevenueUplift({
      serviceVans: 10,
      missedCallsPerWeek: 20,
      avgRepairDollars: 350,
      avgReplacementDollars: 10000,
      selectedTier: 'fleet',
    });

    expect(getOperatorPlanCents('growth')).toBe(29_900n);
    expect(getOperatorPlanCents('fleet')).toBe(59_900n);
    expect(getOperatorPlanCents('enterprise')).toBe(129_900n);

    expect(regionalFleet.totalMonthlyUpliftCents).toBeGreaterThan(smallFleet.totalMonthlyUpliftCents);
    expect(regionalFleet.totalAnnualUpliftCents).toBe(regionalFleet.totalMonthlyUpliftCents * 12n);
    // 10 vans * $350 = $3,500 vs $599 flat -> $2,901/mo CRM savings
    expect(regionalFleet.monthlyCrmSeatSavingsCents).toBe(290_100n);
    expect(regionalFleet.paybackDaysInteger).toBeGreaterThanOrEqual(1);
  });

  it('persists operator branch reservations and cleans up cleanly', async () => {
    await resetToCleanProduction();

    const created = await createOperatorSignup({
      companyName: 'Winter Park Cooling Pros',
      ownerName: 'Jordan Ramirez',
      email: 'jordan@wpcooling.example.com',
      phone: '+14075550175',
      metroArea: 'Winter Park / Orlando',
      zipCode: '32789',
      fleetSize: 6,
      planTier: 'fleet',
      monthlyPlanCents: 59_900n,
      currentSoftware: 'ServiceTitan',
      needsTelnyxNumber: true,
      needsNfcPack: true,
      needsPlayStore: true,
      estimatedAnnualLiftCents: 14_500_000n,
    });

    expect(created.signup.reservationCode).toMatch(/^LAUNCH-[A-F0-9]{6}$/);
    expect(created.verifiedRecordCode).toMatch(/^CC-/);

    const list = await listOperatorSignups();
    expect(list.some((item) => item.id === created.signup.id)).toBe(true);

    await resetToCleanProduction();
  });
});
