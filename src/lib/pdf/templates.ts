import { PDFCheckBox, PDFDropdown, PDFTextField, type PDFForm } from 'pdf-lib';
import {
  addLabeledCheckBox,
  addLabeledDropdown,
  addLabeledMultilineField,
  addLabeledTextField,
  addLetterPage,
  asciiSafe,
  createPdfContext,
  drawExecutiveHeader,
  drawFooter,
  drawSectionHeading,
  PDF_COLORS,
  type PdfBrandHeader,
} from './layout';
import {
  buildGoodBetterBestQuotes,
  formatCents,
  type UtilityProvider,
} from '@/lib/finance/money';
import { calculateReplacementEnergyRoi } from '@/lib/finance/roi';
import { getPdfStrings } from './pdf-i18n';
import { formatSafeDispatchPhone } from '@/lib/brand/phone';
import type { UiLang } from '@/lib/i18n/dictionaries';

export type PdfTemplateSlug =
  | 'proposal-quote'
  | 'diagnostic-epa'
  | 'equipment-passport'
  | 'comfort-club'
  | 'operator-playbook';

export interface PdfTemplateMeta {
  slug: PdfTemplateSlug;
  filename: string;
  title: string;
  subtitle: string;
  pages: number;
  interactiveFieldsSummary: string;
}

export const PDF_TEMPLATE_CATALOG: PdfTemplateMeta[] = [
  {
    slug: 'proposal-quote',
    filename: '01-Good-Better-Best-Proposal-and-Rebate-Worksheet.pdf',
    title: 'Good / Better / Best HVAC Proposal & Rebate Worksheet',
    subtitle:
      'Interactive 2-page homeowner proposal pre-calculated with 30% Federal 25C tax credits, OUC/Duke/KUA rebates, Orlando 3,360-CDD kWh savings, and signature approval.',
    pages: 2,
    interactiveFieldsSummary: '28+ fillable text, dropdown, checkbox & signature fields',
  },
  {
    slug: 'diagnostic-epa',
    filename: '02-Field-Diagnostic-and-EPA-2026-Refrigerant-Report.pdf',
    title: 'Field Diagnostic & EPA 2026 Refrigerant Compliance Report',
    subtitle:
      '2-page mechanical telemetry sheet covering superheat, subcooling, delta-T, static pressure, capacitor health, 2026 A2L safety checks, and EPA Section 608 recovery/charge logs.',
    pages: 2,
    interactiveFieldsSummary: '32+ fillable telemetry, dropdown, safety & EPA 608 fields',
  },
  {
    slug: 'equipment-passport',
    filename: '03-Equipment-Health-Passport-and-Warranty-Certificate.pdf',
    title: 'Equipment Health Passport & Warranty Certificate',
    subtitle:
      'Executive 1-page homeowner equipment record with model/serial specs, filter dimensions, NFC tap URL, 6-visit maintenance log table, and protection coverage.',
    pages: 1,
    interactiveFieldsSummary: '30+ fillable equipment spec, log table & warranty fields',
  },
  {
    slug: 'comfort-club',
    filename: '04-Comfort-Club-Preventive-Maintenance-Agreement.pdf',
    title: 'Comfort Club Preventive Maintenance Agreement',
    subtitle:
      '1-page membership enrollment & 12-point bi-annual precision tune-up checklist with filter delivery scheduling and heatwave priority dispatch terms.',
    pages: 1,
    interactiveFieldsSummary: '24+ fillable plan tier, 12-point checklist & authorization fields',
  },
  {
    slug: 'operator-playbook',
    filename: '05-HVAC-Operator-Launch-Playbook-and-Setup-Checklist.pdf',
    title: 'HVAC Operator Launch Playbook & Setup Workbook',
    subtitle:
      '2-page deployment & onboarding workbook for Brand Studio, Telnyx 24/7 dispatch, Stripe/Financing Vault, NFC/QR stickers, and Google Play release.',
    pages: 2,
    interactiveFieldsSummary: '26+ fillable operator readiness checkboxes & status fields',
  },
];

export interface PdfGenerationOptions {
  brand: PdfBrandHeader;
  lang?: UiLang;
  aiAutofill?: boolean;
  homeownerName?: string;
  propertyAddress?: string;
  city?: string;
  zipCode?: string;
  phone?: string;
  tonnageTenths?: number;
  currentSeer?: number;
  utilityProvider?: UtilityProvider;
  symptomCode?: string;
  comfortClubMember?: boolean;
  unitLabel?: string;
  modelNumber?: string;
  serialNumber?: string;
  refrigerantType?: string;
  filterSize?: string;
  techName?: string;
  epaCertNumber?: string;
  baseUrl?: string;
}

