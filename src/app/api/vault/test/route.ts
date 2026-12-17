import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getDecryptedVaultValues, updateVaultTestResult } from '@/lib/db/repository';
import { testProviderConnection } from '@/lib/vault/providers';

const TestSchema = z.object({
  providerKey: z.enum([
    'telnyx',
    'payments_financing',
    'accounting_quickbooks',
    'google_ecosystem',
    'social_comms',
    'weather_ai',
  ]),
});

export async function POST(request: Request) {
  try {
    const { providerKey } = TestSchema.parse(await request.json());
    const values = await getDecryptedVaultValues(providerKey);
    const result = await testProviderConnection(providerKey, values);
    await updateVaultTestResult(providerKey, result.status, result.message);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Connection test failed' },
      { status: 400 }
    );
  }
}
