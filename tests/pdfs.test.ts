import { PDFDocument } from 'pdf-lib';
import { describe, expect, it } from 'vitest';
import {
  generateFillablePdf,
  PDF_TEMPLATE_CATALOG,
} from '../src/lib/pdf/templates';

const SAMPLE_BRAND = {
  companyName: 'Central Florida Climate Craft',
  tagline: '20+ Years of Greater Orlando Climate Mastery',
  licenseNumber: 'FL-CAC1821904',
  dispatchPhone: '+14075550199',
  serviceRegion: 'Orange, Osceola & Seminole Counties',
};

const FORBIDDEN_TERMS = /\b(web3|blockchain|crypto|wallet|smart\s*contract|decentralized|on-?chain)\b/i;

describe('Executive Fillable AcroForm PDF Suite', () => {
  it('generates all 5 interactive fillable PDFs with valid headers, page counts, and form fields', async () => {
    for (const meta of PDF_TEMPLATE_CATALOG) {
      const { bytes, filename } = await generateFillablePdf(meta.slug, {
        brand: SAMPLE_BRAND,
        homeownerName: 'Maria Silva',
        propertyAddress: '10422 Laureate Blvd',
        city: 'Lake Nona',
        zipCode: '32827',
        tonnageTenths: 40,
        currentSeer: 12,
        utilityProvider: 'OUC',
      });

      expect(filename).toBe(meta.filename);
      const header = Buffer.from(bytes.slice(0, 5)).toString('ascii');
      expect(header).toBe('%PDF-');

      const loaded = await PDFDocument.load(bytes);
      expect(loaded.getPageCount()).toBe(meta.pages);

      const fields = loaded.getForm().getFields();
      expect(fields.length).toBeGreaterThanOrEqual(8);

      const fieldNames = fields.map((f) => f.getName()).join(' ');
      expect(fieldNames).not.toMatch(FORBIDDEN_TERMS);
      expect(loaded.getTitle() ?? '').not.toMatch(FORBIDDEN_TERMS);
    }
  });
});
