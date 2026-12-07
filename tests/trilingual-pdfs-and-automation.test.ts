import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { generateFillablePdf, PDF_TEMPLATE_CATALOG } from '@/lib/pdf/templates';
import { POST as automationPost, GET as automationGet } from '@/app/api/agents/automation/route';

const TEST_BRAND = {
  companyName: 'Sunshine Climate Co',
  tagline: '20+ Years Central FL Craft',
  licenseNumber: 'CAC999001',
  dispatchPhone: '(407) 555-0199',
  serviceRegion: 'Greater Orlando & Central FL',
};

describe('trilingual AI-autofilled PDFs and omnichannel automation API', () => {
  it('generates valid AI-autofilled Spanish and Portuguese PDFs matching the active brand', async () => {
    for (const lang of ['es', 'pt'] as const) {
      for (const meta of PDF_TEMPLATE_CATALOG) {
        const result = await generateFillablePdf(meta.slug, {
          brand: TEST_BRAND,
          lang,
          aiAutofill: true,
        });

        expect(result.filename.endsWith(`-${lang.toUpperCase()}.pdf`)).toBe(true);
        expect(Buffer.from(result.bytes.slice(0, 5)).toString('ascii')).toBe('%PDF-');

        const doc = await PDFDocument.load(result.bytes);
        expect(doc.getAuthor()).toContain('Sunshine Climate Co');
        const fields = doc.getForm().getFields();
        expect(fields.length).toBeGreaterThan(10);
      }
    }
  });

  it('stages omnichannel social and email campaigns into the Owner Approval Queue', async () => {
    const statusRes = await automationGet();
    expect(statusRes.status).toBe(200);
    const statusJson = (await statusRes.json()) as { ok: boolean; channels: Record<string, unknown> };
    expect(statusJson.ok).toBe(true);
    expect(Object.keys(statusJson.channels)).toContain('social_ig_fb');
    expect(Object.keys(statusJson.channels)).toContain('email_automation');

    const socialReq = new Request('http://localhost:3000/api/agents/automation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'social_all_channels',
        language: 'es',
        city: 'Kissimmee',
        topic: 'Inverter SEER2 Upgrade',
      }),
    });
    const socialRes = await automationPost(socialReq);
    expect(socialRes.status).toBe(200);
    const socialJson = (await socialRes.json()) as {
      ok: boolean;
      stagedCount: number;
      staged: Array<{ channel: string; status: string; language: string }>;
    };
    expect(socialJson.ok).toBe(true);
    expect(socialJson.stagedCount).toBe(6);
    expect(socialJson.staged.every((s) => s.status === 'pending' && s.language === 'es')).toBe(true);

    const emailReq = new Request('http://localhost:3000/api/agents/automation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'email_sequence',
        language: 'pt',
        city: 'Lake Nona',
        recipientEmail: 'teste@orlandohome.com',
      }),
    });
    const emailRes = await automationPost(emailReq);
    expect(emailRes.status).toBe(200);
    const emailJson = (await emailRes.json()) as {
      ok: boolean;
      stagedCount: number;
      staged: Array<{ channel: string; status: string; language: string }>;
    };
    expect(emailJson.ok).toBe(true);
    expect(emailJson.stagedCount).toBe(2);
    expect(emailJson.staged.every((s) => s.channel === 'email' && s.status === 'pending')).toBe(true);
  });
});
