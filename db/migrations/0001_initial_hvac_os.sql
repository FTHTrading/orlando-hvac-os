CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  preferred_language TEXT NOT NULL DEFAULT 'en',
  license_number TEXT,
  epa_cert_number TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS properties (
  id TEXT PRIMARY KEY,
  owner_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  address_line TEXT NOT NULL,
  city TEXT NOT NULL,
  county TEXT NOT NULL,
  zip_code TEXT NOT NULL,
  subdivision TEXT,
  year_built INTEGER,
  utility_provider TEXT NOT NULL DEFAULT 'OUC',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS hvac_units (
  id TEXT PRIMARY KEY,
  property_id TEXT REFERENCES properties(id) ON DELETE CASCADE,
  unit_label TEXT NOT NULL,
  manufacturer TEXT NOT NULL,
  model_number TEXT NOT NULL,
  serial_number TEXT NOT NULL,
  tonnage_tenths INTEGER NOT NULL,
  seer2_tenths INTEGER NOT NULL,
  refrigerant_type TEXT NOT NULL,
  filter_size TEXT NOT NULL,
  install_year INTEGER NOT NULL,
  warranty_expires_at TEXT,
  nfc_tag_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS service_vans (
  id TEXT PRIMARY KEY,
  van_code TEXT NOT NULL,
  tech_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  tech_name TEXT NOT NULL,
  tech_license TEXT NOT NULL,
  county_zone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'available',
  last_audit_at TIMESTAMPTZ,
  stock_audit JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dispatch_jobs (
  id TEXT PRIMARY KEY,
  tracking_code TEXT NOT NULL,
  homeowner_name TEXT NOT NULL,
  homeowner_phone TEXT NOT NULL,
  preferred_language TEXT NOT NULL DEFAULT 'en',
  property_address TEXT NOT NULL,
  city TEXT NOT NULL,
  zip_code TEXT NOT NULL,
  county TEXT NOT NULL DEFAULT 'Orange',
  utility_provider TEXT NOT NULL DEFAULT 'OUC',
  unit_id TEXT REFERENCES hvac_units(id) ON DELETE SET NULL,
  symptom_code TEXT NOT NULL,
  urgency_level TEXT NOT NULL,
  indoor_temp_f INTEGER,
  vulnerable_occupants BOOLEAN NOT NULL DEFAULT FALSE,
  notes TEXT,
  photo_data_url TEXT,
  assigned_van_id TEXT REFERENCES service_vans(id) ON DELETE SET NULL,
  assigned_tech_name TEXT,
  assigned_tech_license TEXT,
  status TEXT NOT NULL DEFAULT 'confirmed',
  scheduled_window TEXT NOT NULL,
  source_channel TEXT NOT NULL DEFAULT 'web',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS diagnostic_logs (
  id TEXT PRIMARY KEY,
  job_id TEXT REFERENCES dispatch_jobs(id) ON DELETE SET NULL,
  unit_id TEXT NOT NULL,
  tech_name TEXT NOT NULL,
  superheat_tenths INTEGER NOT NULL,
  subcooling_tenths INTEGER NOT NULL,
  supply_temp_tenths INTEGER NOT NULL,
  return_temp_tenths INTEGER NOT NULL,
  delta_t_tenths INTEGER NOT NULL,
  static_pressure_hundredths INTEGER NOT NULL,
  capacitor_rated_uf INTEGER NOT NULL,
  capacitor_measured_uf INTEGER NOT NULL,
  float_switch_ok BOOLEAN NOT NULL DEFAULT TRUE,
  drain_line_cleared BOOLEAN NOT NULL DEFAULT TRUE,
  summary_notes TEXT NOT NULL,
  photo_data_url TEXT,
  verified_record_code TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS refrigerant_logs (
  id TEXT PRIMARY KEY,
  diagnostic_log_id TEXT REFERENCES diagnostic_logs(id) ON DELETE CASCADE,
  unit_id TEXT NOT NULL,
  tech_name TEXT NOT NULL,
  epa_cert_number TEXT NOT NULL,
  refrigerant_type TEXT NOT NULL,
  action_type TEXT NOT NULL,
  ounces_amount INTEGER NOT NULL,
  cylinder_serial TEXT NOT NULL,
  a2l_sensor_verified BOOLEAN NOT NULL DEFAULT TRUE,
  verified_record_code TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quotes (
  id TEXT PRIMARY KEY,
  job_id TEXT REFERENCES dispatch_jobs(id) ON DELETE SET NULL,
  unit_id TEXT,
  tier TEXT NOT NULL,
  title TEXT NOT NULL,
  base_price_cents BIGINT NOT NULL,
  tax_cents BIGINT NOT NULL,
  federal_credit_cents BIGINT NOT NULL,
  utility_rebate_cents BIGINT NOT NULL,
  manufacturer_rebate_cents BIGINT NOT NULL,
  net_price_cents BIGINT NOT NULL,
  monthly_financing_cents BIGINT NOT NULL,
  term_months INTEGER NOT NULL,
  apr_bps INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY,
  job_id TEXT REFERENCES dispatch_jobs(id) ON DELETE SET NULL,
  quote_id TEXT REFERENCES quotes(id) ON DELETE SET NULL,
  subtotal_cents BIGINT NOT NULL,
  tax_cents BIGINT NOT NULL,
  discount_cents BIGINT NOT NULL DEFAULT 0,
  total_cents BIGINT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  payment_provider_ref TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS comfort_club_memberships (
  id TEXT PRIMARY KEY,
  homeowner_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  city TEXT NOT NULL,
  zip_code TEXT NOT NULL,
  plan_tier TEXT NOT NULL DEFAULT 'essential',
  monthly_rate_cents BIGINT NOT NULL,
  filter_size TEXT NOT NULL DEFAULT '20x25x1',
  next_tune_up_date TEXT NOT NULL,
  next_filter_reminder_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS nfc_tags (
  id TEXT PRIMARY KEY,
  tag_type TEXT NOT NULL,
  tag_id TEXT NOT NULL,
  target_entity_id TEXT NOT NULL,
  label TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  scan_count INTEGER NOT NULL DEFAULT 0,
  last_scanned_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS nfc_type_id_idx ON nfc_tags(tag_type, tag_id);

CREATE TABLE IF NOT EXISTS provenance_seals (
  sequence_number SERIAL PRIMARY KEY,
  record_code TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  previous_digest TEXT NOT NULL,
  canonical_digest TEXT NOT NULL,
  signature TEXT,
  remote_receipt TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS vault_connections (
  provider_key TEXT PRIMARY KEY,
  encrypted_payload TEXT NOT NULL,
  iv_hex TEXT NOT NULL,
  auth_tag_hex TEXT NOT NULL,
  configured_fields JSONB NOT NULL DEFAULT '[]'::jsonb,
  last_tested_at TIMESTAMPTZ,
  last_test_status TEXT,
  last_test_message TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS promo_banners (
  id TEXT PRIMARY KEY,
  headline_en TEXT NOT NULL,
  headline_es TEXT NOT NULL,
  headline_pt TEXT NOT NULL,
  cta_en TEXT NOT NULL,
  cta_es TEXT NOT NULL,
  cta_pt TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS outbound_approval_queue (
  id TEXT PRIMARY KEY,
  channel TEXT NOT NULL,
  recipient TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en',
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  related_entity_id TEXT,
  agent_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  decision_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  decided_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS telnyx_call_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  call_control_id TEXT,
  from_number TEXT NOT NULL,
  to_number TEXT NOT NULL,
  detected_language TEXT NOT NULL DEFAULT 'en',
  urgency_level TEXT NOT NULL DEFAULT 'standard',
  summary TEXT NOT NULL,
  raw_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