function applyAiAutofillToForm(form: PDFForm, options: PdfGenerationOptions): void {
  const tr = getPdfStrings(options.lang);
  const d = tr.aiDefaults;
  const today = new Date().toISOString().slice(0, 10);
  const homeowner = options.homeownerName?.trim() || d.homeownerName;
  const address = options.propertyAddress?.trim() || d.propertyAddress;
  const phone = options.phone?.trim() || d.phone;
  const tech = options.techName?.trim() || d.techName;
  const epaCert = options.epaCertNumber?.trim() || d.epaCert;
  const model = options.modelNumber?.trim() || d.modelNumber;
  const serial = options.serialNumber?.trim() || d.serialNumber;

  const defaultsByName: Record<string, string> = {
    prop_homeowner_name: homeowner,
    prop_phone: phone,
    prop_address: address,
    proposed_install_date: today,
    prop_scope_notes: d.propScopeNotes,
    sig_homeowner: `${homeowner} (${d.signaturePlaceholder})`,
    sig_homeowner_date: today,
    sig_tech_name: `${tech} (${options.brand.licenseNumber})`,
    diag_homeowner: homeowner,
    diag_address: address,
    diag_unit_model: model,
    diag_unit_serial: serial,
    diag_tech_name: tech,
    diag_epa_cert: epaCert,
    tel_superheat: '11.8 F',
    tel_subcooling: '10.4 F',
    tel_supply_temp: '54.2 F',
    tel_return_temp: '74.3 F',
    tel_delta_t: '20.1 F',
    tel_static: '0.48 IWC',
    tel_capacitor: '44.6 / 5.0 uF',
    tel_amps: '14.2 A',
    epa_ounces: '0 (Verified Balanced)',
    epa_cylinder_serial: 'R454B-FL-8824',
    diag_findings: d.diagFindings,
    diag_recommendations: d.diagRecommendations,
    diag_sig_tech: tech,
    diag_sig_customer: homeowner,
    diag_sig_time: '14:35 EST',
    pass_model: model,
    pass_serial: serial,
    pass_install_date: today,
    pass_warranty_exp: '2036-12-31',
    pass_property: `${address}, ${options.city ?? 'Lake Nona'}, FL ${options.zipCode ?? '32827'}`,
    club_member_name: homeowner,
    club_phone: phone,
    club_address: `${address}, ${options.city ?? 'Lake Nona'}, FL ${options.zipCode ?? '32827'}`,
    club_spring_visit: 'March 15 - April 30',
    club_fall_visit: 'October 1 - November 15',
    club_signature: `${homeowner} (${d.signaturePlaceholder})`,
    club_rep: tech,
    op_unit_stickers: '25',
    op_van_stickers: '6',
    op_promo_signs: '10',
    op_notes: `${options.brand.companyName} (${options.brand.licenseNumber}) AI Onboarding Verified: EN/ES/PT, Telnyx 24/7, Email/Social Approval Queue, and Android TWA ready.`,
    op_owner_sign: `${options.brand.companyName} Dispatch Owner`,
    op_go_live_date: today,
  };

  for (let row = 0; row < 5; row += 1) {
    defaultsByName[`log_date_${row}`] = `202${6 - Math.floor(row / 2)}-${row % 2 === 0 ? '04' : '10'}-15`;
    defaultsByName[`log_tech_${row}`] = tech.split(' ')[0] || 'Master Tech';
    defaultsByName[`log_work_${row}`] = d.logWorkPerformed[row] ?? d.logWorkPerformed[0];
    defaultsByName[`log_specs_${row}`] = 'DT 20.1F / 0.48 IWC';
  }

  for (const field of form.getFields()) {
    const name = field.getName();
    if (field instanceof PDFTextField) {
      const current = field.getText()?.trim() ?? '';
      if ((!current || current === '0') && defaultsByName[name]) {
        field.setText(asciiSafe(defaultsByName[name]));
      }
    } else if (field instanceof PDFCheckBox) {
      field.check();
    } else if (field instanceof PDFDropdown && name === 'club_language') {
      try {
        field.select(d.preferredLangLabel);
      } catch {
        // Keep existing dropdown default if option label differs
      }
    }
  }
}

export async function generateFillablePdf(
  slug: PdfTemplateSlug,
  options: PdfGenerationOptions
): Promise<{ bytes: Uint8Array; filename: string }> {
  const meta = PDF_TEMPLATE_CATALOG.find((m) => m.slug === slug);
  if (!meta) {
    throw new Error(`Unknown PDF template slug: ${slug}`);
  }

  const tr = getPdfStrings(options.lang);
  const localizedFilename = tr.docSuffix
    ? meta.filename.replace(/\.pdf$/i, `${tr.docSuffix}.pdf`)
    : meta.filename;

  switch (slug) {
    case 'proposal-quote':
      return { bytes: await buildProposalQuotePdf(options), filename: localizedFilename };
    case 'diagnostic-epa':
      return { bytes: await buildDiagnosticEpaPdf(options), filename: localizedFilename };
    case 'equipment-passport':
      return { bytes: await buildEquipmentPassportPdf(options), filename: localizedFilename };
    case 'comfort-club':
      return { bytes: await buildComfortClubPdf(options), filename: localizedFilename };
    case 'operator-playbook':
      return { bytes: await buildOperatorPlaybookPdf(options), filename: localizedFilename };
  }
}

