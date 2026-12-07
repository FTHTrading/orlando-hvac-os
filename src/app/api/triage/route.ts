import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createDispatchJob,
  listDispatchJobs,
  stageOutboundApproval,
  updateDispatchJobStatus,
} from '@/lib/db/repository';
import { buildGoodBetterBestQuotes, formatCents } from '@/lib/finance/money';
import { buildLocalizedBookingConfirmSms } from '@/lib/agents/telnyx-triage';

const TriageCreateSchema = z.object({
  homeownerName: z.string().min(2),
  homeownerPhone: z.string().min(7),
  preferredLanguage: z.enum(['en', 'es', 'pt']).default('en'),
  propertyAddress: z.string().min(4),
  city: z.string().min(2),
  zipCode: z.string().regex(/^\d{5}$/),
  utilityProvider: z.enum(['OUC', 'Duke', 'KUA']).default('OUC'),
  unitId: z.string().nullable().optional(),
  symptomCode: z.enum(['no_cool', 'water_leak', 'unusual_noise', 'thermostat_blank', 'maintenance']),
  indoorTempF: z.number().int().min(50).max(120).nullable().optional(),
  vulnerableOccupants: z.boolean().default(false),
  tonnageTenths: z.number().int().min(20).max(50).default(35),
  unitAgeYears: z.number().int().min(0).max(40).default(11),
  comfortClubMember: z.boolean().default(false),
  notes: z.string().max(1000).nullable().optional(),
  photoDataUrl: z.string().max(400_000).nullable().optional(),
  sourceChannel: z.string().default('web'),
});

const JobStatusUpdateSchema = z.object({
  jobId: z.string().min(3),
  status: z.enum(['confirmed', 'assigned', 'en_route', 'on_site', 'completed']),
  assignedVanId: z.string().optional(),
  assignedTechName: z.string().optional(),
  assignedTechLicense: z.string().optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const trackingCode = searchParams.get('trackingCode')?.trim() || undefined;
  const jobs = await listDispatchJobs(trackingCode);
  return NextResponse.json({ jobs });
}

export async function POST(request: Request) {
  try {
    const parsed = TriageCreateSchema.parse(await request.json());

    const urgencyLevel =
      parsed.symptomCode === 'water_leak' ||
      (parsed.indoorTempF !== null && parsed.indoorTempF !== undefined && parsed.indoorTempF >= 85) ||
      parsed.vulnerableOccupants ||
      parsed.symptomCode === 'no_cool'
        ? 'emergency'
        : parsed.symptomCode === 'maintenance'
          ? 'maintenance'
          : 'urgent';

    const { job, verifiedRecordCode } = await createDispatchJob({
      homeownerName: parsed.homeownerName,
      homeownerPhone: parsed.homeownerPhone,
      preferredLanguage: parsed.preferredLanguage,
      propertyAddress: parsed.propertyAddress,
      city: parsed.city,
      zipCode: parsed.zipCode,
      utilityProvider: parsed.utilityProvider,
      unitId: parsed.unitId ?? null,
      symptomCode: parsed.symptomCode,
      urgencyLevel,
      indoorTempF: parsed.indoorTempF ?? null,
      vulnerableOccupants: parsed.vulnerableOccupants,
      notes: parsed.notes ?? null,
      photoDataUrl: parsed.photoDataUrl ?? null,
      sourceChannel: parsed.sourceChannel,
    });

    const quotes = buildGoodBetterBestQuotes({
      tonnageTenths: parsed.tonnageTenths,
      unitAgeYears: parsed.unitAgeYears,
      symptomCode: parsed.symptomCode,
      utilityProvider: parsed.utilityProvider,
      comfortClubMember: parsed.comfortClubMember,
    }).map((q) => ({
      ...q,
      basePriceCents: q.basePriceCents.toString(),
      taxCents: q.taxCents.toString(),
      federalCreditCents: q.federalCreditCents.toString(),
      utilityRebateCents: q.utilityRebateCents.toString(),
      manufacturerRebateCents: q.manufacturerRebateCents.toString(),
      netPriceCents: q.netPriceCents.toString(),
      monthlyFinancingCents: q.monthlyFinancingCents.toString(),
      formattedNetPrice: formatCents(q.netPriceCents, parsed.preferredLanguage),
      formattedMonthly: formatCents(q.monthlyFinancingCents, parsed.preferredLanguage),
    }));

    // KEVAN HOLD RULE: Stage confirmation SMS in approval queue instead of firing unapproved outbound SMS
    const stagedApproval = await stageOutboundApproval({
      channel: 'sms',
      recipient: parsed.homeownerPhone,
      language: parsed.preferredLanguage,
      subject: `Triage Confirmation (${job.trackingCode})`,
      body: buildLocalizedBookingConfirmSms({
        lang: parsed.preferredLanguage,
        trackingCode: job.trackingCode,
        windowLabel: job.scheduledWindow,
      }),
      relatedEntityId: job.id,
      agentName: 'triage-intake-dispatcher',
    });

    return NextResponse.json(
      {
        ok: true,
        job,
        verifiedRecordCode,
        stagedApprovalId: stagedApproval.id,
        quotes,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid triage request' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const parsed = JobStatusUpdateSchema.parse(await request.json());
    const updated = await updateDispatchJobStatus(parsed);
    if (!updated) {
      return NextResponse.json({ ok: false, error: 'Dispatch job not found' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, job: updated });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid status update' },
      { status: 400 }
    );
  }
}
