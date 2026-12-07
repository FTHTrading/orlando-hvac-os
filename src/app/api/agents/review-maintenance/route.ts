import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  stagePolicySafeReviewInvite,
  stageSemiAnnualTuneUpReminders,
} from '@/lib/agents/review-maintenance-agent';

const ActionSchema = z.discriminatedUnion('mode', [
  z.object({
    mode: z.literal('review_invite'),
    jobId: z.string().min(2),
    homeownerName: z.string().min(2),
    phone: z.string().min(7),
    language: z.enum(['en', 'es', 'pt']).default('en'),
    reviewUrl: z.string().url().optional(),
  }),
  z.object({
    mode: z.literal('tuneup_reminders'),
  }),
]);

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = ActionSchema.parse(json);
    if (parsed.mode === 'review_invite') {
      const staged = await stagePolicySafeReviewInvite(parsed);
      return NextResponse.json({ ok: true, staged });
    }
    const staged = await stageSemiAnnualTuneUpReminders();
    return NextResponse.json({ ok: true, stagedCount: staged.length, staged });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid request' },
      { status: 400 }
    );
  }
}