async function buildProposalQuotePdf(options: PdfGenerationOptions): Promise<Uint8Array> {
  const tr = getPdfStrings(options.lang);
  const ctx = await createPdfContext(
    tr.proposal.metaTitle,
    tr.proposal.metaSubject,
    options.brand
  );

  const tonnageTenths = options.tonnageTenths ?? 35;
  const currentSeer = options.currentSeer ?? 12;
  const utility = options.utilityProvider ?? 'OUC';
  const symptomCode = options.symptomCode ?? 'no_cool';
  const comfortClub = Boolean(options.comfortClubMember);

  const quotes = buildGoodBetterBestQuotes({
    tonnageTenths,
    unitAgeYears: 12,
    symptomCode,
    utilityProvider: utility,
    comfortClubMember: comfortClub,
  });
  const [good, better, best] = quotes;
  const roi = calculateReplacementEnergyRoi({
    tonnageTenths,
    currentSeer,
    newSeer2Tenths: 185,
    utilityProvider: utility,
    monthlyFinancingCents: best.monthlyFinancingCents,
  });

  // PAGE 1
  const p1 = addLetterPage(ctx);
  let y = drawExecutiveHeader(
    ctx,
    p1,
    tr.proposal.p1Badge,
    tr.proposal.p1Title,
    tr.proposal.p1Subtitle
  );

  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.proposal.s1);
  addLabeledTextField(ctx, p1, {
    name: 'prop_homeowner_name',
    label: 'Homeowner / Contact Name',
    x: 36,
    y: y - 24,
    width: 175,
    defaultValue: options.homeownerName ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'prop_phone',
    label: 'Mobile Phone',
    x: 221,
    y: y - 24,
    width: 145,
    defaultValue: options.phone ?? '',
  });
  addLabeledDropdown(ctx, p1, {
    name: 'prop_utility',
    label: 'Electric Utility Provider',
    x: 376,
    y: y - 24,
    width: 200,
    options: ['OUC', 'Duke', 'KUA'],
    defaultValue: utility,
  });

  y -= 48;
  addLabeledTextField(ctx, p1, {
    name: 'prop_address',
    label: 'Property Street Address',
    x: 36,
    y: y - 24,
    width: 255,
    defaultValue: options.propertyAddress ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'prop_city_zip',
    label: 'City & ZIP Code',
    x: 301,
    y: y - 24,
    width: 135,
    defaultValue: `${options.city ?? 'Lake Nona'}, FL ${options.zipCode ?? '32827'}`,
  });
  addLabeledTextField(ctx, p1, {
    name: 'prop_tonnage_seer',
    label: 'Capacity / Current SEER',
    x: 446,
    y: y - 24,
    width: 130,
    defaultValue: `${(tonnageTenths / 10).toFixed(1)} Ton / ${currentSeer} SEER`,
  });

  y -= 52;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.proposal.s2);

  const tiers = [
    { q: good, x: 36, accent: PDF_COLORS.slate700, tag: tr.proposal.optionTags[0] },
    { q: better, x: 220, accent: PDF_COLORS.dispatch, tag: tr.proposal.optionTags[1] },
    { q: best, x: 404, accent: PDF_COLORS.glacial, tag: tr.proposal.optionTags[2] },
  ];

  for (const item of tiers) {
    const cardW = 172;
    const cardH = 264;
    const cardBottom = y - cardH;

    p1.drawRectangle({
      x: item.x,
      y: cardBottom,
      width: cardW,
      height: cardH,
      color: PDF_COLORS.white,
      borderColor: item.accent,
      borderWidth: 1.25,
    });
    p1.drawRectangle({
      x: item.x,
      y: y - 24,
      width: cardW,
      height: 24,
      color: item.accent,
    });
    p1.drawText(item.tag, {
      x: item.x + 10,
      y: y - 16,
      size: 8.5,
      font: ctx.fontBold,
      color: PDF_COLORS.white,
    });
    p1.drawText(asciiSafe(item.q.title), {
      x: item.x + 10,
      y: y - 40,
      size: 9.5,
      font: ctx.fontBold,
      color: PDF_COLORS.slate900,
    });
    p1.drawText(asciiSafe(`${item.q.warrantyYears}-Year Protection`), {
      x: item.x + 10,
      y: y - 53,
      size: 8,
      font: ctx.fontMono,
      color: PDF_COLORS.slate500,
    });

    addLabeledTextField(ctx, p1, {
      name: `quote_${item.q.tier}_base`,
      label: 'System / Repair Base',
      x: item.x + 10,
      y: y - 84,
      width: 152,
      height: 17,
      defaultValue: formatCents(item.q.basePriceCents),
    });
    addLabeledTextField(ctx, p1, {
      name: `quote_${item.q.tier}_tax`,
      label: 'FL Sales Tax (6.5%)',
      x: item.x + 10,
      y: y - 118,
      width: 152,
      height: 17,
      defaultValue: formatCents(item.q.taxCents),
    });
    addLabeledTextField(ctx, p1, {
      name: `quote_${item.q.tier}_incentives`,
      label: 'Tax Credit + Rebates',
      x: item.x + 10,
      y: y - 152,
      width: 152,
      height: 17,
      defaultValue: `-${formatCents(
        item.q.federalCreditCents + item.q.utilityRebateCents + item.q.manufacturerRebateCents
      )}`,
    });
    addLabeledTextField(ctx, p1, {
      name: `quote_${item.q.tier}_net`,
      label: 'NET HOMEOWNER TOTAL',
      x: item.x + 10,
      y: y - 188,
      width: 152,
      height: 19,
      defaultValue: formatCents(item.q.netPriceCents),
      fontSize: 10,
    });
    addLabeledTextField(ctx, p1, {
      name: `quote_${item.q.tier}_monthly`,
      label: `Est. Monthly (${item.q.termMonths} mos)`,
      x: item.x + 10,
      y: y - 224,
      width: 152,
      height: 17,
      defaultValue: `${formatCents(item.q.monthlyFinancingCents)}/mo`,
    });
    addLabeledCheckBox(ctx, p1, {
      name: `select_${item.q.tier}`,
      label: `Select ${item.q.tier.toUpperCase()}`,
      x: item.x + 10,
      y: y - 252,
    });
  }

  y -= 280;
  // Energy ROI Strip
  p1.drawRectangle({
    x: 36,
    y: y - 62,
    width: 540,
    height: 62,
    color: PDF_COLORS.emeraldSoft,
    borderColor: PDF_COLORS.emerald,
    borderWidth: 1,
  });
  p1.drawText(
    asciiSafe(
      `ORLANDO 3,360-CDD ENERGY ROI (${currentSeer} SEER -> 18.5 SEER2 ON ${utility}):`
    ),
    { x: 46, y: y - 18, size: 9, font: ctx.fontBold, color: PDF_COLORS.slate900 }
  );
  p1.drawText(
    asciiSafe(
      `Annual Power Savings: ${formatCents(roi.annualSavingsCents)}/yr   |   5-Year Savings: ${formatCents(
        roi.fiveYearSavingsCents
      )}   |   10-Year Savings: ${formatCents(roi.tenYearSavingsCents)}`
    ),
    { x: 46, y: y - 35, size: 8.5, font: ctx.fontMono, color: PDF_COLORS.slate900 }
  );
  p1.drawText(
    asciiSafe(
      `Monthly Power Offset: -${formatCents(roi.monthlyEnergyOffsetCents)}/mo   |   Effective Net Monthly After Offset: ${formatCents(
        roi.effectiveNetMonthlyCents
      )}/mo`
    ),
    { x: 46, y: y - 50, size: 8.5, font: ctx.fontMono, color: PDF_COLORS.emerald }
  );

  drawFooter(ctx, p1, 1, 2, 'PROP-2026');

  // PAGE 2
  const p2 = addLetterPage(ctx);
  let y2 = drawExecutiveHeader(
    ctx,
    p2,
    tr.proposal.p2Badge,
    tr.proposal.p2Title,
    tr.proposal.p2Subtitle
  );

  y2 = drawSectionHeading(ctx, p2, 36, y2, 540, tr.proposal.s3);
  addLabeledTextField(ctx, p2, {
    name: 'inc_federal_25c',
    label: '30% Federal IRA 25C Tax Credit (Capped $2,000)',
    x: 36,
    y: y2 - 24,
    width: 172,
    defaultValue: formatCents(best.federalCreditCents),
  });
  addLabeledTextField(ctx, p2, {
    name: 'inc_utility_rebate',
    label: `${utility} Heat Pump Rebate`,
    x: 220,
    y: y2 - 24,
    width: 172,
    defaultValue: formatCents(best.utilityRebateCents),
  });
  addLabeledTextField(ctx, p2, {
    name: 'inc_mfg_rebate',
    label: 'Manufacturer Seasonal Rebate',
    x: 404,
    y: y2 - 24,
    width: 172,
    defaultValue: formatCents(best.manufacturerRebateCents),
  });

  y2 -= 52;
  addLabeledCheckBox(ctx, p2, {
    name: 'chk_hurricane_pad',
    label: 'Florida Building Code Hurricane Pad & Tie-Down Brackets Included',
    x: 36,
    y: y2,
    checked: true,
  });
  addLabeledCheckBox(ctx, p2, {
    name: 'chk_surge_protector',
    label: 'Dedicated HVAC Lightning & Voltage Surge Protector',
    x: 36,
    y: y2 - 22,
    checked: true,
  });
  addLabeledCheckBox(ctx, p2, {
    name: 'chk_a2l_r454b',
    label: '2026 EPA R-454B A2L Mitigation Sensor & Float Switch Safety Kit',
    x: 36,
    y: y2 - 44,
    checked: true,
  });
  addLabeledCheckBox(ctx, p2, {
    name: 'chk_comfort_club',
    label: 'Enroll in Comfort Club Bi-Annual Tune-Ups (-15% Repair Savings)',
    x: 36,
    y: y2 - 66,
    checked: comfortClub,
  });

  y2 -= 96;
  y2 = drawSectionHeading(ctx, p2, 36, y2, 540, tr.proposal.s4);
  addLabeledDropdown(ctx, p2, {
    name: 'payment_method',
    label: 'Preferred Payment / Financing Option',
    x: 36,
    y: y2 - 24,
    width: 260,
    options: [
      'Monthly Consumer Financing Plan',
      'Credit / Debit Card Upon Completion',
      'ACH / Check Upon Completion',
    ],
    defaultValue: 'Monthly Consumer Financing Plan',
  });
  addLabeledTextField(ctx, p2, {
    name: 'proposed_install_date',
    label: 'Requested Service / Install Date',
    x: 316,
    y: y2 - 24,
    width: 260,
    defaultValue: '',
  });

  y2 -= 54;
  addLabeledMultilineField(ctx, p2, {
    name: 'prop_scope_notes',
    label: 'Technician Findings & Custom Installation Notes',
    x: 36,
    y: y2 - 90,
    width: 540,
    height: 85,
    defaultValue: 'Verified airflow static pressure, plenum seal condition, and condensate float safety circuit.',
  });

  y2 -= 120;
  y2 = drawSectionHeading(ctx, p2, 36, y2, 540, tr.proposal.s5);
  addLabeledTextField(ctx, p2, {
    name: 'sig_homeowner',
    label: 'Homeowner Signature / Typed Full Name',
    x: 36,
    y: y2 - 26,
    width: 260,
    height: 24,
  });
  addLabeledTextField(ctx, p2, {
    name: 'sig_homeowner_date',
    label: 'Approval Date',
    x: 316,
    y: y2 - 26,
    width: 110,
    height: 24,
  });
  addLabeledTextField(ctx, p2, {
    name: 'sig_tech_name',
    label: 'Evaluating Technician & FL License',
    x: 436,
    y: y2 - 26,
    width: 140,
    height: 24,
    defaultValue: options.techName ?? options.brand.licenseNumber,
  });

  if (options.aiAutofill) {
    applyAiAutofillToForm(ctx.form, options);
  }
  drawFooter(ctx, p2, 2, 2, 'PROP-2026');
  return ctx.doc.save();
}

