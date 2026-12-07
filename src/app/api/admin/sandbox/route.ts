import { NextResponse } from 'next/server';
import { z } from 'zod';
import { loadWalkthroughSandbox, resetToCleanProduction } from '@/lib/db/repository';

const SandboxSchema = z.object({
  action: z.enum(['load_walkthrough', 'reset_clean']),
});

export async function POST(request: Request) {
  try {
    const { action } = SandboxSchema.parse(await request.json());
    if (action === 'load_walkthrough') {
      const result = await loadWalkthroughSandbox();
      return NextResponse.json({ ok: true, ...result });
    }
    const result = await resetToCleanProduction();
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid sandbox action' },
      { status: 400 }
    );
  }
}
