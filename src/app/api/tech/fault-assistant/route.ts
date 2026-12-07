import { NextResponse } from 'next/server';
import { z } from 'zod';
import { queryFaultAssistant } from '@/lib/agents/fault-assistant';

const FaultQuerySchema = z.object({
  modelNumber: z.string().optional(),
  query: z.string().min(2),
});

export async function POST(request: Request) {
  try {
    const parsed = FaultQuerySchema.parse(await request.json());
    const result = await queryFaultAssistant(parsed);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid fault query' },
      { status: 400 }
    );
  }
}
