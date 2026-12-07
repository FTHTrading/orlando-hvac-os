import { NextResponse } from 'next/server';
import { resolveNfcTag } from '@/lib/db/repository';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tagType = searchParams.get('tagType')?.trim();
  const tagId = searchParams.get('tagId')?.trim();

  if (!tagType || !tagId) {
    return NextResponse.json({ ok: false, error: 'tagType and tagId are required' }, { status: 400 });
  }

  const resolved = await resolveNfcTag(tagType, tagId);
  return NextResponse.json({ ok: true, ...resolved });
}
