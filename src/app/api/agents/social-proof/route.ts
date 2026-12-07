import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateAndStageSocialProofPosts } from '@/lib/agents/social-proof-agent';

const SocialProofSchema = z.object({
  jobId: z.string().optional(),
  neighborhood: z.string().min(2),
  city: z.string().min(2),
  serviceSummary: z.string().min(4),
  seer2Rating: z.string().optional(),
  estimatedSavingsPct: z.number().int().min(5).max(60).optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = SocialProofSchema.parse(json);
    const staged = await generateAndStageSocialProofPosts(parsed);
    return NextResponse.json({
      ok: true,
      stagedCount: staged.length,
      staged,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Validation failed' },
      { status: 400 }
    );
  }
}
