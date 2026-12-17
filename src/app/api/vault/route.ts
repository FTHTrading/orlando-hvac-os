import { NextResponse } from 'next/server';
import { z } from 'zod';
import { listMaskedVaultProviders, saveVaultConnection } from '@/lib/db/repository';
import { getVaultKeyStatus } from '@/lib/vault/crypto';
import { VAULT_PROVIDER_DEFINITIONS } from '@/lib/vault/providers';

const VaultSaveSchema = z.object({
  providerKey: z.enum([
    'telnyx',
    'payments_financing',
    'accounting_quickbooks',
    'google_ecosystem',
    'social_comms',
    'weather_ai',
  ]),
  values: z.record(z.string()),
});

export async function GET() {
  const providers = await listMaskedVaultProviders();
  return NextResponse.json({
    ok: true,
    vaultKeyStatus: getVaultKeyStatus(),
    definitions: VAULT_PROVIDER_DEFINITIONS,
    providers,
  });
}

export async function PUT(request: Request) {
  try {
    const parsed = VaultSaveSchema.parse(await request.json());
    const result = await saveVaultConnection(parsed.providerKey, parsed.values);
    const providers = await listMaskedVaultProviders();
    return NextResponse.json({ ok: true, ...result, providers });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Failed to save credentials' },
      { status: 400 }
    );
  }
}
