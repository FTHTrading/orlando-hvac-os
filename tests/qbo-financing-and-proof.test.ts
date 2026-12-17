import { describe, expect, it } from 'vitest';
import { STANDARDS_PROOF_COPY } from '@/components/platform/StandardsAndMigrationProof';
import { buildFinancingPartnerPlans } from '@/lib/finance/money';
import { VAULT_PROVIDER_DEFINITIONS, testProviderConnection } from '@/lib/vault/providers';

const FORBIDDEN_JARGON = [
  'web3',
  'blockchain',
  'crypto',
  'cryptocurrency',
  'nft',
  'token',
  'merkle',
  'wallet',
  'eip-712',
  'eip712',
  'x402',
];

describe('QuickBooks Two-Way Sync, Named Financing & Standards Proof', () => {
  it('registers accounting_quickbooks and named lenders in the Admin Vault and fails honestly when unconfigured', async () => {
    const keys = VAULT_PROVIDER_DEFINITIONS.map((d) => d.providerKey);
    expect(keys).toContain('accounting_quickbooks');
    expect(keys).toContain('payments_financing');

    const paymentsDef = VAULT_PROVIDER_DEFINITIONS.find((d) => d.providerKey === 'payments_financing');
    const fieldKeys = paymentsDef?.fields.map((f) => f.key) ?? [];
    expect(fieldKeys).toContain('goodleapMerchantId');
    expect(fieldKeys).toContain('synchronyMerchantNumber');
    expect(fieldKeys).toContain('greenskyMerchantId');

    const qboCheck = await testProviderConnection('accounting_quickbooks', {});
    expect(qboCheck.ok).toBe(false);
    expect(qboCheck.status).toBe('error');
    expect(qboCheck.message).toContain('QuickBooks Online');
  });

  it('calculates exact pure-bigint monthly payments for GoodLeap, Synchrony HOME (0% 18-mo), and GreenSky', () => {
    const principalCents = 1_000_000n; // $10,000.00
    const plans = buildFinancingPartnerPlans(principalCents);

    expect(plans).toHaveLength(3);

    const goodleap = plans.find((p) => p.id === 'goodleap');
    const synchrony = plans.find((p) => p.id === 'synchrony');
    const greensky = plans.find((p) => p.id === 'greensky');

    expect(goodleap?.partnerName).toBe('GoodLeap');
    expect(goodleap?.termMonths).toBe(120);
    expect(goodleap?.monthlyPaymentCents).toBeGreaterThan(10_000n);
    expect(goodleap?.monthlyPaymentCents).toBeLessThan(15_000n);

    expect(synchrony?.partnerName).toBe('Synchrony HOME');
    expect(synchrony?.termMonths).toBe(18);
    expect(synchrony?.aprBps).toBe(0);
    // $10,000.00 / 18 months rounded half-up = 55556 cents ($555.56)
    expect(synchrony?.monthlyPaymentCents).toBe(55_556n);

    expect(greensky?.partnerName).toBe('GreenSky');
    expect(greensky?.termMonths).toBe(60);
    expect(greensky?.monthlyPaymentCents).toBeGreaterThan(20_000n);
  });

  it('provides 4 standards, 5 walkthrough chapters, and 3 migration benchmarks across EN / ES / PT with proper accents', () => {
    for (const lang of ['en', 'es', 'pt'] as const) {
      const pack = STANDARDS_PROOF_COPY[lang];
      expect(pack.standards).toHaveLength(4);
      expect(pack.chapters).toHaveLength(5);
      expect(pack.migrationProfiles).toHaveLength(3);
      expect(pack.fullWalkthroughScript.length).toBeGreaterThan(150);

      const serialized = JSON.stringify(pack).toLowerCase();
      for (const forbidden of FORBIDDEN_JARGON) {
        expect(serialized).not.toContain(forbidden);
      }
    }

    const ptText = JSON.stringify(STANDARDS_PROOF_COPY.pt);
    expect(ptText).toContain('ç');
    expect(ptText).toContain('ã');
    expect(ptText).toContain('õ');

    const esText = JSON.stringify(STANDARDS_PROOF_COPY.es);
    expect(esText).toContain('ñ');
    expect(esText).toContain('ó');
  });
});
