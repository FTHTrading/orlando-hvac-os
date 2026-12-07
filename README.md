# Central Florida & Greater Orlando HVAC Operating System

**All-in-a-bag consumer web app, mobile field technician tablet, back-office dispatch desk, NFC Equipment Health Passport system, and 24/7 trilingual telephony platform built for Central Florida HVAC operators.**

Serving **St. Cloud, Lake Nona, Kissimmee, Winter Park, Dr. Phillips, Sanford, Hunters Creek, and Greater Orlando** across Orange, Osceola, and Seminole Counties.

---

## One-Click Cloud Launch

Deploy a complete, production-ready instance in under two minutes, then paste your live Telnyx, Stripe/Financing, Google, and Meta credentials directly inside `/admin` (**Connections & Keys Vault**) without editing code.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FFTHTrading%2Forlando-hvac-os&env=VAULT_MASTER_KEY,AUTH_SESSION_SECRET&envDescription=Set%2032-character%20secrets%20for%20credential%20encryption%20and%20role%20sessions)
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/FTHTrading/orlando-hvac-os)
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/new/template?template=https%3A%2F%2Fgithub.com%2FFTHTrading%2Forlando-hvac-os)

### One-Click Local & Docker Launch

**Windows (PowerShell):**
```powershell
./scripts/launch.ps1
```

**macOS / Linux:**
```bash
chmod +x scripts/launch.sh && ./scripts/launch.sh
```

**Docker Compose (Next.js + PostgreSQL 16 + Auto-Migrated Schema):**
```bash
docker compose up --build
```

---

## System Architecture

```mermaid
flowchart LR
  Homeowner["Homeowner Portal (EN/ES/PT)"] --> Triage["60s Triage & Integer Quote/ROI API"]
  Tech["Field Tech Tablet (Offline IndexedDB)"] --> Diag["Diagnostic & EPA 2026 Refrigerant Log"]
  NFC["NFC Stickers & QR Signs (/tap/:type/:id)"] --> Passport["Equipment Health Passport & Van Audit"]
  Telnyx["Telnyx 24/7 Voice & SMS Webhook"] --> HoldQueue["Owner Approval Queue (Hold Before Send)"]
  Admin["Dispatch Desk, Brand Studio & AES-256 Vault"] --> HoldQueue
  Triage --> DB["PostgreSQL / Local Atomic Store"]
  Diag --> DB
  Passport --> DB
  DB --> Seals["Verified Service Record Integrity Chain"]
```

---

## What Is Inside the System

| Capability | Route / Module | Highlights |
|---|---|---|
| **Homeowner Emergency & Quote Portal** | `/` | 60-second No-Cool triage, photo upload, Good/Better/Best repair vs. 18.5 SEER2 replacement quotes, exact 30% Federal 25C tax credit + OUC/Duke/KUA rebates, and Orlando 3,360-CDD kWh ROI calculator |
| **Instant Trilingual Engine** | Header `EN \| ES \| PT` | Persistent 1-tap switching across homeowner UI, triage intake, SMS templates, and field tablet |
| **Live Orlando Weather & Storm Engine** | `/api/weather/orlando` | Live NOAA NWS `KMCO` observations & severe weather alerts (`FLZ045`, `FLZ053`, `FLZ041`) driving header urgency |
| **Field Technician Tablet** | `/tech` | One-tap Google Maps routing, offline IndexedDB diagnostic queue for attics/closets, EPA 2026 (`R-454B` / `R-32`) logging, and OEM/A2L fault lookup |
| **Back-Office Dispatch Desk** | `/admin` | Live fleet metrics, 1995-2007 boom-era ZIP replacement demand matrix, Telnyx webhook simulator, and 1-click Walkthrough Sandbox loader / Clean Production reset |
| **Launch & Brand Studio** | `/admin` (Brand Tab) | Rebrand company name, FL license number, phone, service region, financing partner, and tune-up promos in 30 seconds |
| **NFC & QR Sticker Studio** | `/admin` (NFC Tab) & `/tap/*` | Mint `unit`, `tech`, `van`, and `promo` tags, encode physical NFC stickers via Android Web NFC, and print scannable QR equipment stickers |
| **Connections & Keys Vault** | `/admin` (Vault Tab) | AES-256-GCM encrypted credentials for Telnyx, Stripe/Financing, Google Maps/Business, Meta/SMTP, and Weather/Diagnostic AI with live connection tests |
| **SEO / GEO / AEO / AO Engine** | `/service-areas/*`, `/guides/*`, `/llms.txt` | Hyper-local Orlando submarket pages with `HVACBusiness` & `FAQPage` JSON-LD plus AI-assistant booking endpoints |
| **Google Play Store Packaging** | `capacitor.config.ts`, `android-twa/` | PWA manifest, offline service worker (`public/sw.js`), TWA Digital Asset Links, and Capacitor Android config |

---

## Verification & Quality Gates

All core guarantees are enforced by automated tests in `tests/`:

- **Integer-Only Financial & Energy ROI Math** (`tests/money.test.ts`, `tests/roi-and-brand.test.ts`): Pure `bigint` cent calculations with explicit half-up rounding and zero floating-point arithmetic.
- **AES-256-GCM Vault & Service Record Integrity** (`tests/vault-and-provenance.test.ts`): Encrypted credential storage, secret masking, and tamper-evident service record chaining.
- **Trilingual Telnyx Triage & Review Policy Guardrails** (`tests/agents-and-telnyx.test.ts`): `EN`/`ES`/`PT` emergency detection, missed-call text-back staging, and policy-safe Google Business review enforcement.
- **Consumer Facade Compliance Audit** (`tests/zero-jargon-audit.test.ts`): Automated scan verifying zero technical ledger jargon or emojis across UI, i18n, public assets, and documentation.

```bash
npm run typecheck
npm run test
npm run build
```

---

## Documentation

- [Google Play Store & Android Field App Release Guide](docs/PLAY_STORE_RELEASE.md)
- [Environment Configuration Template](.env.example)
- [Database Migration 0001](db/migrations/0001_initial_hvac_os.sql) & [Migration 0002](db/migrations/0002_brand_studio.sql)
