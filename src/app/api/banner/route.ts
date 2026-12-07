import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getPromoBanner, updatePromoBanner } from '@/lib/db/repository';

const BannerUpdateSchema = z.object({
  headlineEn: z.string().min(4),
  headlineEs: z.string().min(4),
  headlinePt: z.string().min(4),
  ctaEn: z.string().min(2),
  ctaEs: z.string().min(2),
  ctaPt: z.string().min(2),
  isActive: z.boolean(),
});

export async function GET() {
  const banner = await getPromoBanner();
  return NextResponse.json({ ok: true, banner });
}

export async function PUT(request: Request) {
  try {
    const parsed = BannerUpdateSchema.parse(await request.json());
    const banner = await updatePromoBanner(parsed);
    return NextResponse.json({ ok: true, banner });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid banner payload' },
      { status: 400 }
    );
  }
}
