import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getBrandProfile, updateBrandProfile } from '@/lib/db/repository';
import { formatCents } from '@/lib/finance/money';

const BrandUpdateSchema = z.object({
  companyName: z.string().min(2).max(100),
  shortName: z.string().min(2).max(40),
  tagline: z.string().min(4).max(160),
  licenseNumber: z.string().min(3).max(40),
  dispatchPhone: z.string().min(7).max(30),
  serviceRegion: z.string().min(3).max(120),
  googleReviewUrl: z.string().url(),
  financingPartner: z.string().min(2).max(80),
  tuneUpPromoDollars: z.number().int().min(19).max(299).default(69),
  neighborPromoDollars: z.number().int().min(19).max(299).default(49),
});

function serializeBrand(b: Awaited<ReturnType<typeof getBrandProfile>>) {
  return {
    ...b,
    tuneUpPromoCents: b.tuneUpPromoCents.toString(),
    neighborPromoCents: b.neighborPromoCents.toString(),
    formattedTuneUpPromo: formatCents(b.tuneUpPromoCents),
    formattedNeighborPromo: formatCents(b.neighborPromoCents),
  };
}

export async function GET() {
  const brand = await getBrandProfile();
  return NextResponse.json({ ok: true, brand: serializeBrand(brand) });
}

export async function PUT(request: Request) {
  try {
    const parsed = BrandUpdateSchema.parse(await request.json());
    const updated = await updateBrandProfile({
      companyName: parsed.companyName,
      shortName: parsed.shortName,
      tagline: parsed.tagline,
      licenseNumber: parsed.licenseNumber,
      dispatchPhone: parsed.dispatchPhone,
      serviceRegion: parsed.serviceRegion,
      googleReviewUrl: parsed.googleReviewUrl,
      financingPartner: parsed.financingPartner,
      tuneUpPromoCents: BigInt(parsed.tuneUpPromoDollars) * 100n,
      neighborPromoCents: BigInt(parsed.neighborPromoDollars) * 100n,
    });
    return NextResponse.json({ ok: true, brand: serializeBrand(updated) });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid brand profile payload' },
      { status: 400 }
    );
  }
}
