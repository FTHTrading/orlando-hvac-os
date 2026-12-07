import { NextResponse } from 'next/server';
import { getBrandProfile } from '@/lib/db/repository';
import {
  generateFillablePdf,
  PDF_TEMPLATE_CATALOG,
  type PdfTemplateSlug,
} from '@/lib/pdf/templates';
import type { UtilityProvider } from '@/lib/finance/money';
import type { UiLang } from '@/lib/i18n/dictionaries';

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const meta = PDF_TEMPLATE_CATALOG.find((t) => t.slug === slug);
  if (!meta) {
    return NextResponse.json({ ok: false, error: 'Unknown PDF template' }, { status: 404 });
  }

  const { searchParams, origin } = new URL(request.url);
  const storedBrand = await getBrandProfile();
  const customCompany = searchParams.get('company')?.trim();
  const brand = customCompany ? { ...storedBrand, companyName: customCompany } : storedBrand;

  const langParam = searchParams.get('lang');
  const lang: UiLang = langParam === 'es' || langParam === 'pt' ? langParam : 'en';
  const aiAutofill = searchParams.get('autofill') === '1';

  const tonnageParam = Number(searchParams.get('tonnage'));
  const seerParam = Number(searchParams.get('seer'));
  const utilityParam = searchParams.get('utility');
  const utilityProvider: UtilityProvider =
    utilityParam === 'Duke' || utilityParam === 'KUA' ? utilityParam : 'OUC';

  const { bytes, filename } = await generateFillablePdf(slug as PdfTemplateSlug, {
    brand,
    lang,
    aiAutofill,
    homeownerName: searchParams.get('homeowner') || undefined,
    propertyAddress: searchParams.get('address') || undefined,
    city: searchParams.get('city') || undefined,
    zipCode: searchParams.get('zip') || undefined,
    phone: searchParams.get('phone') || undefined,
    tonnageTenths: Number.isFinite(tonnageParam) && tonnageParam >= 20 ? tonnageParam : 35,
    currentSeer: Number.isFinite(seerParam) && seerParam >= 8 ? seerParam : 12,
    utilityProvider,
    symptomCode: searchParams.get('symptom') || 'no_cool',
    comfortClubMember: searchParams.get('club') === '1',
    techName: searchParams.get('tech') || undefined,
    epaCertNumber: searchParams.get('epa') || undefined,
    modelNumber: searchParams.get('model') || undefined,
    serialNumber: searchParams.get('serial') || undefined,
    baseUrl: process.env.NEXT_PUBLIC_APP_URL?.trim() || origin,
  });

  const inline = searchParams.get('preview') === '1';
  const disposition = inline ? 'inline' : 'attachment';

  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${disposition}; filename="${filename}"`,
      'Content-Language': lang,
      'Cache-Control': 'no-store',
    },
  });
}
