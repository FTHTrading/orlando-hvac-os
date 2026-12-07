import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  appendProvenanceSeal,
  createDispatchJob,
  registerNfcEntity,
  stageOutboundApproval,
  updateVanStockAudit,
} from '@/lib/db/repository';
import { buildLocalizedBookingConfirmSms } from '@/lib/agents/telnyx-triage';

const NfcActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('register_tag'),
    tagType: z.enum(['unit', 'tech', 'van', 'promo']),
    tagId: z.string().min(2),
    label: z.string().min(2),
    metadata: z.record(z.union([z.string(), z.number(), z.boolean()])).optional(),
    unitSpecs: z
      .object({
        unitLabel: z.string().min(2),
        manufacturer: z.string().min(2),
        modelNumber: z.string().min(2),
        serialNumber: z.string().min(2),
        tonnageTenths: z.number().int().min(15).max(100),
        seer2Tenths: z.number().int().min(100).max(300),
        refrigerantType: z.string().min(2),
        filterSize: z.string().min(2),
        installYear: z.number().int().min(1990).max(2030),
        warrantyExpiresAt: z.string().nullable(),
        city: z.string().min(2),
        zipCode: z.string().regex(/^\d{5}$/),
        utilityProvider: z.enum(['OUC', 'Duke', 'KUA']),
      })
      .optional(),
    vanSpecs: z
      .object({
        vanCode: z.string().min(2),
        techName: z.string().min(2),
        techLicense: z.string().min(2),
        countyZone: z.string().min(2),
        status: z.enum(['available', 'en_route', 'on_site', 'off_duty']),
      })
      .optional(),
  }),
  z.object({
    action: z.literal('tech_clock_event'),
    tagId: z.string().min(2),
    techName: z.string().min(2),
    eventType: z.enum(['clock_in', 'clock_out', 'arrive_site', 'depart_site']),
    jobId: z.string().optional(),
  }),
  z.object({
    action: z.literal('van_stock_audit'),
    vanId: z.string().min(2),
    stockAudit: z.record(z.number().int().min(0).max(500)),
  }),
  z.object({
    action: z.literal('claim_street_promo'),
    tagId: z.string().min(2),
    homeownerName: z.string().min(2),
    homeownerPhone: z.string().min(7),
    propertyAddress: z.string().min(4),
    city: z.string().min(2),
    zipCode: z.string().regex(/^\d{5}$/),
    language: z.enum(['en', 'es', 'pt']).default('en'),
  }),
]);

export async function POST(request: Request) {
  try {
    const parsed = NfcActionSchema.parse(await request.json());

    if (parsed.action === 'register_tag') {
      const result = await registerNfcEntity(parsed);
      return NextResponse.json({ ok: true, ...result }, { status: 201 });
    }

    if (parsed.action === 'tech_clock_event') {
      const seal = await appendProvenanceSeal('tech_clock_event', parsed.tagId, {
        techName: parsed.techName,
        eventType: parsed.eventType,
        jobId: parsed.jobId ?? null,
        loggedAt: new Date().toISOString(),
      });
      return NextResponse.json({ ok: true, verifiedRecordCode: seal.recordCode });
    }

    if (parsed.action === 'van_stock_audit') {
      const van = await updateVanStockAudit(parsed.vanId, parsed.stockAudit);
      if (!van) {
        return NextResponse.json({ ok: false, error: 'Service van not found' }, { status: 404 });
      }
      return NextResponse.json({ ok: true, van });
    }

    const { job, verifiedRecordCode } = await createDispatchJob({
      homeownerName: parsed.homeownerName,
      homeownerPhone: parsed.homeownerPhone,
      preferredLanguage: parsed.language,
      propertyAddress: parsed.propertyAddress,
      city: parsed.city,
      zipCode: parsed.zipCode,
      utilityProvider: 'OUC',
      symptomCode: 'maintenance',
      urgencyLevel: 'maintenance',
      notes: `Same-Street $49 NFC Promo Claim (${parsed.tagId})`,
      sourceChannel: 'nfc',
    });

    await stageOutboundApproval({
      channel: 'sms',
      recipient: job.homeownerPhone,
      language: parsed.language,
      subject: `Same-Street $49 Check (${job.trackingCode})`,
      body: buildLocalizedBookingConfirmSms({
        lang: parsed.language,
        trackingCode: job.trackingCode,
        windowLabel: job.scheduledWindow,
      }),
      relatedEntityId: job.id,
      agentName: 'nfc-neighbor-promo-router',
    });

    return NextResponse.json({ ok: true, job, verifiedRecordCode }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid NFC action' },
      { status: 400 }
    );
  }
}
