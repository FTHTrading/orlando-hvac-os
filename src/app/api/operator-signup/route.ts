import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createOperatorSignup,
  listOperatorSignups,
  stageOutboundApproval,
} from '@/lib/db/repository';
import { formatCents } from '@/lib/finance/money';
import {
  calculateOperatorRevenueUplift,
  getOperatorPlanCents,
} from '@/lib/finance/operator-roi';

const OperatorSignupSchema = z.object({
  companyName: z.string().min(2).max(120),
  ownerName: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  metroArea: z.string().min(2).max(120),
  zipCode: z.string().regex(/^\d{5}$/),
  fleetSize: z.number().int().min(1).max(200),
  planTier: z.enum(['growth', 'fleet', 'enterprise']).default('fleet'),
  currentSoftware: z.string().min(2).max(80).default('ServiceTitan / Spreadsheets'),
  needsTelnyxNumber: z.boolean().default(true),
  needsNfcPack: z.boolean().default(true),
  needsPlayStore: z.boolean().default(true),
  missedCallsPerWeek: z.number().int().min(0).max(200).default(12),
  avgRepairDollars: z.number().int().min(100).max(5000).default(360),
  avgReplacementDollars: z.number().int().min(3000).max(35000).default(10500),
  notes: z.string().max(1000).nullable().optional(),
});

export async function GET() {
  const signups = await listOperatorSignups();
  return NextResponse.json({
    ok: true,
    signups: signups.map((s) => ({
      ...s,
      monthlyPlanCents: s.monthlyPlanCents.toString(),
      formattedMonthlyPlan: formatCents(s.monthlyPlanCents),
      estimatedAnnualLiftCents: s.estimatedAnnualLiftCents.toString(),
      formattedEstimatedAnnualLift: formatCents(s.estimatedAnnualLiftCents),
    })),
  });
}

export async function POST(request: Request) {
  try {
    const parsed = OperatorSignupSchema.parse(await request.json());
    const monthlyPlanCents = getOperatorPlanCents(parsed.planTier);
    const roi = calculateOperatorRevenueUplift({
      serviceVans: parsed.fleetSize,
      missedCallsPerWeek: parsed.missedCallsPerWeek,
      avgRepairDollars: parsed.avgRepairDollars,
      avgReplacementDollars: parsed.avgReplacementDollars,
      selectedTier: parsed.planTier,
    });

    const { signup, verifiedRecordCode } = await createOperatorSignup({
      companyName: parsed.companyName,
      ownerName: parsed.ownerName,
      email: parsed.email,
      phone: parsed.phone,
      metroArea: parsed.metroArea,
      zipCode: parsed.zipCode,
      fleetSize: parsed.fleetSize,
      planTier: parsed.planTier,
      monthlyPlanCents,
      currentSoftware: parsed.currentSoftware,
      needsTelnyxNumber: parsed.needsTelnyxNumber,
      needsNfcPack: parsed.needsNfcPack,
      needsPlayStore: parsed.needsPlayStore,
      estimatedAnnualLiftCents: roi.totalAnnualUpliftCents,
      notes: parsed.notes ?? null,
    });

    const formattedPlan = formatCents(signup.monthlyPlanCents);
    const formattedAnnualLift = formatCents(signup.estimatedAnnualLiftCents);

    // KEVAN HOLD RULE: Stage onboarding SMS/email welcome into Approval Queue before sending
    const stagedApproval = await stageOutboundApproval({
      channel: 'email',
      recipient: signup.email,
      language: 'en',
      subject: `Branch Reservation ${signup.reservationCode} — ${signup.companyName} (${signup.metroArea})`,
      body: `Welcome ${signup.ownerName} (${signup.companyName}). Territory reservation ${signup.reservationCode} for ${signup.metroArea} (${signup.zipCode}, ${signup.fleetSize} vans, ${signup.planTier.toUpperCase()} at ${formattedPlan}/mo) is queued. Projected annual revenue uplift: ${formattedAnnualLift}. Reply or approve onboarding call to provision Telnyx, NFC sticker pack, and Brand Studio.`,
      relatedEntityId: signup.id,
      agentName: 'hvac-unykorn-operator-onboarding',
    });

    const playbookPdfUrl = `/api/pdfs/operator-playbook?company=${encodeURIComponent(signup.companyName)}`;

    return NextResponse.json(
      {
        ok: true,
        reservationCode: signup.reservationCode,
        verifiedRecordCode,
        stagedApprovalId: stagedApproval.id,
        playbookPdfUrl,
        signup: {
          ...signup,
          monthlyPlanCents: signup.monthlyPlanCents.toString(),
          formattedMonthlyPlan: formattedPlan,
          estimatedAnnualLiftCents: signup.estimatedAnnualLiftCents.toString(),
          formattedEstimatedAnnualLift: formattedAnnualLift,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid operator signup payload' },
      { status: 400 }
    );
  }
}
