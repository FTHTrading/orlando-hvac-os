import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createComfortClubMembership,
  listComfortClubMembers,
  stageOutboundApproval,
} from '@/lib/db/repository';
import { formatCents } from '@/lib/finance/money';

const ComfortClubSchema = z.object({
  homeownerName: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email().nullable().optional(),
  city: z.string().min(2),
  zipCode: z.string().regex(/^\d{5}$/),
  planTier: z.enum(['essential', 'priority_plus']).default('essential'),
  filterSize: z.string().min(3).default('20x25x1'),
  language: z.enum(['en', 'es', 'pt']).default('en'),
});

export async function GET() {
  const members = await listComfortClubMembers();
  return NextResponse.json({
    ok: true,
    members: members.map((m) => ({
      ...m,
      monthlyRateCents: m.monthlyRateCents.toString(),
      formattedRate: formatCents(m.monthlyRateCents),
    })),
  });
}

export async function POST(request: Request) {
  try {
    const parsed = ComfortClubSchema.parse(await request.json());
    const member = await createComfortClubMembership(parsed);
    const rateDisplay = formatCents(member.monthlyRateCents, parsed.language);

    await stageOutboundApproval({
      channel: 'sms',
      recipient: member.phone,
      language: parsed.language,
      subject: `Comfort Club Welcome (${member.id})`,
      body: `Welcome to Central Florida Climate Craft Comfort Club (${rateDisplay}/mo). Your first bi-annual tune-up is queued for ${member.nextTuneUpDate} and ${member.filterSize} filter reminder on ${member.nextFilterReminderDate}.`,
      relatedEntityId: member.id,
      agentName: 'comfort-club-onboarding',
    });

    return NextResponse.json(
      {
        ok: true,
        member: {
          ...member,
          monthlyRateCents: member.monthlyRateCents.toString(),
          formattedRate: rateDisplay,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid Comfort Club request' },
      { status: 400 }
    );
  }
}
