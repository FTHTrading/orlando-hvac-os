import { NextResponse } from 'next/server';
import {
  processTelnyxWebhookPayload,
  verifyTelnyxSignatureIfConfigured,
} from '@/lib/agents/telnyx-triage';

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const sig = request.headers.get('telnyx-signature-ed25519');
    const ts = request.headers.get('telnyx-timestamp');

    const sigCheck = await verifyTelnyxSignatureIfConfigured(rawBody, sig, ts);
    if (sigCheck.enforced && !sigCheck.verified) {
      return NextResponse.json({ error: 'Invalid Telnyx webhook signature' }, { status: 401 });
    }

    const payload = JSON.parse(rawBody) as Record<string, unknown>;
    const result = await processTelnyxWebhookPayload(payload);
    return NextResponse.json({ ok: true, signatureEnforced: sigCheck.enforced, ...result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid webhook payload' },
      { status: 400 }
    );
  }
}
