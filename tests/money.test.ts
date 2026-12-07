import { describe, expect, it } from 'vitest';
import {
  applyBpsHalfUp,
  buildGoodBetterBestQuotes,
  calculateMonthlyPaymentCents,
  formatCents,
} from '../src/lib/finance/money';

describe('Integer-only financial math engine', () => {
  it('formats integer cents cleanly without floating point', () => {
    expect(formatCents(0n)).toBe('$0.00');
    expect(formatCents(6900n)).toBe('$69.00');
    expect(formatCents(125050n)).toBe('$1,250.50');
    expect(formatCents(-4900n)).toBe('-$49.00');
  });

  it('applies basis points with exact half-up integer rounding', () => {
    // 6.5% of 10001 cents = 650.065 -> 650 cents
    expect(applyBpsHalfUp(10_001n, 650n)).toBe(650n);
    // 50% of 3 cents = 1.5 -> rounds half-up to 2 cents
    expect(applyBpsHalfUp(3n, 5000n)).toBe(2n);
  });

  it('computes 0% APR and interest-bearing monthly financing payments in pure bigint', () => {
    expect(calculateMonthlyPaymentCents(120_000n, 0n, 12)).toBe(10_000n);
    const monthly = calculateMonthlyPaymentCents(1_000_000n, 799n, 120);
    // $10,000 at 7.99% APR over 120 months is ~$121.27/mo
    expect(monthly).toBeGreaterThan(12_000n);
    expect(monthly).toBeLessThan(12_300n);
  });

  it('builds Good / Better / Best quotes with 30% IRA 25C cap ($2,000) and utility rebates', () => {
    const quotes = buildGoodBetterBestQuotes({
      tonnageTenths: 40,
      unitAgeYears: 14,
      symptomCode: 'no_cool',
      utilityProvider: 'OUC',
      comfortClubMember: true,
    });

    expect(quotes).toHaveLength(3);
    const [good, better, best] = quotes;

    expect(good.tier).toBe('good');
    expect(better.tier).toBe('better');
    expect(best.tier).toBe('best');

    // 4.0T replacement base is > $6,667 so 30% Federal Credit must cap at $2,000.00 (200_000n)
    expect(best.federalCreditCents).toBe(200_000n);
    // OUC 4.0T rebate is $1,400.00 (140_000n)
    expect(best.utilityRebateCents).toBe(140_000n);
    // Net price equals base + tax - incentives
    const expectedBestNet =
      best.basePriceCents +
      best.taxCents -
      best.federalCreditCents -
      best.utilityRebateCents -
      best.manufacturerRebateCents;
    expect(best.netPriceCents).toBe(expectedBestNet);
  });
});