async function buildDiagnosticEpaPdf(options: PdfGenerationOptions): Promise<Uint8Array> {
  const tr = getPdfStrings(options.lang);
  const ctx = await createPdfContext(
    tr.diagnostic.metaTitle,
    tr.diagnostic.metaSubject,
    options.brand
  );

  // PAGE 1
  const p1 = addLetterPage(ctx);
  let y = drawExecutiveHeader(
    ctx,
    p1,
    tr.diagnostic.p1Badge,
    tr.diagnostic.p1Title,
    tr.diagnostic.p1Subtitle
  );

  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.diagnostic.s1);
  addLabeledTextField(ctx, p1, {
    name: 'diag_homeowner',
    label: 'Homeowner / Property Name',
    x: 36,
    y: y - 24,
    width: 190,
    defaultValue: options.homeownerName ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'diag_address',
    label: 'Service Address',
    x: 236,
    y: y - 24,
    width: 200,
    defaultValue: options.propertyAddress ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'diag_date',
    label: 'Service Date',
    x: 446,
    y: y - 24,
    width: 130,
    defaultValue: new Date().toISOString().slice(0, 10),
  });

  y -= 48;
  addLabeledTextField(ctx, p1, {
    name: 'diag_unit_model',
    label: 'Model Number',
    x: 36,
    y: y - 24,
    width: 140,
    defaultValue: options.modelNumber ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'diag_unit_serial',
    label: 'Serial Number',
    x: 186,
    y: y - 24,
    width: 140,
    defaultValue: options.serialNumber ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'diag_tech_name',
    label: 'Lead Technician',
    x: 336,
    y: y - 24,
    width: 120,
    defaultValue: options.techName ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'diag_epa_cert',
    label: 'EPA 608 Cert #',
    x: 466,
    y: y - 24,
    width: 110,
    defaultValue: options.epaCertNumber ?? '',
  });

  y -= 52;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.diagnostic.s2);

  const metrics = [
    { name: 'tel_superheat', label: 'Superheat (F)', def: '' },
    { name: 'tel_subcooling', label: 'Subcooling (F)', def: '' },
    { name: 'tel_supply_temp', label: 'Supply Air (F)', def: '' },
    { name: 'tel_return_temp', label: 'Return Air (F)', def: '' },
    { name: 'tel_delta_t', label: 'Delta-T Split (F)', def: '' },
    { name: 'tel_static_iwc', label: 'Total Static (IWC)', def: '' },
    { name: 'tel_suction_psi', label: 'Suction Line (PSI)', def: '' },
    { name: 'tel_liquid_psi', label: 'Liquid Line (PSI)', def: '' },
    { name: 'tel_cap_rated', label: 'Cap Rated (uF)', def: '' },
    { name: 'tel_cap_measured', label: 'Cap Measured (uF)', def: '' },
    { name: 'tel_comp_rla', label: 'Compressor Amps', def: '' },
    { name: 'tel_blower_amps', label: 'Blower Motor Amps', def: '' },
  ];

  metrics.forEach((m, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    addLabeledTextField(ctx, p1, {
      name: m.name,
      label: m.label,
      x: 36 + col * 137,
      y: y - 24 - row * 42,
      width: 128,
      defaultValue: m.def,
    });
  });

  y -= 152;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.diagnostic.s3);
  addLabeledCheckBox(ctx, p1, {
    name: 'chk_float_switch',
    label: 'Primary & Auxiliary Condensate Float Switches Tested & Functional',
    x: 36,
    y: y - 16,
    checked: true,
  });
  addLabeledCheckBox(ctx, p1, {
    name: 'chk_drain_flushed',
    label: 'PVC Condensate Drain Line Vacuumed, Flushed & Pan Treated',
    x: 36,
    y: y - 38,
    checked: true,
  });
  addLabeledCheckBox(ctx, p1, {
    name: 'chk_filter_clean',
    label: 'Air Filter Inspected / Replaced & Return Grille Sealed',
    x: 36,
    y: y - 60,
  });
  addLabeledCheckBox(ctx, p1, {
    name: 'chk_surge_ok',
    label: 'Outdoor Condenser Surge Protector & Disconnect Verified',
    x: 36,
    y: y - 82,
  });
  addLabeledCheckBox(ctx, p1, {
    name: 'chk_contactor_clean',
    label: 'Contactor Points, Wiring Harness & Hurricane Tie-Downs Secure',
    x: 36,
    y: y - 104,
  });

  drawFooter(ctx, p1, 1, 2, 'DIAG-EPA-2026');

  // PAGE 2
  const p2 = addLetterPage(ctx);
  let y2 = drawExecutiveHeader(
    ctx,
    p2,
    tr.diagnostic.p2Badge,
    tr.diagnostic.p2Title,
    tr.diagnostic.p2Subtitle
  );

  y2 = drawSectionHeading(ctx, p2, 36, y2, 540, tr.diagnostic.s4);
  addLabeledDropdown(ctx, p2, {
    name: 'epa_refrigerant_type',
    label: 'Refrigerant Type',
    x: 36,
    y: y2 - 24,
    width: 130,
    options: ['R-454B', 'R-32', 'R-410A', 'R-22'],
    defaultValue: options.refrigerantType ?? 'R-454B',
  });
  addLabeledDropdown(ctx, p2, {
    name: 'epa_action_type',
    label: 'Service Action',
    x: 176,
    y: y2 - 24,
    width: 135,
    options: ['Charged', 'Recovered', 'Leak Check Only', 'Nitrogen Pressure Test'],
    defaultValue: 'Leak Check Only',
  });
  addLabeledTextField(ctx, p2, {
    name: 'epa_ounces',
    label: 'Amount (Ounces)',
    x: 321,
    y: y2 - 24,
    width: 105,
    defaultValue: '0',
  });
  addLabeledTextField(ctx, p2, {
    name: 'epa_cylinder_serial',
    label: 'Cylinder Serial #',
    x: 436,
    y: y2 - 24,
    width: 140,
    defaultValue: '',
  });

  y2 -= 54;
  addLabeledCheckBox(ctx, p2, {
    name: 'epa_a2l_rds_ok',
    label: '2026 A2L Refrigerant Detection System (RDS) Sensor & Blower Mitigation Verified',
    x: 36,
    y: y2,
    checked: true,
  });
  addLabeledCheckBox(ctx, p2, {
    name: 'epa_electronic_leak',
    label: 'Electronic Leak Check Completed at TXV, Flare Joints & Coil Stubs (No Leak Found)',
    x: 36,
    y: y2 - 22,
  });

  y2 -= 54;
  y2 = drawSectionHeading(ctx, p2, 36, y2, 540, tr.diagnostic.s5);
  addLabeledMultilineField(ctx, p2, {
    name: 'diag_findings',
    label: 'Detailed Mechanical Observations & Corrective Actions',
    x: 36,
    y: y2 - 140,
    width: 540,
    height: 135,
  });

  y2 -= 165;
  addLabeledMultilineField(ctx, p2, {
    name: 'diag_recommendations',
    label: 'Preventive / Longevity Recommendations for Homeowner',
    x: 36,
    y: y2 - 90,
    width: 540,
    height: 85,
  });

  y2 -= 120;
  y2 = drawSectionHeading(ctx, p2, 36, y2, 540, tr.diagnostic.s6);
  addLabeledTextField(ctx, p2, {
    name: 'diag_sig_tech',
    label: 'Technician Signature',
    x: 36,
    y: y2 - 26,
    width: 220,
    height: 24,
  });
  addLabeledTextField(ctx, p2, {
    name: 'diag_sig_customer',
    label: 'Homeowner Signature',
    x: 270,
    y: y2 - 26,
    width: 200,
    height: 24,
  });
  addLabeledTextField(ctx, p2, {
    name: 'diag_sig_time',
    label: 'Completion Time',
    x: 484,
    y: y2 - 26,
    width: 92,
    height: 24,
  });

  if (options.aiAutofill) {
    applyAiAutofillToForm(ctx.form, options);
  }
  drawFooter(ctx, p2, 2, 2, 'DIAG-EPA-2026');
  return ctx.doc.save();
}

