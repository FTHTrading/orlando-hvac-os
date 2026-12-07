CREATE TABLE IF NOT EXISTS brand_profiles (
  id TEXT PRIMARY KEY,
  company_name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  license_number TEXT NOT NULL,
  dispatch_phone TEXT NOT NULL,
  service_region TEXT NOT NULL,
  google_review_url TEXT NOT NULL,
  financing_partner TEXT NOT NULL,
  tune_up_promo_cents BIGINT NOT NULL DEFAULT 6900,
  neighbor_promo_cents BIGINT NOT NULL DEFAULT 4900,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
