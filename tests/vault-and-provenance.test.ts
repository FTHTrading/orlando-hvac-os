import { describe, expect, it } from 'vitest';
import {
  createProvenanceSeal,
  toConsumerTrustBadge,
  verifySealChain,
} from '../src/lib/provenance/anchor';
import {
  decryptVaultPayload,
  encryptVaultPayload,
  maskSecretValue,
} from '../src/lib/vault/crypto';

describe('AES-256-GCM Vault & Chained Provenance', () => {
  it('encrypts, decrypts, and masks sensitive API vault credentials', () => {
    const input = {
      apiKey: 'KEY019998877665544332211',
      phoneNumber: '+14075550199',
    };
    const envelope = encryptVaultPayload(input);
    expect(envelope.encryptedPayload).not.toContain('KEY0199988776655');

    const restored = decryptVaultPayload(envelope);
    expect(restored).toEqual(input);

    expect(maskSecretValue(input.apiKey)).toBe('KEY0****2211');
  });

  it('creates chained provenance seals, verifies integrity, and maps jargon-free badges', async () => {
    const s1 = await createProvenanceSeal({
      sequenceNumber: 1,
      previousSeal: null,
      entityType: 'diagnostic',
      entityId: 'DIAG-001',
      payload: { superheatTenths: 118, deltaTTenths: 196 },
      createdAt: '2026-12-07T12:00:00.000Z',
    });

    const s2 = await createProvenanceSeal({
      sequenceNumber: 2,
      previousSeal: s1,
      entityType: 'refrigerant_log',
      entityId: 'REF-001',
      payload: { refrigerantType: 'R-454B', ouncesAmount: 12 },
      createdAt: '2026-12-07T12:05:00.000Z',
    });

    expect(verifySealChain([s1, s2])).toEqual({ valid: true, count: 2 });

    // Tamper check
    const tampered = { ...s2, previousDigest: 'f'.repeat(64) };
    expect(verifySealChain([s1, tampered])).toEqual({
      valid: false,
      count: 2,
      brokenAtSequence: 2,
    });

    const badge = toConsumerTrustBadge(s1);
    expect(badge.status).toBe('verified');
    expect(badge.label).toBe('Verified Service Record');
    expect(JSON.stringify(badge).toLowerCase()).not.toMatch(/hash|digest|blockchain|crypto|web3/);
  });
});
