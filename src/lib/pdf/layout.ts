import {
  PDFCheckBox,
  PDFDocument,
  PDFDropdown,
  PDFFont,
  PDFForm,
  PDFPage,
  PDFTextField,
  StandardFonts,
  rgb,
} from 'pdf-lib';
import { formatSafeDispatchPhone } from '@/lib/brand/phone';

export const PDF_COLORS = {
  slate900: rgb(15 / 255, 23 / 255, 42 / 255),
  slate700: rgb(51 / 255, 65 / 255, 85 / 255),
  slate500: rgb(100 / 255, 116 / 255, 139 / 255),
  slate200: rgb(203 / 255, 213 / 255, 225 / 255),
  alabaster: rgb(244 / 255, 247 / 255, 250 / 255),
  fieldFill: rgb(248 / 255, 250 / 255, 252 / 255),
  glacial: rgb(2 / 255, 132 / 255, 199 / 255),
  glacialSoft: rgb(224 / 255, 242 / 255, 254 / 255),
  dispatch: rgb(232 / 255, 115 / 255, 28 / 255),
  dispatchSoft: rgb(255 / 255, 247 / 255, 237 / 255),
  emerald: rgb(5 / 255, 150 / 255, 105 / 255),
  emeraldSoft: rgb(236 / 255, 253 / 255, 245 / 255),
  white: rgb(1, 1, 1),
};

export interface PdfBrandHeader {
  companyName: string;
  tagline: string;
  licenseNumber: string;
  dispatchPhone: string;
  serviceRegion: string;
}

export interface PdfContext {
  doc: PDFDocument;
  form: PDFForm;
  fontRegular: PDFFont;
  fontBold: PDFFont;
  fontMono: PDFFont;
  brand: PdfBrandHeader;
}

/**
 * Strips characters outside printable ASCII so WinAnsi PDF encoding never throws.
 */
export function asciiSafe(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E]/g, ' ');
}

export async function createPdfContext(
  title: string,
  subject: string,
  brand: PdfBrandHeader
): Promise<PdfContext> {
  const doc = await PDFDocument.create();
  doc.setTitle(asciiSafe(title));
  doc.setSubject(asciiSafe(subject));
  doc.setAuthor(asciiSafe(brand.companyName));
  doc.setProducer('Central Florida Climate Craft Document Engine');
  doc.setCreator('orlando-hvac-os');

  const form = doc.getForm();
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontMono = await doc.embedFont(StandardFonts.Courier);

  return { doc, form, fontRegular, fontBold, fontMono, brand };
}

export function addLetterPage(ctx: PdfContext): PDFPage {
  return ctx.doc.addPage([612, 792]); // US Letter 8.5 x 11 in
}

export function drawExecutiveHeader(
  ctx: PdfContext,
  page: PDFPage,
  docBadge: string,
  docTitle: string,
  docSubtitle: string
): number {
  const { width, height } = page.getSize();

  // Deep slate top masthead
  page.drawRectangle({
    x: 0,
    y: height - 92,
    width,
    height: 92,
    color: PDF_COLORS.slate900,
  });

  // Glacial cyan accent strip
  page.drawRectangle({
    x: 0,
    y: height - 96,
    width,
    height: 4,
    color: PDF_COLORS.glacial,
  });

  // Vector brand emblem (fan circle + blades)
  const cx = 48;
  const cy = height - 46;
  page.drawCircle({
    x: cx,
    y: cy,
    size: 18,
    color: PDF_COLORS.glacial,
  });
  page.drawCircle({
    x: cx,
    y: cy,
    size: 13,
    borderColor: PDF_COLORS.white,
    borderWidth: 1.5,
  });
  page.drawCircle({
    x: cx,
    y: cy,
    size: 4,
    color: PDF_COLORS.dispatch,
  });

  page.drawText(asciiSafe(ctx.brand.companyName), {
    x: 78,
    y: height - 38,
    size: 15,
    font: ctx.fontBold,
    color: PDF_COLORS.white,
  });

  page.drawText(asciiSafe(ctx.brand.tagline), {
    x: 78,
    y: height - 54,
    size: 9,
    font: ctx.fontRegular,
    color: rgb(203 / 255, 213 / 255, 225 / 255),
  });

  page.drawText(
    asciiSafe(
      `${ctx.brand.licenseNumber}  |  24/7 Dispatch: ${formatSafeDispatchPhone(ctx.brand.dispatchPhone)}  |  ${ctx.brand.serviceRegion}`
    ),
    {
      x: 78,
      y: height - 72,
      size: 8,
      font: ctx.fontMono,
      color: rgb(148 / 255, 163 / 255, 184 / 255),
    }
  );

  // Right-side badge pill
  const badgeWidth = 152;
  page.drawRectangle({
    x: width - badgeWidth - 32,
    y: height - 58,
    width: badgeWidth,
    height: 26,
    color: PDF_COLORS.glacial,
  });
  page.drawText(asciiSafe(docBadge.toUpperCase()), {
    x: width - badgeWidth - 22,
    y: height - 49,
    size: 8.5,
    font: ctx.fontBold,
    color: PDF_COLORS.white,
  });

  // Document Title Banner below masthead
  const titleY = height - 126;
  page.drawText(asciiSafe(docTitle), {
    x: 36,
    y: titleY,
    size: 16,
    font: ctx.fontBold,
    color: PDF_COLORS.slate900,
  });
  page.drawText(asciiSafe(docSubtitle), {
    x: 36,
    y: titleY - 15,
    size: 9.5,
    font: ctx.fontRegular,
    color: PDF_COLORS.slate700,
  });

  return titleY - 30;
}

