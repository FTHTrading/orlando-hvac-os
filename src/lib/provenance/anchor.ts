import crypto from 'node:crypto';

export interface ProvenanceSealRecord {
  sequenceNumber: number;
  recordCode: string;
  entityType: string;
  entityId: string;
  previousDigest: string;
  canonicalDigest: string;
  signature: string | null;
  remoteReceipt: string | null;
  createdAt: string;
}

export interface ConsumerTrustBadge {
  status: 'verified';
  label: string;
  recordCode: string;
  verifiedAt: string;
}

const GENESIS_DIGEST = '0'.repeat(64);

function canonicalizeValue(value: unknown): unknown {
  if (typeof value === 'bigint') {
    return value.toString();
  }
  if (Array.isArray(value)) {
    return value.map(canonicalizeValue);
  }
  if (value !== null && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(obj).sort()) {
      const val = obj[key];
      if (val !== undefined) {
        sorted[key] = canonicalizeValue(val);
      }
    }
    return sorted;
  }
  return value;
}

export function canonicalJson(payload: unknown): string {
  return JSON.stringify(canonicalizeValue(payload));
}

export function computeRecordDigest(
  previousDigest: string,
  entityType: string,
  entityId: string,
  payload: unknown,
  createdAt: string
): string {
  const preimage = `${previousDigest}|${entityType}|${entityId}|${createdAt}|${canonicalJson(payload)}`;
  return crypto.createHash('sha256').update(preimage, 'utf8').digest('hex');
}

function buildRecordCode(entityType: string, sequenceNumber: number, digestHex: string): string {
  const prefix = entityType.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'R');
  const suffix = digestHex.slice(0, 6).toUpperCase();
  return `CC-${prefix}-${String(sequenceNumber).padStart(4, '0')}-${suffix}`;
}

export async function createProvenanceSeal(params: {
  sequenceNumber: number;
  previousSeal?: ProvenanceSealRecord | null;
  entityType: string;
  entityId: string;
  payload: unknown;
  createdAt?: string;
}): Promise<ProvenanceSealRecord> {
  const createdAt = params.createdAt ?? new Date().toISOString();
  const previousDigest = params.previousSeal?.canonicalDigest ?? GENESIS_DIGEST;
  const canonicalDigest = computeRecordDigest(
    previousDigest,
    params.entityType,
    params.entityId,
    params.payload,
    createdAt
  );

  let signature: string | null = null;
  const pem = process.env.PROVENANCE_SIGNING_PRIVATE_KEY?.trim();
  if (pem) {
    try {
      const signed = crypto.sign(null, Buffer.from(canonicalDigest, 'hex'), pem);
      signature = signed.toString('base64');
    } catch {
      signature = null;
    }
  }

  let remoteReceipt: string | null = null;
  const anchorUrl = process.env.PROVENANCE_ANCHOR_URL?.trim();
  if (anchorUrl) {
    try {
      const res = await fetch(anchorUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entityType: params.entityType,
          entityId: params.entityId,
          canonicalDigest,
          createdAt,
        }),
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const text = await res.text();
        remoteReceipt = text.slice(0, 240);
      }
    } catch {
      remoteReceipt = null;
    }
  }

  return {
    sequenceNumber: params.sequenceNumber,
    recordCode: buildRecordCode(params.entityType, params.sequenceNumber, canonicalDigest),
    entityType: params.entityType,
    entityId: params.entityId,
    previousDigest,
    canonicalDigest,
    signature,
    remoteReceipt,
    createdAt,
  };
}

export function verifySealChain(seals: ProvenanceSealRecord[]): {
  valid: boolean;
  count: number;
  brokenAtSequence?: number;
} {
  if (seals.length === 0) {
    return { valid: true, count: 0 };
  }
  const ordered = [...seals].sort((a, b) => a.sequenceNumber - b.sequenceNumber);
  for (let i = 0; i < ordered.length; i += 1) {
    const current = ordered[i];
    const expectedPrev = i === 0 ? GENESIS_DIGEST : ordered[i - 1].canonicalDigest;
    if (current.previousDigest !== expectedPrev) {
      return { valid: false, count: ordered.length, brokenAtSequence: current.sequenceNumber };
    }
    if (!/^[a-f0-9]{64}$/.test(current.canonicalDigest)) {
      return { valid: false, count: ordered.length, brokenAtSequence: current.sequenceNumber };
    }
  }
  return { valid: true, count: ordered.length };
}

/**
 * Consumer-safe DTO mapper: strictly zero technical or ledger jargon.
 */
export function toConsumerTrustBadge(seal: ProvenanceSealRecord, customLabel?: string): ConsumerTrustBadge {
  return {
    status: 'verified',
    label: customLabel ?? 'Verified Service Record',
    recordCode: seal.recordCode,
    verifiedAt: seal.createdAt,
  };
}