async function buildEquipmentPassportPdf(options: PdfGenerationOptions): Promise<Uint8Array> {
  const tr = getPdfStrings(options.lang);
  const ctx = await createPdfContext(
    tr.passport.metaTitle,
    tr.passport.metaSubject,
    options.brand
  );

  const p1 = addLetterPage(ctx);
  let y = drawExecutiveHeader(
    ctx,
    p1,
    tr.passport.p1Badge,
    tr.passport.p1Title,
    tr.passport.p1Subtitle
  );

  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.passport.s1);
  const specs = [
    { name: 'pass_unit_label', label: 'Unit Location / Label', def: options.unitLabel ?? 'Main Home Split Heat Pump' },
    { name: 'pass_manufacturer', label: 'Manufacturer / Brand', def: 'Carrier / Trane / Bosch' },
    { name: 'pass_model', label: 'Model Number', def: options.modelNumber ?? '' },
    { name: 'pass_serial', label: 'Serial Number', def: options.serialNumber ?? '' },
    { name: 'pass_tonnage', label: 'Cooling Capacity (Tons)', def: options.tonnageTenths ? `${(options.tonnageTenths / 10).toFixed(1)} Tons` : '3.5 Tons' },
    { name: 'pass_seer2', label: 'Efficiency Rating (SEER2)', def: '18.5 SEER2' },
    { name: 'pass_refrigerant', label: 'Refrigerant Type', def: options.refrigerantType ?? 'R-454B' },
    { name: 'pass_filter', label: 'Exact Air Filter Size', def: options.filterSize ?? '20x25x4 MERV-13' },
    { name: 'pass_install_date', label: 'Installation Date', def: '' },
    { name: 'pass_warranty_exp', label: 'Warranty Expiration', def: '' },
    { name: 'pass_nfc_url', label: 'NFC Tap-and-Go Passport URL', def: `${options.baseUrl ?? 'https://app.climatecraftfl.com'}/tap/unit/UNIT-CLIMATE-01` },
    { name: 'pass_property', label: 'Protected Property Address', def: options.propertyAddress ?? '' },
  ];

  specs.forEach((s, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    addLabeledTextField(ctx, p1, {
      name: s.name,
      label: s.label,
      x: 36 + col * 276,
      y: y - 24 - row * 38,
      width: 264,
      defaultValue: s.def,
    });
  });

  y -= 242;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.passport.s2);

  for (let row = 0; row < 5; row += 1) {
    const ry = y - 22 - row * 32;
    addLabeledTextField(ctx, p1, {
      name: `log_date_${row}`,
      label: row === 0 ? 'Date' : '',
      x: 36,
      y: ry,
      width: 82,
      height: 18,
    });
    addLabeledTextField(ctx, p1, {
      name: `log_tech_${row}`,
      label: row === 0 ? 'Technician' : '',
      x: 124,
      y: ry,
      width: 110,
      height: 18,
    });
    addLabeledTextField(ctx, p1, {
      name: `log_delta_${row}`,
      label: row === 0 ? 'Delta-T / SH / SC' : '',
      x: 240,
      y: ry,
      width: 115,
      height: 18,
    });
    addLabeledTextField(ctx, p1, {
      name: `log_notes_${row}`,
      label: row === 0 ? 'Service Performed & Filter Changed' : '',
      x: 361,
      y: ry,
      width: 215,
      height: 18,
    });
  }

  y -= 194;
  p1.drawRectangle({
    x: 36,
    y: y - 54,
    width: 540,
    height: 54,
    color: PDF_COLORS.glacialSoft,
    borderColor: PDF_COLORS.glacial,
    borderWidth: 1,
  });
  p1.drawText('INSTANT NO-COOL DISPATCH & TRANSFERABLE HOMEOWNER RECORD', {
    x: 46,
    y: y - 18,
    size: 9,
    font: ctx.fontBold,
    color: PDF_COLORS.slate900,
  });
  p1.drawText(
    asciiSafe(
      `Tap the NFC sticker on your air handler or call ${formatSafeDispatchPhone(options.brand.dispatchPhone)} for 24/7 priority service.`
    ),
    { x: 46, y: y - 35, size: 8.5, font: ctx.fontRegular, color: PDF_COLORS.slate700 }
  );

  if (options.aiAutofill) {
    applyAiAutofillToForm(ctx.form, options);
  }
  drawFooter(ctx, p1, 1, 1, 'PASS-2026');
  return ctx.doc.save();
}

