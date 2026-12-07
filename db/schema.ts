import {
  pgTable,
  text,
  integer,
  bigint,
  boolean,
  timestamp,
  jsonb,
  serial,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: text('id').primaryKey(),
  role: text('role').notNull(), // 'homeowner' | 'technician' | 'admin'
  fullName: text('full_name').notNull(),
  phone: text('phone').notNull(),
  email: text('email'),
  preferredLanguage: text('preferred_language').notNull().default('en'), // 'en' | 'es' | 'pt'
  licenseNumber: text('license_number'), // e.g., FL CAC1821904
  epaCertNumber: text('epa_cert_number'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const properties = pgTable('properties', {
  id: text('id').primaryKey(),
  ownerId: text('owner_id').references(() => users.id, { onDelete: 'set null' }),
  addressLine: text('address_line').notNull(),
  city: text('city').notNull(),
  county: text('county').notNull(), // 'Orange' | 'Osceola' | 'Seminole'
  zipCode: text('zip_code').notNull(),
  subdivision: text('subdivision'),
  yearBuilt: integer('year_built'),
  utilityProvider: text('utility_provider').notNull().default('OUC'), // 'OUC' | 'Duke' | 'KUA'
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const hvacUnits = pgTable('hvac_units', {
  id: text('id').primaryKey(),
  propertyId: text('property_id').references(() => properties.id, { onDelete: 'cascade' }),
  unitLabel: text('unit_label').notNull(),
  manufacturer: text('manufacturer').notNull(),
  modelNumber: text('model_number').notNull(),
  serialNumber: text('serial_number').notNull(),
  tonnageTenths: integer('tonnage_tenths').notNull(), // e.g., 35 = 3.5 tons
  seer2Tenths: integer('seer2_tenths').notNull(), // e.g., 172 = 17.2 SEER2
  refrigerantType: text('refrigerant_type').notNull(), // 'R-410A' | 'R-454B' | 'R-32' | 'R-22'
  filterSize: text('filter_size').notNull(),
  installYear: integer('install_year').notNull(),
  warrantyExpiresAt: text('warranty_expires_at'),
  nfcTagId: text('nfc_tag_id'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const serviceVans = pgTable('service_vans', {
  id: text('id').primaryKey(),
  vanCode: text('van_code').notNull(),
  techId: text('tech_id').references(() => users.id, { onDelete: 'set null' }),
  techName: text('tech_name').notNull(),
  techLicense: text('tech_license').notNull(),
  countyZone: text('county_zone').notNull(),
  status: text('status').notNull().default('available'), // 'available' | 'en_route' | 'on_site' | 'off_duty'
  lastAuditAt: timestamp('last_audit_at', { withTimezone: true }),
  stockAudit: jsonb('stock_audit').$type<Record<string, number>>().default({}).notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const dispatchJobs = pgTable('dispatch_jobs', {
  id: text('id').primaryKey(),
  trackingCode: text('tracking_code').notNull(),
  homeownerName: text('homeowner_name').notNull(),
  homeownerPhone: text('homeowner_phone').notNull(),
  preferredLanguage: text('preferred_language').notNull().default('en'),
  propertyAddress: text('property_address').notNull(),
  city: text('city').notNull(),
  zipCode: text('zip_code').notNull(),
  county: text('county').notNull().default('Orange'),
  utilityProvider: text('utility_provider').notNull().default('OUC'),
  unitId: text('unit_id').references(() => hvacUnits.id, { onDelete: 'set null' }),
  symptomCode: text('symptom_code').notNull(), // 'no_cool' | 'water_leak' | 'unusual_noise' | 'thermostat_blank' | 'maintenance'
  urgencyLevel: text('urgency_level').notNull(), // 'emergency' | 'urgent' | 'maintenance'
  indoorTempF: integer('indoor_temp_f'),
  vulnerableOccupants: boolean('vulnerable_occupants').notNull().default(false),
  notes: text('notes'),
  photoDataUrl: text('photo_data_url'),
  assignedVanId: text('assigned_van_id').references(() => serviceVans.id, { onDelete: 'set null' }),
  assignedTechName: text('assigned_tech_name'),
  assignedTechLicense: text('assigned_tech_license'),
  status: text('status').notNull().default('confirmed'), // 'confirmed' | 'assigned' | 'en_route' | 'on_site' | 'completed'
  scheduledWindow: text('scheduled_window').notNull(),
  sourceChannel: text('source_channel').notNull().default('web'), // 'web' | 'nfc' | 'telnyx_voice' | 'telnyx_sms' | 'agent_booking'
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const diagnosticLogs = pgTable('diagnostic_logs', {
  id: text('id').primaryKey(),
  jobId: text('job_id').references(() => dispatchJobs.id, { onDelete: 'set null' }),
  unitId: text('unit_id').notNull(),
  techName: text('tech_name').notNull(),
  superheatTenths: integer('superheat_tenths').notNull(), // 125 = 12.5 F
  subcoolingTenths: integer('subcooling_tenths').notNull(),
  supplyTempTenths: integer('supply_temp_tenths').notNull(),
  returnTempTenths: integer('return_temp_tenths').notNull(),
  deltaTTenths: integer('delta_t_tenths').notNull(),
  staticPressureHundredths: integer('static_pressure_hundredths').notNull(), // 55 = 0.55 IWC
  capacitorRatedUf: integer('capacitor_rated_uf').notNull(),
  capacitorMeasuredUf: integer('capacitor_measured_uf').notNull(),
  floatSwitchOk: boolean('float_switch_ok').notNull().default(true),
  drainLineCleared: boolean('drain_line_cleared').notNull().default(true),
  summaryNotes: text('summary_notes').notNull(),
  photoDataUrl: text('photo_data_url'),
  verifiedRecordCode: text('verified_record_code').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const refrigerantLogs = pgTable('refrigerant_logs', {
  id: text('id').primaryKey(),
  diagnosticLogId: text('diagnostic_log_id').references(() => diagnosticLogs.id, { onDelete: 'cascade' }),
  unitId: text('unit_id').notNull(),
  techName: text('tech_name').notNull(),
  epaCertNumber: text('epa_cert_number').notNull(),
  refrigerantType: text('refrigerant_type').notNull(), // 'R-410A' | 'R-454B' | 'R-32' | 'R-22'
  actionType: text('action_type').notNull(), // 'recovered' | 'charged' | 'leak_check_only'
  ouncesAmount: integer('ounces_amount').notNull(),
  cylinderSerial: text('cylinder_serial').notNull(),
  a2lSensorVerified: boolean('a2l_sensor_verified').notNull().default(true),
  verifiedRecordCode: text('verified_record_code').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const quotes = pgTable('quotes', {
  id: text('id').primaryKey(),
  jobId: text('job_id').references(() => dispatchJobs.id, { onDelete: 'set null' }),
  unitId: text('unit_id'),
  tier: text('tier').notNull(), // 'good' | 'better' | 'best'
  title: text('title').notNull(),
  basePriceCents: bigint('base_price_cents', { mode: 'bigint' }).notNull(),
  taxCents: bigint('tax_cents', { mode: 'bigint' }).notNull(),
  federalCreditCents: bigint('federal_credit_cents', { mode: 'bigint' }).notNull(),
  utilityRebateCents: bigint('utility_rebate_cents', { mode: 'bigint' }).notNull(),
  manufacturerRebateCents: bigint('manufacturer_rebate_cents', { mode: 'bigint' }).notNull(),
  netPriceCents: bigint('net_price_cents', { mode: 'bigint' }).notNull(),
  monthlyFinancingCents: bigint('monthly_financing_cents', { mode: 'bigint' }).notNull(),
  termMonths: integer('term_months').notNull(),
  aprBps: integer('apr_bps').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const invoices = pgTable('invoices', {
  id: text('id').primaryKey(),
  jobId: text('job_id').references(() => dispatchJobs.id, { onDelete: 'set null' }),
  quoteId: text('quote_id').references(() => quotes.id, { onDelete: 'set null' }),
  subtotalCents: bigint('subtotal_cents', { mode: 'bigint' }).notNull(),
  taxCents: bigint('tax_cents', { mode: 'bigint' }).notNull(),
  discountCents: bigint('discount_cents', { mode: 'bigint' }).notNull().default(0n),
  totalCents: bigint('total_cents', { mode: 'bigint' }).notNull(),
  status: text('status').notNull().default('draft'), // 'draft' | 'issued' | 'paid'
  paymentProviderRef: text('payment_provider_ref'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const comfortClubMemberships = pgTable('comfort_club_memberships', {
  id: text('id').primaryKey(),
  homeownerName: text('homeowner_name').notNull(),
  phone: text('phone').notNull(),
  email: text('email'),
  city: text('city').notNull(),
  zipCode: text('zip_code').notNull(),
  planTier: text('plan_tier').notNull().default('essential'), // 'essential' | 'priority_plus'
  monthlyRateCents: bigint('monthly_rate_cents', { mode: 'bigint' }).notNull(),
  filterSize: text('filter_size').notNull().default('20x25x1'),
  nextTuneUpDate: text('next_tune_up_date').notNull(),
  nextFilterReminderDate: text('next_filter_reminder_date').notNull(),
  status: text('status').notNull().default('active'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const nfcTags = pgTable(
  'nfc_tags',
  {
    id: text('id').primaryKey(),
    tagType: text('tag_type').notNull(), // 'unit' | 'tech' | 'van' | 'promo'
    tagId: text('tag_id').notNull(),
    targetEntityId: text('target_entity_id').notNull(),
    label: text('label').notNull(),
    metadata: jsonb('metadata').$type<Record<string, string | number | boolean>>().default({}).notNull(),
    scanCount: integer('scan_count').notNull().default(0),
    lastScannedAt: timestamp('last_scanned_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex('nfc_type_id_idx').on(table.tagType, table.tagId)]
);

export const provenanceSeals = pgTable('provenance_seals', {
  sequenceNumber: serial('sequence_number').primaryKey(),
  recordCode: text('record_code').notNull(),
  entityType: text('entity_type').notNull(),
  entityId: text('entity_id').notNull(),
  previousDigest: text('previous_digest').notNull(),
  canonicalDigest: text('canonical_digest').notNull(),
  signature: text('signature'),
  remoteReceipt: text('remote_receipt'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const vaultConnections = pgTable('vault_connections', {
  providerKey: text('provider_key').primaryKey(), // 'telnyx' | 'payments_financing' | 'google_ecosystem' | 'social_comms' | 'weather_ai'
  encryptedPayload: text('encrypted_payload').notNull(),
  ivHex: text('iv_hex').notNull(),
  authTagHex: text('auth_tag_hex').notNull(),
  configuredFields: jsonb('configured_fields').$type<string[]>().default([]).notNull(),
  lastTestedAt: timestamp('last_tested_at', { withTimezone: true }),
  lastTestStatus: text('last_test_status'), // 'ok' | 'error' | 'untested'
  lastTestMessage: text('last_test_message'),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const promoBanners = pgTable('promo_banners', {
  id: text('id').primaryKey(),
  headlineEn: text('headline_en').notNull(),
  headlineEs: text('headline_es').notNull(),
  headlinePt: text('headline_pt').notNull(),
  ctaEn: text('cta_en').notNull(),
  ctaEs: text('cta_es').notNull(),
  ctaPt: text('cta_pt').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const outboundApprovalQueue = pgTable('outbound_approval_queue', {
  id: text('id').primaryKey(),
  channel: text('channel').notNull(), // 'sms' | 'voice_callback' | 'email' | 'social_ig' | 'social_fb' | 'gbp_post' | 'review_sms'
  recipient: text('recipient').notNull(),
  language: text('language').notNull().default('en'),
  subject: text('subject').notNull(),
  body: text('body').notNull(),
  relatedEntityId: text('related_entity_id'),
  agentName: text('agent_name').notNull(),
  status: text('status').notNull().default('pending'), // 'pending' | 'approved' | 'dispatched' | 'rejected'
  decisionNote: text('decision_note'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  decidedAt: timestamp('decided_at', { withTimezone: true }),
});

export const telnyxCallEvents = pgTable('telnyx_call_events', {
  id: text('id').primaryKey(),
  eventType: text('event_type').notNull(),
  callControlId: text('call_control_id'),
  fromNumber: text('from_number').notNull(),
  toNumber: text('to_number').notNull(),
  detectedLanguage: text('detected_language').notNull().default('en'),
  urgencyLevel: text('urgency_level').notNull().default('standard'),
  summary: text('summary').notNull(),
  rawPayload: jsonb('raw_payload').$type<Record<string, unknown>>().default({}).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const brandProfiles = pgTable('brand_profiles', {
  id: text('id').primaryKey(),
  companyName: text('company_name').notNull(),
  shortName: text('short_name').notNull(),
  tagline: text('tagline').notNull(),
  licenseNumber: text('license_number').notNull(),
  dispatchPhone: text('dispatch_phone').notNull(),
  serviceRegion: text('service_region').notNull(),
  googleReviewUrl: text('google_review_url').notNull(),
  financingPartner: text('financing_partner').notNull(),
  tuneUpPromoCents: bigint('tune_up_promo_cents', { mode: 'bigint' }).notNull().default(6900n),
  neighborPromoCents: bigint('neighbor_promo_cents', { mode: 'bigint' }).notNull().default(4900n),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const operatorSignups = pgTable('operator_signups', {
  id: text('id').primaryKey(),
  reservationCode: text('reservation_code').notNull(),
  companyName: text('company_name').notNull(),
  ownerName: text('owner_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  metroArea: text('metro_area').notNull(),
  zipCode: text('zip_code').notNull(),
  fleetSize: integer('fleet_size').notNull(),
  planTier: text('plan_tier').notNull(), // 'growth' | 'fleet' | 'enterprise'
  monthlyPlanCents: bigint('monthly_plan_cents', { mode: 'bigint' }).notNull(),
  currentSoftware: text('current_software').notNull(),
  needsTelnyxNumber: boolean('needs_telnyx_number').notNull().default(true),
  needsNfcPack: boolean('needs_nfc_pack').notNull().default(true),
  needsPlayStore: boolean('needs_play_store').notNull().default(true),
  estimatedAnnualLiftCents: bigint('estimated_annual_lift_cents', { mode: 'bigint' }).notNull(),
  notes: text('notes'),
  status: text('status').notNull().default('reserved'), // 'reserved' | 'onboarding' | 'live'
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});
