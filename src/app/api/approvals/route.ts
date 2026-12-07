import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  decideOutboundApproval,
  getDecryptedVaultValues,
  listOutboundApprovals,
  markApprovalDispatched,
  stageOutboundApproval,
} from '@/lib/db/repository';

const ApprovalActionSchema = z.union([
  z.object({
    command: z.string().regex(/^APPROVE\s+[A-Za-z0-9-]+$/i),
  }),
  z.object({
    action: z.enum(['approve', 'reject']),
    id: z.string().min(3),
    note: z.string().optional(),
  }),
  z.object({
    action: z.literal('stage'),
    channel: z.enum(['sms', 'voice_callback', 'email', 'social_ig', 'social_fb', 'gbp_post', 'review_sms']),
    recipient: z.string().min(2),
    language: z.enum(['en', 'es', 'pt']).default('en'),
    subject: z.string().min(2),
    body: z.string().min(2),
    relatedEntityId: z.string().optional(),
    agentName: z.string().default('dispatch-desk-operator'),
  }),
]);

export async function GET() {
  const approvals = await listOutboundApprovals();
  return NextResponse.json({ ok: true, approvals });
}

export async function POST(request: Request) {
  try {
    const parsed = ApprovalActionSchema.parse(await request.json());

    if ('action' in parsed && parsed.action === 'stage') {
      const staged = await stageOutboundApproval({
        channel: parsed.channel,
        recipient: parsed.recipient,
        language: parsed.language,
        subject: parsed.subject,
        body: parsed.body,
        relatedEntityId: parsed.relatedEntityId ?? null,
        agentName: parsed.agentName,
      });
      return NextResponse.json({ ok: true, staged }, { status: 201 });
    }

    const id = 'command' in parsed ? parsed.command.replace(/^APPROVE\s+/i, '').trim() : parsed.id;
    const decision = 'command' in parsed ? 'approve' : parsed.action;
    const note = 'note' in parsed ? parsed.note : undefined;

    const updated = await decideOutboundApproval({ id, decision, note });
    if (!updated) {
      return NextResponse.json({ ok: false, error: 'Approval queue item not found' }, { status: 404 });
    }

    // Attempt live Telnyx SMS delivery only after explicit approval
    if (decision === 'approve' && (updated.channel === 'sms' || updated.channel === 'review_sms')) {
      const telnyx = await getDecryptedVaultValues('telnyx');
      if (telnyx.apiKey && telnyx.phoneNumber && updated.recipient.startsWith('+')) {
        try {
          const res = await fetch('https://api.telnyx.com/v2/messages', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${telnyx.apiKey}`,
            },
            body: JSON.stringify({
              from: telnyx.phoneNumber,
              to: updated.recipient,
              text: updated.body,
              ...(telnyx.messagingProfileId ? { messaging_profile_id: telnyx.messagingProfileId } : {}),
            }),
            signal: AbortSignal.timeout(5000),
          });
          if (res.ok) {
            await markApprovalDispatched(updated.id, 'Dispatched via Telnyx SMS API');
            updated.status = 'dispatched';
            updated.decisionNote = 'Dispatched via Telnyx SMS API';
          }
        } catch {
          // Leave as approved; owner can retry delivery once Telnyx connection is verified
        }
      }
    }

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid approval command' },
      { status: 400 }
    );
  }
}
