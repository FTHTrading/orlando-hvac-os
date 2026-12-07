import { NextResponse } from 'next/server';
import QRCode from 'qrcode';
import { listNfcTags } from '@/lib/db/repository';

export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL?.trim() || origin;
  const tags = await listNfcTags();

  const items = await Promise.all(
    tags.map(async (tag) => {
      const deepLinkPath = `/tap/${tag.tagType}/${tag.tagId}`;
      const fullUrl = `${baseUrl.replace(/\/$/, '')}${deepLinkPath}`;
      const qrSvg = await QRCode.toString(fullUrl, {
        type: 'svg',
        margin: 1,
        width: 140,
        color: { dark: '#0F172A', light: '#FFFFFF' },
      });
      return {
        ...tag,
        deepLinkPath,
        fullUrl,
        qrSvg,
      };
    })
  );

  return NextResponse.json({ ok: true, tags: items });
}
