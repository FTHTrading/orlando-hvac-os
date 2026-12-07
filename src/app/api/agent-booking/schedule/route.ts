import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createDispatchJob, stageOutboundApproval } from '@/lib/db/repository';
import { buildLocalizedBookingConfirmSms } from '@/lib/agents/telnyx-triage';

const AgentScheduleSchema = z.object({
  homeownerName: z.string().min(2),
  homeownerPhone: z.string().min(7),
  propertyAddress: z.string().min(4),
  city: z.string().min(2),
  zipCode: z.string().regex(/^\d{5}$/),
  language: z.enum(['en', 'es', 'pt']).default('en'),
  symptomCode: z
    .enum(['no_cool', 'water_leak', 'unusual_noise', 'thermostat_blank', 'maintenance'])
    .default('no_cool'),
  urgencyLevel: z.enum(['emergency', 'urgent', 'maintenance']).default('urgent'),
  notes: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const parsed = AgentScheduleSchema.parse(await request.json());
    const { job, verifiedRecordCode } = await createDispatchJob({
      homeownerName: parsed.homeownerName,
      homeownerPhone: parsed.homeownerPhone,
      preferredLanguage: parsed.language,
      propertyAddress: parsed.propertyAddress,
      city: parsed.city,
      zipCode: parsed.zipCode,
      utilityProvider: parsed.zipCode.startsWith('3474') ? 'KUA' : 'OUC',
      symptomCode: parsed.symptomCode,
      urgencyLevel: parsed.urgencyLevel,
      notes: parsed.notes ?? 'Booked via AI Assistant Discovery API',
      sourceChannel: 'agent_booking',
    });

    await stageOutboundApproval({
      channel: 'sms',
      recipient: job.homeownerPhone,
      language: parsed.language,
      subject: `Assistant Booking Confirmation ${job.trackingCode}`,
      body: buildLocalizedBookingConfirmSms({
        lang: parsed.language,
        trackingCode: job.trackingCode,
        windowLabel: job.scheduledWindow,
      }),
      relatedEntityId: job.id,
      agentName: 'agentic-booking-router',
    });

    return NextResponse.json(
      {
        ok: true,
        trackingCode: job.trackingCode,
        scheduledWindow: job.scheduledWindow,
        status: job.status,
        verifiedRecordCode,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid booking request' },
      { status: 400 }
    );
  }
}