async function buildComfortClubPdf(options: PdfGenerationOptions): Promise<Uint8Array> {
  const tr = getPdfStrings(options.lang);
  const ctx = await createPdfContext(
    tr.comfortClub.metaTitle,
    tr.comfortClub.metaSubject,
    options.brand
  );

  const p1 = addLetterPage(ctx);
  let y = drawExecutiveHeader(
    ctx,
    p1,
    tr.comfortClub.p1Badge,
    tr.comfortClub.p1Title,
    tr.comfortClub.p1Subtitle
  );

  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.comfortClub.s1);
  addLabeledTextField(ctx, p1, {
    name: 'club_member_name',
    label: 'Member Full Name',
    x: 36,
    y: y - 24,
    width: 185,
    defaultValue: options.homeownerName ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'club_phone',
    label: 'SMS / Dispatch Phone',
    x: 231,
    y: y - 24,
    width: 155,
    defaultValue: options.phone ?? '',
  });
  addLabeledTextField(ctx, p1, {
    name: 'club_filter_size',
    label: 'Filter Size & MERV',
    x: 396,
    y: y - 24,
    width: 180,
    defaultValue: options.filterSize ?? '20x25x1 MERV-11',
  });

  y -= 48;
  addLabeledTextField(ctx, p1, {
    name: 'club_address',
    label: 'Service Address (Orange / Osceola / Seminole)',
    x: 36,
    y: y - 24,
    width: 340,
    defaultValue: options.propertyAddress ?? '',
  });
  addLabeledDropdown(ctx, p1, {
    name: 'club_language',
    label: 'Preferred Language',
    x: 386,
    y: y - 24,
    width: 190,
    options: ['English', 'Spanish (Espanol)', 'Portuguese (Portugues)'],
    defaultValue: 'English',
  });

  y -= 54;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.comfortClub.s2);
  addLabeledCheckBox(ctx, p1, {
    name: 'club_tier_essential',
    label: 'Essential Care ($19.00/mo) - 2 Precision Tune-Ups/Yr + 15% Repair Savings + Filter Alerts',
    x: 36,
    y: y - 16,
  });
  addLabeledCheckBox(ctx, p1, {
    name: 'club_tier_priority',
    label: 'Priority Heatwave Plus ($29.00/mo) - Priority 90F+ Emergency Slots + Bio-Drain & Filter Delivery',
    x: 36,
    y: y - 38,
    checked: true,
  });

  y -= 66;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.comfortClub.s3);
  const checks = [
    'Superheat & subcooling charge verification',
    'Supply / return delta-T measurement',
    'Dual-run capacitor microfarad load test',
    'Condensate drain vacuum flush & bio-tab',
    'SS1/SS2 float safety switch trip verification',
    'Blower wheel & evaporator coil inspection',
    'Outdoor condenser coil chemical wash',
    'Total external static pressure (IWC)',
    'Compressor & fan motor amp draw check',
    'Contactor & 24V thermostat calibration',
    'Surge protector & hurricane tie-down audit',
    'Equipment Health Passport digital update',
  ];

  checks.forEach((label, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    addLabeledCheckBox(ctx, p1, {
      name: `club_chk_${idx}`,
      label,
      x: 36 + col * 274,
      y: y - 16 - row * 22,
      checked: true,
    });
  });

  y -= 160;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.comfortClub.s4);
  addLabeledTextField(ctx, p1, {
    name: 'club_spring_visit',
    label: 'Spring Pre-Heatwave Window',
    x: 36,
    y: y - 24,
    width: 170,
  });
  addLabeledTextField(ctx, p1, {
    name: 'club_fall_visit',
    label: 'Fall Humidity Check Window',
    x: 216,
    y: y - 24,
    width: 170,
  });
  addLabeledTextField(ctx, p1, {
    name: 'club_effective_date',
    label: 'Agreement Start Date',
    x: 396,
    y: y - 24,
    width: 180,
    defaultValue: new Date().toISOString().slice(0, 10),
  });

  y -= 54;
  addLabeledTextField(ctx, p1, {
    name: 'club_signature',
    label: 'Member Signature / Electronic Acceptance',
    x: 36,
    y: y - 26,
    width: 340,
    height: 24,
  });
  addLabeledTextField(ctx, p1, {
    name: 'club_rep',
    label: 'Enrolling Specialist',
    x: 386,
    y: y - 26,
    width: 190,
    height: 24,
  });

  if (options.aiAutofill) {
    applyAiAutofillToForm(ctx.form, options);
  }
  drawFooter(ctx, p1, 1, 1, 'CLUB-2026');
  return ctx.doc.save();
}