export function drawSectionHeading(
  ctx: PdfContext,
  page: PDFPage,
  x: number,
  y: number,
  width: number,
  title: string
): number {
  page.drawRectangle({
    x,
    y: y - 18,
    width,
    height: 20,
    color: PDF_COLORS.alabaster,
    borderColor: PDF_COLORS.slate200,
    borderWidth: 0.75,
  });
  page.drawRectangle({
    x,
    y: y - 18,
    width: 4,
    height: 20,
    color: PDF_COLORS.glacial,
  });
  page.drawText(asciiSafe(title.toUpperCase()), {
    x: x + 10,
    y: y - 11.5,
    size: 8.5,
    font: ctx.fontBold,
    color: PDF_COLORS.slate900,
  });
  return y - 28;
}

export function drawFooter(
  ctx: PdfContext,
  page: PDFPage,
  pageNum: number,
  totalPages: number,
  docCode: string
): void {
  const { width } = page.getSize();
  page.drawLine({
    start: { x: 36, y: 42 },
    end: { x: width - 36, y: 42 },
    thickness: 0.75,
    color: PDF_COLORS.slate200,
  });
  page.drawText(
    asciiSafe(`${ctx.brand.companyName} | Verified Service Documentation (${docCode}) | Fillable Interactive Form`),
    {
      x: 36,
      y: 28,
      size: 7.5,
      font: ctx.fontRegular,
      color: PDF_COLORS.slate500,
    }
  );
  page.drawText(`Page ${pageNum} of ${totalPages}`, {
    x: width - 92,
    y: 28,
    size: 7.5,
    font: ctx.fontBold,
    color: PDF_COLORS.slate700,
  });
}

export function addLabeledTextField(
  ctx: PdfContext,
  page: PDFPage,
  opts: {
    name: string;
    label: string;
    x: number;
    y: number;
    width: number;
    height?: number;
    defaultValue?: string;
    fontSize?: number;
  }
): PDFTextField {
  const h = opts.height ?? 20;
  page.drawText(asciiSafe(opts.label), {
    x: opts.x,
    y: opts.y + h + 3,
    size: 7.5,
    font: ctx.fontBold,
    color: PDF_COLORS.slate700,
  });
  const field = ctx.form.createTextField(opts.name);
  field.addToPage(page, {
    x: opts.x,
    y: opts.y,
    width: opts.width,
    height: h,
    borderColor: PDF_COLORS.slate200,
    borderWidth: 1,
    backgroundColor: PDF_COLORS.fieldFill,
    textColor: PDF_COLORS.slate900,
  });
  field.setFontSize(opts.fontSize ?? 9);
  if (opts.defaultValue !== undefined) {
    field.setText(asciiSafe(opts.defaultValue));
  }
  return field;
}

export function addLabeledMultilineField(
  ctx: PdfContext,
  page: PDFPage,
  opts: {
    name: string;
    label: string;
    x: number;
    y: number;
    width: number;
    height: number;
    defaultValue?: string;
  }
): PDFTextField {
  page.drawText(asciiSafe(opts.label), {
    x: opts.x,
    y: opts.y + opts.height + 3,
    size: 7.5,
    font: ctx.fontBold,
    color: PDF_COLORS.slate700,
  });
  const field = ctx.form.createTextField(opts.name);
  field.enableMultiline();
  field.addToPage(page, {
    x: opts.x,
    y: opts.y,
    width: opts.width,
    height: opts.height,
    borderColor: PDF_COLORS.slate200,
    borderWidth: 1,
    backgroundColor: PDF_COLORS.fieldFill,
    textColor: PDF_COLORS.slate900,
  });
  field.setFontSize(8.5);
  if (opts.defaultValue !== undefined) {
    field.setText(asciiSafe(opts.defaultValue));
  }
  return field;
}

export function addLabeledCheckBox(
  ctx: PdfContext,
  page: PDFPage,
  opts: {
    name: string;
    label: string;
    x: number;
    y: number;
    checked?: boolean;
    size?: number;
  }
): PDFCheckBox {
  const size = opts.size ?? 12;
  const cb = ctx.form.createCheckBox(opts.name);
  if (opts.checked) {
    cb.check();
  }
  cb.addToPage(page, {
    x: opts.x,
    y: opts.y,
    width: size,
    height: size,
    borderColor: PDF_COLORS.glacial,
    borderWidth: 1.25,
    backgroundColor: PDF_COLORS.white,
    textColor: PDF_COLORS.slate900,
  });
  page.drawText(asciiSafe(opts.label), {
    x: opts.x + size + 6,
    y: opts.y + 2.5,
    size: 8.5,
    font: ctx.fontRegular,
    color: PDF_COLORS.slate900,
  });
  return cb;
}

export function addLabeledDropdown(
  ctx: PdfContext,
  page: PDFPage,
  opts: {
    name: string;
    label: string;
    x: number;
    y: number;
    width: number;
    height?: number;
    options: string[];
    defaultValue?: string;
  }
): PDFDropdown {
  const h = opts.height ?? 20;
  page.drawText(asciiSafe(opts.label), {
    x: opts.x,
    y: opts.y + h + 3,
    size: 7.5,
    font: ctx.fontBold,
    color: PDF_COLORS.slate700,
  });
  const dd = ctx.form.createDropdown(opts.name);
  dd.addOptions(opts.options.map(asciiSafe));
  dd.addToPage(page, {
    x: opts.x,
    y: opts.y,
    width: opts.width,
    height: h,
    borderColor: PDF_COLORS.slate200,
    borderWidth: 1,
    backgroundColor: PDF_COLORS.fieldFill,
    textColor: PDF_COLORS.slate900,
  });
  dd.setFontSize(9);
  if (opts.defaultValue) {
    dd.select(asciiSafe(opts.defaultValue));
  }
  return dd;
}
