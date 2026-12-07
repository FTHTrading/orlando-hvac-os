import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createDiagnosticAndRefrigerantLog, listDiagnostics } from '@/lib/db/repository';

const DiagnosticCreateSchema = z.object({
  jobId: z.string().nullable().optional(),
  unitId: z.string().min(2),
  techName: z.string().min(2),
  epaCertNumber: z.string().min(3).default('EPA-608-FL'),
  superheatTenths: z.number().int().min(0).max(500),
  subcoolingTenths: z.number().int().min(0).max(500),
  supplyTempTenths: z.number().int().min(300).max(1200),
  returnTempTenths: z.number().int().min(300).max(1300),
  staticPressureHundredths: z.number().int().min(0).max(300),
  capacitorRatedUf: z.number().int().min(1).max(150),
  capacitorMeasuredUf: z.number().int().min(0).max(150),
  floatSwitchOk: z.boolean().default(true),
  drainLineCleared: z.boolean().default(true),
  summaryNotes: z.string().min(2).max(2000),
  photoDataUrl: z.string().max(400_000).nullable().optional(),
  refrigerant: z
    .object({
      refrigerantType: z.enum(['R-410A', 'R-454B', 'R-32', 'R-22']),
      actionType: z.enum(['recovered', 'charged', 'leak_check_only']),
      ouncesAmount: z.number().int().min(0).max(600),
      cylinderSerial: z.string().min(2),
      a2lSensorVerified: z.boolean().default(true),
    })
    .nullable()
    .optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const unitId = searchParams.get('unitId')?.trim() || undefined;
  const data = await listDiagnostics(unitId);
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    const parsed = DiagnosticCreateSchema.parse(await request.json());
    const result = await createDiagnosticAndRefrigerantLog(parsed);
    return NextResponse.json({ ok: true, ...result }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid diagnostic log' },
      { status: 400 }
    );
  }
}