async function buildOperatorPlaybookPdf(options: PdfGenerationOptions): Promise<Uint8Array> {
  const tr = getPdfStrings(options.lang);
  const ctx = await createPdfContext(
    tr.operatorPlaybook.metaTitle,
    tr.operatorPlaybook.metaSubject,
    options.brand
  );

  // PAGE 1
  const p1 = addLetterPage(ctx);
  let y = drawExecutiveHeader(
    ctx,
    p1,
    tr.operatorPlaybook.p1Badge,
    tr.operatorPlaybook.p1Title,
    tr.operatorPlaybook.p1Subtitle
  );

  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.operatorPlaybook.s1);
  addLabeledTextField(ctx, p1, {
    name: 'op_company',
    label: 'Company Brand Name',
    x: 36,
    y: y - 24,
    width: 260,
    defaultValue: options.brand.companyName,
  });
  addLabeledTextField(ctx, p1, {
    name: 'op_license',
    label: 'Mechanical License #',
    x: 316,
    y: y - 24,
    width: 120,
    defaultValue: options.brand.licenseNumber,
  });
  addLabeledTextField(ctx, p1, {
    name: 'op_domain',
    label: 'Live Deployment URL',
    x: 446,
    y: y - 24,
    width: 130,
    defaultValue: options.baseUrl ?? 'https://app.climatecraftfl.com',
  });

  y -= 52;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.operatorPlaybook.s2);
  const vaultSteps = [
    'VAULT_MASTER_KEY and AUTH_SESSION_SECRET (32+ chars) configured in host environment',
    'Dedicated database connected and migrations 0001 + 0002 applied',
    'Telnyx 407/321/689 number, Messaging Profile, and Webhook Public Key tested OK',
    'Stripe Secret/Publishable Keys & Consumer Financing Partner verified in Vault',
    'Google Maps Routes API Key & Google Business Profile Location ID verified',
    'Meta Graph Token / Instagram Business ID & SMTP email transport configured',
    'NOAA NWS Orlando (KMCO) live feed verified (optional OpenWeather key added)',
  ];
  vaultSteps.forEach((step, idx) => {
    addLabeledCheckBox(ctx, p1, {
      name: `op_vault_${idx}`,
      label: step,
      x: 36,
      y: y - 16 - idx * 24,
    });
  });

  y -= 196;
  y = drawSectionHeading(ctx, p1, 36, y, 540, tr.operatorPlaybook.s3);
  addLabeledTextField(ctx, p1, {
    name: 'op_unit_stickers',
    label: 'Air Handler NFC Stickers Minted',
    x: 36,
    y: y - 24,
    width: 170,
    defaultValue: '0',
  });
  addLabeledTextField(ctx, p1, {
    name: 'op_van_stickers',
    label: 'Service Vans & Tech Badges Tagged',
    x: 220,
    y: y - 24,
    width: 170,
    defaultValue: '0',
  });
  addLabeledTextField(ctx, p1, {
    name: 'op_promo_signs',
    label: 'Yard Sign Neighborhood Promos Active',
    x: 404,
    y: y - 24,
    width: 172,
    defaultValue: '0',
  });

  drawFooter(ctx, p1, 1, 2, 'OPS-PLAYBOOK');

  // PAGE 2
  const p2 = addLetterPage(ctx);
  let y2 = drawExecutiveHeader(
    ctx,
    p2,
    tr.operatorPlaybook.p2Badge,
    tr.operatorPlaybook.p2Title,
    tr.operatorPlaybook.p2Subtitle
  );

  y2 = drawSectionHeading(ctx, p2, 36, y2, 540, tr.operatorPlaybook.s4);
  const launchChecks = [
    'Tested 60-second No-Cool Triage in EN / ES / PT and confirmed Approval Queue hold',
    'Verified Telnyx missed-call text-back stages reply into Outbound Approval Queue',
    'Verified Google Business Profile policy-safe review invites (no tech-name quotas)',
    'Verified Android Digital Asset Links SHA-256 fingerprint in .well-known/assetlinks.json',
    'Verified offline storage queue on Field Tech tablet (/tech) syncs back online',
    'Confirmed Sandbox Walkthrough reset to clean production state prior to live launch',
  ];
  launchChecks.forEach((step, idx) => {
    addLabeledCheckBox(ctx, p2, {
      name: `op_launch_${idx}`,
      label: step,
      x: 36,
      y: y2 - 16 - idx * 24,
    });
  });

  y2 -= 176;
  addLabeledMultilineField(ctx, p2, {
    name: 'op_notes',
    label: 'Branch Rollout Notes, Territory Assignments & Escalation Contacts',
    x: 36,
    y: y2 - 125,
    width: 540,
    height: 120,
  });

  y2 -= 155;
  addLabeledTextField(ctx, p2, {
    name: 'op_owner_sign',
    label: 'Operations Owner / Dispatcher Sign-Off',
    x: 36,
    y: y2 - 26,
    width: 270,
    height: 24,
  });
  addLabeledTextField(ctx, p2, {
    name: 'op_go_live_date',
    label: 'Production Go-Live Date',
    x: 326,
    y: y2 - 26,
    width: 120,
    height: 24,
  });
  addLabeledTextField(ctx, p2, {
    name: 'op_version',
    label: 'Release Version',
    x: 456,
    y: y2 - 26,
    width: 120,
    height: 24,
    defaultValue: 'v1.0.0',
  });

  if (options.aiAutofill) {
    applyAiAutofillToForm(ctx.form, options);
  }
  drawFooter(ctx, p2, 2, 2, 'OPS-PLAYBOOK');
  return ctx.doc.save();
}
