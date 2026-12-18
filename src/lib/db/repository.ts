import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { desc, eq } from 'drizzle-orm';
import * as schema from '@db/schema';
import { getPostgresDb, hasDatabaseUrl } from './index';
import {
  createProvenanceSeal,
  verifySealChain,
  type ProvenanceSealRecord,
} from '@/lib/provenance/anchor';
import {
  decryptVaultPayload,
  encryptVaultPayload,
  maskSecretValue,
  getVaultKeyStatus,
} from '@/lib/vault/crypto';
import { VAULT_PROVIDER_DEFINITIONS, type VaultProviderKey } from '@/lib/vault/providers';
import { isPlaceholderPhone } from '@/lib/brand/phone';

export type LanguageCode = 'en' | 'es' | 'pt';
export type JobStatus = 'confirmed' | 'assigned' | 'en_route' | 'on_site' | 'completed';
export type UrgencyLevel = 'emergency' | 'urgent' | 'maintenance';
export type ApprovalChannel =
  | 'sms'
  | 'voice_callback'
  | 'email'
  | 'social_ig'
  | 'social_fb'
  | 'gbp_post'
  | 'social_yt'
  | 'social_tiktok'
  | 'social_linkedin'
  | 'review_sms';

export interface HvacUnitRecord {
  id: string;
  unitLabel: string;
  manufacturer: string;
  modelNumber: string;
  serialNumber: string;
  tonnageTenths: number;
  seer2Tenths: number;
  refrigerantType: string;
  filterSize: string;
  installYear: number;
  warrantyExpiresAt: string | null;
  nfcTagId: string | null;
  city: string;
  zipCode: string;
  utilityProvider: 'OUC' | 'Duke' | 'KUA';
}

export interface ServiceVanRecord {
  id: string;
  vanCode: string;
  techName: string;
  techLicense: string;
  countyZone: string;
  status: 'available' | 'en_route' | 'on_site' | 'off_duty';
  lastAuditAt: string | null;
  stockAudit: Record<string, number>;
}

export interface DispatchJobRecord {
  id: string;
  trackingCode: string;
  homeownerName: string;
  homeownerPhone: string;
  preferredLanguage: LanguageCode;
  propertyAddress: string;
  city: string;
  zipCode: string;
  county: string;
  utilityProvider: 'OUC' | 'Duke' | 'KUA';
  unitId: string | null;
  symptomCode: string;
  urgencyLevel: UrgencyLevel;
  indoorTempF: number | null;
  vulnerableOccupants: boolean;
  notes: string | null;
  photoDataUrl: string | null;
  assignedVanId: string | null;
  assignedTechName: string | null;
  assignedTechLicense: string | null;
  status: JobStatus;
  scheduledWindow: string;
  sourceChannel: string;
  createdAt: string;
  updatedAt: string;
}

export interface DiagnosticLogRecord {
  id: string;
  jobId: string | null;
  unitId: string;
  techName: string;
  superheatTenths: number;
  subcoolingTenths: number;
  supplyTempTenths: number;
  returnTempTenths: number;
  deltaTTenths: number;
  staticPressureHundredths: number;
  capacitorRatedUf: number;
  capacitorMeasuredUf: number;
  floatSwitchOk: boolean;
  drainLineCleared: boolean;
  summaryNotes: string;
  photoDataUrl: string | null;
  verifiedRecordCode: string;
  createdAt: string;
}

export interface RefrigerantLogRecord {
  id: string;
  diagnosticLogId: string | null;
  unitId: string;
  techName: string;
  epaCertNumber: string;
  refrigerantType: string;
  actionType: 'recovered' | 'charged' | 'leak_check_only';
  ouncesAmount: number;
  cylinderSerial: string;
  a2lSensorVerified: boolean;
  verifiedRecordCode: string;
  createdAt: string;
}

export interface ComfortClubRecord {
  id: string;
  homeownerName: string;
  phone: string;
  email: string | null;
  city: string;
  zipCode: string;
  planTier: 'essential' | 'priority_plus';
  monthlyRateCents: bigint;
  filterSize: string;
  nextTuneUpDate: string;
  nextFilterReminderDate: string;
  status: string;
  createdAt: string;
}

export interface NfcTagRecord {
  id: string;
  tagType: 'unit' | 'tech' | 'van' | 'promo';
  tagId: string;
  targetEntityId: string;
  label: string;
  metadata: Record<string, string | number | boolean>;
  scanCount: number;
  lastScannedAt: string | null;
  createdAt: string;
}

export interface OutboundApprovalRecord {
  id: string;
  channel: ApprovalChannel;
  recipient: string;
  language: LanguageCode;
  subject: string;
  body: string;
  relatedEntityId: string | null;
  agentName: string;
  status: 'pending' | 'approved' | 'dispatched' | 'rejected';
  decisionNote: string | null;
  createdAt: string;
  decidedAt: string | null;
}

export interface PromoBannerRecord {
  id: string;
  headlineEn: string;
  headlineEs: string;
  headlinePt: string;
  ctaEn: string;
  ctaEs: string;
  ctaPt: string;
  isActive: boolean;
  updatedAt: string;
}

export interface VaultConnectionStored {
  providerKey: VaultProviderKey;
  encryptedPayload: string;
  ivHex: string;
  authTagHex: string;
  configuredFields: string[];
  lastTestedAt: string | null;
  lastTestStatus: 'ok' | 'error' | 'untested';
  lastTestMessage: string | null;
  updatedAt: string;
}

export interface TelnyxCallEventRecord {
  id: string;
  eventType: string;
  callControlId: string | null;
  fromNumber: string;
  toNumber: string;
  detectedLanguage: LanguageCode;
  urgencyLevel: string;
  summary: string;
  createdAt: string;
}

export interface BrandProfileRecord {
  id: string;
  companyName: string;
  shortName: string;
  tagline: string;
  licenseNumber: string;
  dispatchPhone: string;
  serviceRegion: string;
  googleReviewUrl: string;
  financingPartner: string;
  tuneUpPromoCents: bigint;
  neighborPromoCents: bigint;
  updatedAt: string;
}

export interface OperatorSignupRecord {
  id: string;
  reservationCode: string;
  companyName: string;
  ownerName: string;
  email: string;
  phone: string;
  metroArea: string;
  zipCode: string;
  fleetSize: number;
  planTier: 'growth' | 'fleet' | 'enterprise';
  monthlyPlanCents: bigint;
  currentSoftware: string;
  needsTelnyxNumber: boolean;
  needsNfcPack: boolean;
  needsPlayStore: boolean;
  estimatedAnnualLiftCents: bigint;
  notes: string | null;
  status: 'reserved' | 'onboarding' | 'live';
  createdAt: string;
}

interface LocalStoreState {
  units: HvacUnitRecord[];
  vans: ServiceVanRecord[];
  jobs: DispatchJobRecord[];
  diagnostics: DiagnosticLogRecord[];
  refrigerantLogs: RefrigerantLogRecord[];
  comfortClub: ComfortClubRecord[];
  nfcTags: NfcTagRecord[];
  seals: ProvenanceSealRecord[];
  vault: Record<string, VaultConnectionStored>;
  promoBanner: PromoBannerRecord;
  brandProfile: BrandProfileRecord;
  operatorSignups: OperatorSignupRecord[];
  sandboxActive: boolean;
  approvals: OutboundApprovalRecord[];
  telnyxEvents: TelnyxCallEventRecord[];
}

const DATA_DIR = path.join(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'hvac-os-store.json');

const DEFAULT_PROMO_BANNER: PromoBannerRecord = {
  id: 'primary',
  headlineEn: '95F Heatwave AC Precision Tune-Up $69 | Up to 30% Federal Tax Credit + OUC/Duke Rebates',
  headlineEs: 'Mantenimiento AC Ola de Calor 95F por $69 | Hasta 30% Crédito Fiscal Federal + Reembolsos OUC/Duke',
  headlinePt: 'Revisão AC Onda de Calor 95F por $69 | Até 30% Crédito Fiscal Federal + Descontos OUC/Duke',
  ctaEn: 'Claim $69 Tune-Up',
  ctaEs: 'Reservar $69',
  ctaPt: 'Agendar $69',
  isActive: true,
  updatedAt: '2026-12-07T00:00:00.000Z',
};

const DEFAULT_BRAND_PROFILE: BrandProfileRecord = {
  id: 'primary',
  companyName: 'Central Florida Climate Craft',
  shortName: 'ClimateCraft',
  tagline: '20+ Years of Greater Orlando Climate Mastery',
  licenseNumber: 'FL-CAC1821904',
  dispatchPhone: '',
  serviceRegion: 'Orange, Osceola & Seminole Counties',
  googleReviewUrl: 'https://g.page/r/climatecraftfl/review',
  financingPartner: 'Wisetack Consumer Financing',
  tuneUpPromoCents: 6900n,
  neighborPromoCents: 4900n,
  updatedAt: '2026-12-07T00:00:00.000Z',
};

function createEmptyStore(): LocalStoreState {
  return {
    units: [],
    vans: [],
    jobs: [],
    diagnostics: [],
    refrigerantLogs: [],
    comfortClub: [],
    nfcTags: [],
    seals: [],
    vault: {},
    promoBanner: { ...DEFAULT_PROMO_BANNER },
    brandProfile: { ...DEFAULT_BRAND_PROFILE },
    operatorSignups: [],
    sandboxActive: false,
    approvals: [],
    telnyxEvents: [],
  };
}

function serializeStore(state: LocalStoreState): string {
  return JSON.stringify(
    state,
    (_key, value) => (typeof value === 'bigint' ? { __bigint: value.toString() } : value),
    2
  );
}

function deserializeStore(raw: string): LocalStoreState {
  const parsed = JSON.parse(raw, (_key, value) => {
    if (value && typeof value === 'object' && '__bigint' in value) {
      return BigInt((value as { __bigint: string }).__bigint);
    }
    return value;
  }) as Partial<LocalStoreState>;

  return {
    ...createEmptyStore(),
    ...parsed,
    promoBanner: parsed.promoBanner ?? { ...DEFAULT_PROMO_BANNER },
    brandProfile: parsed.brandProfile ?? { ...DEFAULT_BRAND_PROFILE },
    sandboxActive: Boolean(parsed.sandboxActive),
  };
}

function readLocalStore(): LocalStoreState {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(STORE_PATH)) {
    const initial = createEmptyStore();
    writeLocalStore(initial);
    return initial;
  }
  const raw = fs.readFileSync(STORE_PATH, 'utf8');
  return deserializeStore(raw);
}

function writeLocalStore(state: LocalStoreState): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const serialized = serializeStore(state);
  const tempPath = `${STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tempPath, serialized, 'utf8');
  try {
    fs.renameSync(tempPath, STORE_PATH);
  } catch {
    // Windows atomic rename fallback when another handle briefly inspects the target file
    fs.writeFileSync(STORE_PATH, serialized, 'utf8');
    if (fs.existsSync(tempPath)) {
      fs.rmSync(tempPath, { force: true });
    }
  }
}

function inferCountyFromZip(zipCode: string): string {
  if (zipCode.startsWith('347') && ['34741', '34743', '34744', '34746', '34769', '34771', '34772'].includes(zipCode)) {
    return 'Osceola';
  }
  if (['32771', '32773', '32746', '32701', '32708', '32765'].includes(zipCode)) {
    return 'Seminole';
  }
  return 'Orange';
}

export async function appendProvenanceSeal(
  entityType: string,
  entityId: string,
  payload: unknown
): Promise<ProvenanceSealRecord> {
  const pg = getPostgresDb();
  if (pg) {
    const previous = await pg
      .select()
      .from(schema.provenanceSeals)
      .orderBy(desc(schema.provenanceSeals.sequenceNumber))
      .limit(1);

    const prevRecord: ProvenanceSealRecord | null = previous[0]
      ? {
          sequenceNumber: previous[0].sequenceNumber,
          recordCode: previous[0].recordCode,
          entityType: previous[0].entityType,
          entityId: previous[0].entityId,
          previousDigest: previous[0].previousDigest,
          canonicalDigest: previous[0].canonicalDigest,
          signature: previous[0].signature,
          remoteReceipt: previous[0].remoteReceipt,
          createdAt: previous[0].createdAt.toISOString(),
        }
      : null;

    const seal = await createProvenanceSeal({
      sequenceNumber: (prevRecord?.sequenceNumber ?? 0) + 1,
      previousSeal: prevRecord,
      entityType,
      entityId,
      payload,
    });

    await pg.insert(schema.provenanceSeals).values({
      recordCode: seal.recordCode,
      entityType: seal.entityType,
      entityId: seal.entityId,
      previousDigest: seal.previousDigest,
      canonicalDigest: seal.canonicalDigest,
      signature: seal.signature,
      remoteReceipt: seal.remoteReceipt,
    });

    return seal;
  }

  const store = readLocalStore();
  const prevSeal = store.seals[store.seals.length - 1] ?? null;
  const seal = await createProvenanceSeal({
    sequenceNumber: store.seals.length + 1,
    previousSeal: prevSeal,
    entityType,
    entityId,
    payload,
  });
  store.seals.push(seal);
  writeLocalStore(store);
  return seal;
}

export async function getStorageDiagnostics(): Promise<{
  storageMode: 'postgres' | 'local-file';
  provenanceIntegrity: { valid: boolean; count: number; brokenAtSequence?: number };
  vaultKeyStatus: { configuredViaEnv: boolean; warning: string | null };
}> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg.select().from(schema.provenanceSeals);
    const mapped: ProvenanceSealRecord[] = rows.map((r) => ({
      sequenceNumber: r.sequenceNumber,
      recordCode: r.recordCode,
      entityType: r.entityType,
      entityId: r.entityId,
      previousDigest: r.previousDigest,
      canonicalDigest: r.canonicalDigest,
      signature: r.signature,
      remoteReceipt: r.remoteReceipt,
      createdAt: r.createdAt.toISOString(),
    }));
    return {
      storageMode: 'postgres',
      provenanceIntegrity: verifySealChain(mapped),
      vaultKeyStatus: getVaultKeyStatus(),
    };
  }

  const store = readLocalStore();
  return {
    storageMode: hasDatabaseUrl() ? 'postgres' : 'local-file',
    provenanceIntegrity: verifySealChain(store.seals),
    vaultKeyStatus: getVaultKeyStatus(),
  };
}

export async function getPromoBanner(): Promise<PromoBannerRecord> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg.select().from(schema.promoBanners).where(eq(schema.promoBanners.id, 'primary')).limit(1);
    if (rows[0]) {
      return {
        id: rows[0].id,
        headlineEn: rows[0].headlineEn,
        headlineEs: rows[0].headlineEs,
        headlinePt: rows[0].headlinePt,
        ctaEn: rows[0].ctaEn,
        ctaEs: rows[0].ctaEs,
        ctaPt: rows[0].ctaPt,
        isActive: rows[0].isActive,
        updatedAt: rows[0].updatedAt.toISOString(),
      };
    }
    return DEFAULT_PROMO_BANNER;
  }
  return readLocalStore().promoBanner;
}

export async function updatePromoBanner(
  input: Omit<PromoBannerRecord, 'id' | 'updatedAt'>
): Promise<PromoBannerRecord> {
  const updated: PromoBannerRecord = {
    id: 'primary',
    ...input,
    updatedAt: new Date().toISOString(),
  };
  const pg = getPostgresDb();
  if (pg) {
    await pg
      .insert(schema.promoBanners)
      .values({ ...updated, updatedAt: new Date(updated.updatedAt) })
      .onConflictDoUpdate({
        target: schema.promoBanners.id,
        set: {
          headlineEn: updated.headlineEn,
          headlineEs: updated.headlineEs,
          headlinePt: updated.headlinePt,
          ctaEn: updated.ctaEn,
          ctaEs: updated.ctaEs,
          ctaPt: updated.ctaPt,
          isActive: updated.isActive,
          updatedAt: new Date(updated.updatedAt),
        },
      });
    return updated;
  }
  const store = readLocalStore();
  store.promoBanner = updated;
  writeLocalStore(store);
  return updated;
}

export async function createDispatchJob(input: {
  homeownerName: string;
  homeownerPhone: string;
  preferredLanguage: LanguageCode;
  propertyAddress: string;
  city: string;
  zipCode: string;
  utilityProvider: 'OUC' | 'Duke' | 'KUA';
  unitId?: string | null;
  symptomCode: string;
  urgencyLevel: UrgencyLevel;
  indoorTempF?: number | null;
  vulnerableOccupants?: boolean;
  notes?: string | null;
  photoDataUrl?: string | null;
  sourceChannel?: string;
}): Promise<{ job: DispatchJobRecord; verifiedRecordCode: string }> {
  const now = new Date().toISOString();
  const id = `JOB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const trackingCode = `CC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const scheduledWindow =
    input.urgencyLevel === 'emergency'
      ? 'Priority 60-90 Min Emergency Dispatch'
      : input.urgencyLevel === 'urgent'
        ? 'Same-Day Afternoon Window (2:00 PM - 5:00 PM)'
        : 'Next Available Maintenance Slot (8:00 AM - 11:00 AM)';

  const county = inferCountyFromZip(input.zipCode);

  const job: DispatchJobRecord = {
    id,
    trackingCode,
    homeownerName: input.homeownerName,
    homeownerPhone: input.homeownerPhone,
    preferredLanguage: input.preferredLanguage,
    propertyAddress: input.propertyAddress,
    city: input.city,
    zipCode: input.zipCode,
    county,
    utilityProvider: input.utilityProvider,
    unitId: input.unitId ?? null,
    symptomCode: input.symptomCode,
    urgencyLevel: input.urgencyLevel,
    indoorTempF: input.indoorTempF ?? null,
    vulnerableOccupants: Boolean(input.vulnerableOccupants),
    notes: input.notes ?? null,
    photoDataUrl: input.photoDataUrl ?? null,
    assignedVanId: null,
    assignedTechName: null,
    assignedTechLicense: null,
    status: 'confirmed',
    scheduledWindow,
    sourceChannel: input.sourceChannel ?? 'web',
    createdAt: now,
    updatedAt: now,
  };

  const pg = getPostgresDb();
  if (pg) {
    const vans = await pg.select().from(schema.serviceVans).limit(1);
    if (vans[0]) {
      job.assignedVanId = vans[0].id;
      job.assignedTechName = vans[0].techName;
      job.assignedTechLicense = vans[0].techLicense;
      job.status = 'assigned';
    }
    await pg.insert(schema.dispatchJobs).values({
      ...job,
      createdAt: new Date(now),
      updatedAt: new Date(now),
    });
  } else {
    const store = readLocalStore();
    const availableVan = store.vans.find((v) => v.status === 'available') ?? store.vans[0];
    if (availableVan) {
      job.assignedVanId = availableVan.id;
      job.assignedTechName = availableVan.techName;
      job.assignedTechLicense = availableVan.techLicense;
      job.status = 'assigned';
    }
    store.jobs.unshift(job);
    writeLocalStore(store);
  }

  const seal = await appendProvenanceSeal('dispatch_job', job.id, {
    trackingCode: job.trackingCode,
    city: job.city,
    zipCode: job.zipCode,
    symptomCode: job.symptomCode,
    urgencyLevel: job.urgencyLevel,
  });

  return { job, verifiedRecordCode: seal.recordCode };
}

export async function listDispatchJobs(trackingCode?: string): Promise<DispatchJobRecord[]> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = trackingCode
      ? await pg
          .select()
          .from(schema.dispatchJobs)
          .where(eq(schema.dispatchJobs.trackingCode, trackingCode))
          .orderBy(desc(schema.dispatchJobs.createdAt))
      : await pg.select().from(schema.dispatchJobs).orderBy(desc(schema.dispatchJobs.createdAt)).limit(50);

    return rows.map((r) => ({
      id: r.id,
      trackingCode: r.trackingCode,
      homeownerName: r.homeownerName,
      homeownerPhone: r.homeownerPhone,
      preferredLanguage: r.preferredLanguage as LanguageCode,
      propertyAddress: r.propertyAddress,
      city: r.city,
      zipCode: r.zipCode,
      county: r.county,
      utilityProvider: (r.utilityProvider as 'OUC' | 'Duke' | 'KUA') ?? 'OUC',
      unitId: r.unitId,
      symptomCode: r.symptomCode,
      urgencyLevel: r.urgencyLevel as UrgencyLevel,
      indoorTempF: r.indoorTempF,
      vulnerableOccupants: r.vulnerableOccupants,
      notes: r.notes,
      photoDataUrl: r.photoDataUrl,
      assignedVanId: r.assignedVanId,
      assignedTechName: r.assignedTechName,
      assignedTechLicense: r.assignedTechLicense,
      status: r.status as JobStatus,
      scheduledWindow: r.scheduledWindow,
      sourceChannel: r.sourceChannel,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }));
  }

  const jobs = readLocalStore().jobs;
  if (trackingCode) {
    return jobs.filter((j) => j.trackingCode.toUpperCase() === trackingCode.toUpperCase());
  }
  return jobs;
}

export async function updateDispatchJobStatus(params: {
  jobId: string;
  status: JobStatus;
  assignedVanId?: string;
  assignedTechName?: string;
  assignedTechLicense?: string;
}): Promise<DispatchJobRecord | null> {
  const now = new Date().toISOString();
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg
      .update(schema.dispatchJobs)
      .set({
        status: params.status,
        ...(params.assignedVanId ? { assignedVanId: params.assignedVanId } : {}),
        ...(params.assignedTechName ? { assignedTechName: params.assignedTechName } : {}),
        ...(params.assignedTechLicense ? { assignedTechLicense: params.assignedTechLicense } : {}),
        updatedAt: new Date(now),
      })
      .where(eq(schema.dispatchJobs.id, params.jobId))
      .returning();
    if (!rows[0]) return null;
    const r = rows[0];
    return {
      id: r.id,
      trackingCode: r.trackingCode,
      homeownerName: r.homeownerName,
      homeownerPhone: r.homeownerPhone,
      preferredLanguage: r.preferredLanguage as LanguageCode,
      propertyAddress: r.propertyAddress,
      city: r.city,
      zipCode: r.zipCode,
      county: r.county,
      utilityProvider: (r.utilityProvider as 'OUC' | 'Duke' | 'KUA') ?? 'OUC',
      unitId: r.unitId,
      symptomCode: r.symptomCode,
      urgencyLevel: r.urgencyLevel as UrgencyLevel,
      indoorTempF: r.indoorTempF,
      vulnerableOccupants: r.vulnerableOccupants,
      notes: r.notes,
      photoDataUrl: r.photoDataUrl,
      assignedVanId: r.assignedVanId,
      assignedTechName: r.assignedTechName,
      assignedTechLicense: r.assignedTechLicense,
      status: r.status as JobStatus,
      scheduledWindow: r.scheduledWindow,
      sourceChannel: r.sourceChannel,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    };
  }

  const store = readLocalStore();
  const idx = store.jobs.findIndex((j) => j.id === params.jobId);
  if (idx === -1) return null;
  store.jobs[idx] = {
    ...store.jobs[idx],
    status: params.status,
    ...(params.assignedVanId ? { assignedVanId: params.assignedVanId } : {}),
    ...(params.assignedTechName ? { assignedTechName: params.assignedTechName } : {}),
    ...(params.assignedTechLicense ? { assignedTechLicense: params.assignedTechLicense } : {}),
    updatedAt: now,
  };
  writeLocalStore(store);
  return store.jobs[idx];
}

export async function createDiagnosticAndRefrigerantLog(input: {
  jobId?: string | null;
  unitId: string;
  techName: string;
  epaCertNumber: string;
  superheatTenths: number;
  subcoolingTenths: number;
  supplyTempTenths: number;
  returnTempTenths: number;
  staticPressureHundredths: number;
  capacitorRatedUf: number;
  capacitorMeasuredUf: number;
  floatSwitchOk: boolean;
  drainLineCleared: boolean;
  summaryNotes: string;
  photoDataUrl?: string | null;
  refrigerant?: {
    refrigerantType: string;
    actionType: 'recovered' | 'charged' | 'leak_check_only';
    ouncesAmount: number;
    cylinderSerial: string;
    a2lSensorVerified: boolean;
  } | null;
}): Promise<{ diagnostic: DiagnosticLogRecord; refrigerantLog: RefrigerantLogRecord | null }> {
  const now = new Date().toISOString();
  const diagId = `DIAG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const deltaTTenths = Math.abs(input.returnTempTenths - input.supplyTempTenths);

  const diagSeal = await appendProvenanceSeal('diagnostic', diagId, {
    unitId: input.unitId,
    techName: input.techName,
    superheatTenths: input.superheatTenths,
    subcoolingTenths: input.subcoolingTenths,
    deltaTTenths,
    staticPressureHundredths: input.staticPressureHundredths,
  });

  const diagnostic: DiagnosticLogRecord = {
    id: diagId,
    jobId: input.jobId ?? null,
    unitId: input.unitId,
    techName: input.techName,
    superheatTenths: input.superheatTenths,
    subcoolingTenths: input.subcoolingTenths,
    supplyTempTenths: input.supplyTempTenths,
    returnTempTenths: input.returnTempTenths,
    deltaTTenths,
    staticPressureHundredths: input.staticPressureHundredths,
    capacitorRatedUf: input.capacitorRatedUf,
    capacitorMeasuredUf: input.capacitorMeasuredUf,
    floatSwitchOk: input.floatSwitchOk,
    drainLineCleared: input.drainLineCleared,
    summaryNotes: input.summaryNotes,
    photoDataUrl: input.photoDataUrl ?? null,
    verifiedRecordCode: diagSeal.recordCode,
    createdAt: now,
  };

  let refrigerantLog: RefrigerantLogRecord | null = null;
  if (input.refrigerant) {
    const refId = `REF-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const refSeal = await appendProvenanceSeal('refrigerant_log', refId, {
      unitId: input.unitId,
      epaCertNumber: input.epaCertNumber,
      refrigerantType: input.refrigerant.refrigerantType,
      actionType: input.refrigerant.actionType,
      ouncesAmount: input.refrigerant.ouncesAmount,
      cylinderSerial: input.refrigerant.cylinderSerial,
    });

    refrigerantLog = {
      id: refId,
      diagnosticLogId: diagId,
      unitId: input.unitId,
      techName: input.techName,
      epaCertNumber: input.epaCertNumber,
      refrigerantType: input.refrigerant.refrigerantType,
      actionType: input.refrigerant.actionType,
      ouncesAmount: input.refrigerant.ouncesAmount,
      cylinderSerial: input.refrigerant.cylinderSerial,
      a2lSensorVerified: input.refrigerant.a2lSensorVerified,
      verifiedRecordCode: refSeal.recordCode,
      createdAt: now,
    };
  }

  const pg = getPostgresDb();
  if (pg) {
    await pg.insert(schema.diagnosticLogs).values({
      ...diagnostic,
      createdAt: new Date(now),
    });
    if (refrigerantLog) {
      await pg.insert(schema.refrigerantLogs).values({
        ...refrigerantLog,
        createdAt: new Date(now),
      });
    }
    if (input.jobId) {
      await pg
        .update(schema.dispatchJobs)
        .set({ status: 'completed', updatedAt: new Date(now) })
        .where(eq(schema.dispatchJobs.id, input.jobId));
    }
    return { diagnostic, refrigerantLog };
  }

  const store = readLocalStore();
  store.diagnostics.unshift(diagnostic);
  if (refrigerantLog) {
    store.refrigerantLogs.unshift(refrigerantLog);
  }
  if (input.jobId) {
    const jobIdx = store.jobs.findIndex((j) => j.id === input.jobId);
    if (jobIdx !== -1) {
      store.jobs[jobIdx].status = 'completed';
      store.jobs[jobIdx].updatedAt = now;
    }
  }
  writeLocalStore(store);
  return { diagnostic, refrigerantLog };
}

export async function listDiagnostics(unitId?: string): Promise<{
  diagnostics: DiagnosticLogRecord[];
  refrigerantLogs: RefrigerantLogRecord[];
}> {
  const pg = getPostgresDb();
  if (pg) {
    const diagRows = unitId
      ? await pg
          .select()
          .from(schema.diagnosticLogs)
          .where(eq(schema.diagnosticLogs.unitId, unitId))
          .orderBy(desc(schema.diagnosticLogs.createdAt))
      : await pg.select().from(schema.diagnosticLogs).orderBy(desc(schema.diagnosticLogs.createdAt)).limit(50);

    const refRows = unitId
      ? await pg
          .select()
          .from(schema.refrigerantLogs)
          .where(eq(schema.refrigerantLogs.unitId, unitId))
          .orderBy(desc(schema.refrigerantLogs.createdAt))
      : await pg.select().from(schema.refrigerantLogs).orderBy(desc(schema.refrigerantLogs.createdAt)).limit(50);

    return {
      diagnostics: diagRows.map((d) => ({ ...d, createdAt: d.createdAt.toISOString() })),
      refrigerantLogs: refRows.map((r) => ({
        ...r,
        actionType: r.actionType as 'recovered' | 'charged' | 'leak_check_only',
        createdAt: r.createdAt.toISOString(),
      })),
    };
  }

  const store = readLocalStore();
  return {
    diagnostics: unitId ? store.diagnostics.filter((d) => d.unitId === unitId) : store.diagnostics,
    refrigerantLogs: unitId ? store.refrigerantLogs.filter((r) => r.unitId === unitId) : store.refrigerantLogs,
  };
}

export async function stageOutboundApproval(input: {
  channel: ApprovalChannel;
  recipient: string;
  language: LanguageCode;
  subject: string;
  body: string;
  relatedEntityId?: string | null;
  agentName: string;
}): Promise<OutboundApprovalRecord> {
  const now = new Date().toISOString();
  const record: OutboundApprovalRecord = {
    id: `APR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    channel: input.channel,
    recipient: input.recipient,
    language: input.language,
    subject: input.subject,
    body: input.body,
    relatedEntityId: input.relatedEntityId ?? null,
    agentName: input.agentName,
    status: 'pending',
    decisionNote: null,
    createdAt: now,
    decidedAt: null,
  };

  const pg = getPostgresDb();
  if (pg) {
    await pg.insert(schema.outboundApprovalQueue).values({
      ...record,
      createdAt: new Date(now),
      decidedAt: null,
    });
    return record;
  }

  const store = readLocalStore();
  store.approvals.unshift(record);
  writeLocalStore(store);
  return record;
}

export async function listOutboundApprovals(): Promise<OutboundApprovalRecord[]> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg
      .select()
      .from(schema.outboundApprovalQueue)
      .orderBy(desc(schema.outboundApprovalQueue.createdAt))
      .limit(100);
    return rows.map((r) => ({
      ...r,
      channel: r.channel as ApprovalChannel,
      language: r.language as LanguageCode,
      status: r.status as 'pending' | 'approved' | 'dispatched' | 'rejected',
      createdAt: r.createdAt.toISOString(),
      decidedAt: r.decidedAt ? r.decidedAt.toISOString() : null,
    }));
  }
  return readLocalStore().approvals;
}

export async function decideOutboundApproval(params: {
  id: string;
  decision: 'approve' | 'reject';
  note?: string;
}): Promise<OutboundApprovalRecord | null> {
  const now = new Date().toISOString();
  const nextStatus = params.decision === 'approve' ? 'approved' : 'rejected';

  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg
      .update(schema.outboundApprovalQueue)
      .set({
        status: nextStatus,
        decisionNote: params.note ?? null,
        decidedAt: new Date(now),
      })
      .where(eq(schema.outboundApprovalQueue.id, params.id))
      .returning();
    if (!rows[0]) return null;
    const r = rows[0];
    return {
      ...r,
      channel: r.channel as ApprovalChannel,
      language: r.language as LanguageCode,
      status: r.status as 'pending' | 'approved' | 'dispatched' | 'rejected',
      createdAt: r.createdAt.toISOString(),
      decidedAt: r.decidedAt ? r.decidedAt.toISOString() : null,
    };
  }

  const store = readLocalStore();
  const idx = store.approvals.findIndex((a) => a.id.toUpperCase() === params.id.toUpperCase());
  if (idx === -1) return null;
  store.approvals[idx] = {
    ...store.approvals[idx],
    status: nextStatus,
    decisionNote: params.note ?? null,
    decidedAt: now,
  };
  writeLocalStore(store);
  return store.approvals[idx];
}

export async function markApprovalDispatched(id: string, note: string): Promise<void> {
  const pg = getPostgresDb();
  if (pg) {
    await pg
      .update(schema.outboundApprovalQueue)
      .set({ status: 'dispatched', decisionNote: note })
      .where(eq(schema.outboundApprovalQueue.id, id));
    return;
  }
  const store = readLocalStore();
  const idx = store.approvals.findIndex((a) => a.id === id);
  if (idx !== -1) {
    store.approvals[idx].status = 'dispatched';
    store.approvals[idx].decisionNote = note;
    writeLocalStore(store);
  }
}

export async function saveVaultConnection(
  providerKey: VaultProviderKey,
  values: Record<string, string>
): Promise<{ configuredFields: string[]; updatedAt: string }> {
  // Merge with existing decrypted values when user leaves masked/blank secret fields untouched
  const existing = await getDecryptedVaultValues(providerKey);
  const merged: Record<string, string> = { ...existing };

  for (const [k, v] of Object.entries(values)) {
    const trimmed = v.trim();
    if (trimmed && !trimmed.includes('****')) {
      merged[k] = trimmed;
    } else if (trimmed === '') {
      // Allow explicit clearing only if key wasn't masked
      if (!existing[k]) {
        delete merged[k];
      }
    }
  }

  const configuredFields = Object.keys(merged).filter((k) => Boolean(merged[k]));
  const envelope = encryptVaultPayload(merged);
  const now = new Date().toISOString();

  const stored: VaultConnectionStored = {
    providerKey,
    encryptedPayload: envelope.encryptedPayload,
    ivHex: envelope.ivHex,
    authTagHex: envelope.authTagHex,
    configuredFields,
    lastTestedAt: null,
    lastTestStatus: 'untested',
    lastTestMessage: null,
    updatedAt: now,
  };

  const pg = getPostgresDb();
  if (pg) {
    await pg
      .insert(schema.vaultConnections)
      .values({
        providerKey,
        encryptedPayload: stored.encryptedPayload,
        ivHex: stored.ivHex,
        authTagHex: stored.authTagHex,
        configuredFields,
        lastTestStatus: 'untested',
        updatedAt: new Date(now),
      })
      .onConflictDoUpdate({
        target: schema.vaultConnections.providerKey,
        set: {
          encryptedPayload: stored.encryptedPayload,
          ivHex: stored.ivHex,
          authTagHex: stored.authTagHex,
          configuredFields,
          updatedAt: new Date(now),
        },
      });
    return { configuredFields, updatedAt: now };
  }

  const store = readLocalStore();
  store.vault[providerKey] = stored;
  writeLocalStore(store);
  return { configuredFields, updatedAt: now };
}

export async function getDecryptedVaultValues(providerKey: VaultProviderKey): Promise<Record<string, string>> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg
      .select()
      .from(schema.vaultConnections)
      .where(eq(schema.vaultConnections.providerKey, providerKey))
      .limit(1);
    if (!rows[0]) return {};
    try {
      return decryptVaultPayload({
        encryptedPayload: rows[0].encryptedPayload,
        ivHex: rows[0].ivHex,
        authTagHex: rows[0].authTagHex,
      });
    } catch {
      return {};
    }
  }

  const stored = readLocalStore().vault[providerKey];
  if (!stored) return {};
  try {
    return decryptVaultPayload({
      encryptedPayload: stored.encryptedPayload,
      ivHex: stored.ivHex,
      authTagHex: stored.authTagHex,
    });
  } catch {
    return {};
  }
}

export async function updateVaultTestResult(
  providerKey: VaultProviderKey,
  status: 'ok' | 'error',
  message: string
): Promise<void> {
  const now = new Date().toISOString();
  const pg = getPostgresDb();
  if (pg) {
    await pg
      .update(schema.vaultConnections)
      .set({
        lastTestedAt: new Date(now),
        lastTestStatus: status,
        lastTestMessage: message,
      })
      .where(eq(schema.vaultConnections.providerKey, providerKey));
    return;
  }
  const store = readLocalStore();
  if (store.vault[providerKey]) {
    store.vault[providerKey].lastTestedAt = now;
    store.vault[providerKey].lastTestStatus = status;
    store.vault[providerKey].lastTestMessage = message;
    writeLocalStore(store);
  }
}

export async function listMaskedVaultProviders(): Promise<
  Array<{
    providerKey: VaultProviderKey;
    title: string;
    description: string;
    configuredFields: string[];
    maskedValues: Record<string, string>;
    lastTestedAt: string | null;
    lastTestStatus: 'ok' | 'error' | 'untested';
    lastTestMessage: string | null;
    updatedAt: string | null;
  }>
> {
  const pg = getPostgresDb();
  const storedMap: Record<string, VaultConnectionStored> = {};

  if (pg) {
    const rows = await pg.select().from(schema.vaultConnections);
    for (const r of rows) {
      storedMap[r.providerKey] = {
        providerKey: r.providerKey as VaultProviderKey,
        encryptedPayload: r.encryptedPayload,
        ivHex: r.ivHex,
        authTagHex: r.authTagHex,
        configuredFields: r.configuredFields,
        lastTestedAt: r.lastTestedAt ? r.lastTestedAt.toISOString() : null,
        lastTestStatus: (r.lastTestStatus as 'ok' | 'error' | 'untested') ?? 'untested',
        lastTestMessage: r.lastTestMessage,
        updatedAt: r.updatedAt.toISOString(),
      };
    }
  } else {
    Object.assign(storedMap, readLocalStore().vault);
  }

  return VAULT_PROVIDER_DEFINITIONS.map((def) => {
    const stored = storedMap[def.providerKey];
    let decrypted: Record<string, string> = {};
    if (stored) {
      try {
        decrypted = decryptVaultPayload(stored);
      } catch {
        decrypted = {};
      }
    }

    const maskedValues: Record<string, string> = {};
    for (const field of def.fields) {
      const raw = decrypted[field.key] ?? '';
      maskedValues[field.key] = field.secret ? maskSecretValue(raw) : raw;
    }

    return {
      providerKey: def.providerKey,
      title: def.title,
      description: def.description,
      configuredFields: stored?.configuredFields ?? [],
      maskedValues,
      lastTestedAt: stored?.lastTestedAt ?? null,
      lastTestStatus: stored?.lastTestStatus ?? 'untested',
      lastTestMessage: stored?.lastTestMessage ?? null,
      updatedAt: stored?.updatedAt ?? null,
    };
  });
}

export async function resolveNfcTag(tagType: string, tagId: string): Promise<{
  tag: NfcTagRecord | null;
  unit: HvacUnitRecord | null;
  van: ServiceVanRecord | null;
  diagnostics: DiagnosticLogRecord[];
  refrigerantLogs: RefrigerantLogRecord[];
}> {
  const store = readLocalStore();
  const pg = getPostgresDb();

  if (pg) {
    const tags = await pg
      .select()
      .from(schema.nfcTags)
      .where(eq(schema.nfcTags.tagId, tagId))
      .limit(1);
    const matched = tags.find((t) => t.tagType === tagType) ?? null;
    if (matched) {
      await pg
        .update(schema.nfcTags)
        .set({ scanCount: matched.scanCount + 1, lastScannedAt: new Date() })
        .where(eq(schema.nfcTags.id, matched.id));

      const unitRows =
        tagType === 'unit'
          ? await pg.select().from(schema.hvacUnits).where(eq(schema.hvacUnits.id, matched.targetEntityId)).limit(1)
          : [];
      const vanRows =
        tagType === 'van'
          ? await pg.select().from(schema.serviceVans).where(eq(schema.serviceVans.id, matched.targetEntityId)).limit(1)
          : [];
      const diagData = tagType === 'unit' ? await listDiagnostics(matched.targetEntityId) : { diagnostics: [], refrigerantLogs: [] };

      return {
        tag: {
          id: matched.id,
          tagType: matched.tagType as 'unit' | 'tech' | 'van' | 'promo',
          tagId: matched.tagId,
          targetEntityId: matched.targetEntityId,
          label: matched.label,
          metadata: matched.metadata,
          scanCount: matched.scanCount + 1,
          lastScannedAt: new Date().toISOString(),
          createdAt: matched.createdAt.toISOString(),
        },
        unit: unitRows[0]
          ? {
              id: unitRows[0].id,
              unitLabel: unitRows[0].unitLabel,
              manufacturer: unitRows[0].manufacturer,
              modelNumber: unitRows[0].modelNumber,
              serialNumber: unitRows[0].serialNumber,
              tonnageTenths: unitRows[0].tonnageTenths,
              seer2Tenths: unitRows[0].seer2Tenths,
              refrigerantType: unitRows[0].refrigerantType,
              filterSize: unitRows[0].filterSize,
              installYear: unitRows[0].installYear,
              warrantyExpiresAt: unitRows[0].warrantyExpiresAt,
              nfcTagId: unitRows[0].nfcTagId,
              city: String(matched.metadata.city ?? 'Orlando'),
              zipCode: String(matched.metadata.zipCode ?? '32827'),
              utilityProvider: (matched.metadata.utilityProvider as 'OUC' | 'Duke' | 'KUA') ?? 'OUC',
            }
          : null,
        van: vanRows[0]
          ? {
              id: vanRows[0].id,
              vanCode: vanRows[0].vanCode,
              techName: vanRows[0].techName,
              techLicense: vanRows[0].techLicense,
              countyZone: vanRows[0].countyZone,
              status: vanRows[0].status as ServiceVanRecord['status'],
              lastAuditAt: vanRows[0].lastAuditAt ? vanRows[0].lastAuditAt.toISOString() : null,
              stockAudit: vanRows[0].stockAudit,
            }
          : null,
        diagnostics: diagData.diagnostics,
        refrigerantLogs: diagData.refrigerantLogs,
      };
    }
    return { tag: null, unit: null, van: null, diagnostics: [], refrigerantLogs: [] };
  }

  const idx = store.nfcTags.findIndex((t) => t.tagType === tagType && t.tagId === tagId);
  if (idx === -1) {
    return { tag: null, unit: null, van: null, diagnostics: [], refrigerantLogs: [] };
  }
  store.nfcTags[idx].scanCount += 1;
  store.nfcTags[idx].lastScannedAt = new Date().toISOString();
  writeLocalStore(store);

  const tag = store.nfcTags[idx];
  const unit = tagType === 'unit' ? store.units.find((u) => u.id === tag.targetEntityId) ?? null : null;
  const van = tagType === 'van' ? store.vans.find((v) => v.id === tag.targetEntityId) ?? null : null;
  const diagnostics = tagType === 'unit' ? store.diagnostics.filter((d) => d.unitId === tag.targetEntityId) : [];
  const refrigerantLogs =
    tagType === 'unit' ? store.refrigerantLogs.filter((r) => r.unitId === tag.targetEntityId) : [];

  return { tag, unit, van, diagnostics, refrigerantLogs };
}

export async function registerNfcEntity(input: {
  tagType: 'unit' | 'tech' | 'van' | 'promo';
  tagId: string;
  label: string;
  metadata?: Record<string, string | number | boolean>;
  unitSpecs?: Omit<HvacUnitRecord, 'id' | 'nfcTagId'>;
  vanSpecs?: Omit<ServiceVanRecord, 'id' | 'lastAuditAt' | 'stockAudit'>;
}): Promise<{ tag: NfcTagRecord; targetEntityId: string }> {
  const now = new Date().toISOString();
  const store = readLocalStore();
  let targetEntityId = input.tagId;

  if (input.tagType === 'unit' && input.unitSpecs) {
    targetEntityId = `UNIT-${input.tagId}`;
    const unit: HvacUnitRecord = {
      id: targetEntityId,
      nfcTagId: input.tagId,
      ...input.unitSpecs,
    };
    const existingIdx = store.units.findIndex((u) => u.id === targetEntityId);
    if (existingIdx >= 0) store.units[existingIdx] = unit;
    else store.units.push(unit);
  }

  if (input.tagType === 'van' && input.vanSpecs) {
    targetEntityId = `VAN-${input.tagId}`;
    const van: ServiceVanRecord = {
      id: targetEntityId,
      lastAuditAt: now,
      stockAudit: {},
      ...input.vanSpecs,
    };
    const existingIdx = store.vans.findIndex((v) => v.id === targetEntityId);
    if (existingIdx >= 0) store.vans[existingIdx] = van;
    else store.vans.push(van);
  }

  const tag: NfcTagRecord = {
    id: `NFC-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    tagType: input.tagType,
    tagId: input.tagId,
    targetEntityId,
    label: input.label,
    metadata: input.metadata ?? {},
    scanCount: 0,
    lastScannedAt: null,
    createdAt: now,
  };

  const tagIdx = store.nfcTags.findIndex((t) => t.tagType === input.tagType && t.tagId === input.tagId);
  if (tagIdx >= 0) store.nfcTags[tagIdx] = { ...store.nfcTags[tagIdx], ...tag, id: store.nfcTags[tagIdx].id };
  else store.nfcTags.push(tag);

  writeLocalStore(store);
  return { tag, targetEntityId };
}

export async function updateVanStockAudit(
  vanId: string,
  stockAudit: Record<string, number>
): Promise<ServiceVanRecord | null> {
  const now = new Date().toISOString();
  const store = readLocalStore();
  const idx = store.vans.findIndex((v) => v.id === vanId || v.vanCode === vanId);
  if (idx === -1) return null;
  store.vans[idx].stockAudit = stockAudit;
  store.vans[idx].lastAuditAt = now;
  writeLocalStore(store);
  await appendProvenanceSeal('van_audit', store.vans[idx].id, { stockAudit, auditedAt: now });
  return store.vans[idx];
}

export async function createComfortClubMembership(input: {
  homeownerName: string;
  phone: string;
  email?: string | null;
  city: string;
  zipCode: string;
  planTier: 'essential' | 'priority_plus';
  filterSize: string;
}): Promise<ComfortClubRecord> {
  const now = new Date();
  const tuneUp = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const filterReminder = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const monthlyRateCents = input.planTier === 'priority_plus' ? 2_900n : 1_900n;

  const member: ComfortClubRecord = {
    id: `CLUB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    homeownerName: input.homeownerName,
    phone: input.phone,
    email: input.email ?? null,
    city: input.city,
    zipCode: input.zipCode,
    planTier: input.planTier,
    monthlyRateCents,
    filterSize: input.filterSize || '20x25x1',
    nextTuneUpDate: tuneUp,
    nextFilterReminderDate: filterReminder,
    status: 'active',
    createdAt: now.toISOString(),
  };

  const pg = getPostgresDb();
  if (pg) {
    await pg.insert(schema.comfortClubMemberships).values({
      ...member,
      createdAt: now,
    });
    return member;
  }

  const store = readLocalStore();
  store.comfortClub.unshift(member);
  writeLocalStore(store);
  return member;
}

export async function listComfortClubMembers(): Promise<ComfortClubRecord[]> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg
      .select()
      .from(schema.comfortClubMemberships)
      .orderBy(desc(schema.comfortClubMemberships.createdAt));
    return rows.map((r) => ({
      ...r,
      planTier: r.planTier as 'essential' | 'priority_plus',
      createdAt: r.createdAt.toISOString(),
    }));
  }
  return readLocalStore().comfortClub;
}

export async function recordTelnyxEvent(event: Omit<TelnyxCallEventRecord, 'id' | 'createdAt'>): Promise<TelnyxCallEventRecord> {
  const now = new Date().toISOString();
  const record: TelnyxCallEventRecord = {
    id: `TLX-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    ...event,
    createdAt: now,
  };
  const store = readLocalStore();
  store.telnyxEvents.unshift(record);
  writeLocalStore(store);
  return record;
}

export async function listServiceVans(): Promise<ServiceVanRecord[]> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg.select().from(schema.serviceVans);
    return rows.map((r) => ({
      id: r.id,
      vanCode: r.vanCode,
      techName: r.techName,
      techLicense: r.techLicense,
      countyZone: r.countyZone,
      status: r.status as ServiceVanRecord['status'],
      lastAuditAt: r.lastAuditAt ? r.lastAuditAt.toISOString() : null,
      stockAudit: r.stockAudit,
    }));
  }
  return readLocalStore().vans;
}

export async function getAdminOverviewSnapshot(): Promise<{
  jobs: DispatchJobRecord[];
  vans: ServiceVanRecord[];
  diagnostics: DiagnosticLogRecord[];
  refrigerantLogs: RefrigerantLogRecord[];
  approvals: OutboundApprovalRecord[];
  comfortClub: ComfortClubRecord[];
  nfcTags: NfcTagRecord[];
  telnyxEvents: TelnyxCallEventRecord[];
  operatorSignups: OperatorSignupRecord[];
  sealsCount: number;
  sandboxActive: boolean;
  storageDiagnostics: Awaited<ReturnType<typeof getStorageDiagnostics>>;
}> {
  const [jobs, vans, diagData, approvals, comfortClub, operatorSignups, storageDiagnostics] = await Promise.all([
    listDispatchJobs(),
    listServiceVans(),
    listDiagnostics(),
    listOutboundApprovals(),
    listComfortClubMembers(),
    listOperatorSignups(),
    getStorageDiagnostics(),
  ]);

  const store = readLocalStore();
  return {
    jobs,
    vans,
    diagnostics: diagData.diagnostics,
    refrigerantLogs: diagData.refrigerantLogs,
    approvals,
    comfortClub,
    nfcTags: store.nfcTags,
    telnyxEvents: store.telnyxEvents,
    operatorSignups,
    sealsCount: storageDiagnostics.provenanceIntegrity.count,
    sandboxActive: store.sandboxActive,
    storageDiagnostics,
  };
}

export async function getBrandProfile(): Promise<BrandProfileRecord> {
  const sanitizeBrand = (brand: BrandProfileRecord): BrandProfileRecord => ({
    ...brand,
    dispatchPhone: isPlaceholderPhone(brand.dispatchPhone) ? '' : brand.dispatchPhone,
  });

  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg
      .select()
      .from(schema.brandProfiles)
      .where(eq(schema.brandProfiles.id, 'primary'))
      .limit(1);
    if (rows[0]) {
      return sanitizeBrand({
        ...rows[0],
        updatedAt: rows[0].updatedAt.toISOString(),
      });
    }
    return DEFAULT_BRAND_PROFILE;
  }
  return sanitizeBrand(readLocalStore().brandProfile);
}

export async function updateBrandProfile(
  input: Omit<BrandProfileRecord, 'id' | 'updatedAt'>
): Promise<BrandProfileRecord> {
  const updated: BrandProfileRecord = {
    id: 'primary',
    ...input,
    updatedAt: new Date().toISOString(),
  };

  const pg = getPostgresDb();
  if (pg) {
    await pg
      .insert(schema.brandProfiles)
      .values({
        ...updated,
        updatedAt: new Date(updated.updatedAt),
      })
      .onConflictDoUpdate({
        target: schema.brandProfiles.id,
        set: {
          companyName: updated.companyName,
          shortName: updated.shortName,
          tagline: updated.tagline,
          licenseNumber: updated.licenseNumber,
          dispatchPhone: updated.dispatchPhone,
          serviceRegion: updated.serviceRegion,
          googleReviewUrl: updated.googleReviewUrl,
          financingPartner: updated.financingPartner,
          tuneUpPromoCents: updated.tuneUpPromoCents,
          neighborPromoCents: updated.neighborPromoCents,
          updatedAt: new Date(updated.updatedAt),
        },
      });
    return updated;
  }

  const store = readLocalStore();
  store.brandProfile = updated;
  writeLocalStore(store);
  return updated;
}

export async function listNfcTags(): Promise<NfcTagRecord[]> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg.select().from(schema.nfcTags).orderBy(desc(schema.nfcTags.createdAt));
    return rows.map((r) => ({
      id: r.id,
      tagType: r.tagType as NfcTagRecord['tagType'],
      tagId: r.tagId,
      targetEntityId: r.targetEntityId,
      label: r.label,
      metadata: r.metadata,
      scanCount: r.scanCount,
      lastScannedAt: r.lastScannedAt ? r.lastScannedAt.toISOString() : null,
      createdAt: r.createdAt.toISOString(),
    }));
  }
  return readLocalStore().nfcTags;
}

export async function loadWalkthroughSandbox(): Promise<{
  sandboxActive: boolean;
  unitsCreated: number;
  tagsCreated: number;
  jobsCreated: number;
}> {
  const store = readLocalStore();
  store.sandboxActive = true;
  writeLocalStore(store);

  await registerNfcEntity({
    tagType: 'unit',
    tagId: 'UNIT-CLIMATE-01',
    label: 'Lake Nona 4.0-Ton Variable-Speed Heat Pump (Sandbox)',
    metadata: { city: 'Lake Nona', zipCode: '32827', utilityProvider: 'OUC', sandbox: true },
    unitSpecs: {
      unitLabel: 'Laureate Park 4.0T Inverter Heat Pump',
      manufacturer: 'Carrier Infinity',
      modelNumber: '25VNA848A003',
      serialNumber: '3124E88412',
      tonnageTenths: 40,
      seer2Tenths: 185,
      refrigerantType: 'R-454B',
      filterSize: '20x25x4 MERV-13',
      installYear: 2024,
      warrantyExpiresAt: '2034-06-15',
      city: 'Lake Nona',
      zipCode: '32827',
      utilityProvider: 'OUC',
    },
  });

  await registerNfcEntity({
    tagType: 'van',
    tagId: 'VAN-407-01',
    label: 'Service Van #1 - South Orange & Lake Nona (Sandbox)',
    metadata: { countyZone: 'Orange / Osceola', sandbox: true },
    vanSpecs: {
      vanCode: 'VAN-407-01',
      techName: 'Mateo Alvarez',
      techLicense: 'FL-CAC1821904',
      countyZone: 'Lake Nona / St. Cloud',
      status: 'available',
    },
  });

  await registerNfcEntity({
    tagType: 'tech',
    tagId: 'TECH-MATEO-01',
    label: 'Master Technician Badge - Mateo Alvarez (Sandbox)',
    metadata: { techName: 'Mateo Alvarez', licenseNumber: 'FL-CAC1821904', sandbox: true },
  });

  await registerNfcEntity({
    tagType: 'promo',
    tagId: 'STREET-49-LAKENONA',
    label: 'Neighborhood Same-Street $49 Check (Sandbox)',
    metadata: { city: 'Lake Nona', zipCode: '32827', offerPrice: '$49', sandbox: true },
  });

  await createComfortClubMembership({
    homeownerName: 'Elena Rodriguez (Sandbox)',
    phone: '+14070000142',
    email: 'elena.sandbox@example.com',
    city: 'St. Cloud',
    zipCode: '34771',
    planTier: 'priority_plus',
    filterSize: '20x25x1',
  });

  const { job } = await createDispatchJob({
    homeownerName: 'Carlos Mendes (Sandbox)',
    homeownerPhone: '+14070000188',
    preferredLanguage: 'pt',
    propertyAddress: '9420 Tavistock Lakes Blvd',
    city: 'Lake Nona',
    zipCode: '32827',
    utilityProvider: 'OUC',
    unitId: 'UNIT-UNIT-CLIMATE-01',
    symptomCode: 'no_cool',
    urgencyLevel: 'emergency',
    indoorTempF: 86,
    vulnerableOccupants: true,
    notes: 'Sandbox Walkthrough: Warm air from vents',
    sourceChannel: 'sandbox_walkthrough',
  });

  await createDiagnosticAndRefrigerantLog({
    jobId: job.id,
    unitId: 'UNIT-UNIT-CLIMATE-01',
    techName: 'Mateo Alvarez',
    epaCertNumber: 'EPA-608-941022',
    superheatTenths: 118,
    subcoolingTenths: 104,
    supplyTempTenths: 542,
    returnTempTenths: 740,
    staticPressureHundredths: 48,
    capacitorRatedUf: 45,
    capacitorMeasuredUf: 44,
    floatSwitchOk: true,
    drainLineCleared: true,
    summaryNotes: 'Sandbox Walkthrough diagnostic check completed.',
    refrigerant: {
      refrigerantType: 'R-454B',
      actionType: 'leak_check_only',
      ouncesAmount: 0,
      cylinderSerial: 'CYL-R454B-2026-04',
      a2lSensorVerified: true,
    },
  });

  const updated = readLocalStore();
  return {
    sandboxActive: true,
    unitsCreated: updated.units.length,
    tagsCreated: updated.nfcTags.length,
    jobsCreated: updated.jobs.length,
  };
}

export async function createOperatorSignup(input: {
  companyName: string;
  ownerName: string;
  email: string;
  phone: string;
  metroArea: string;
  zipCode: string;
  fleetSize: number;
  planTier: 'growth' | 'fleet' | 'enterprise';
  monthlyPlanCents: bigint;
  currentSoftware: string;
  needsTelnyxNumber: boolean;
  needsNfcPack: boolean;
  needsPlayStore: boolean;
  estimatedAnnualLiftCents: bigint;
  notes?: string | null;
}): Promise<{ signup: OperatorSignupRecord; verifiedRecordCode: string }> {
  const now = new Date().toISOString();
  const id = `OPS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const reservationCode = `LAUNCH-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  const signup: OperatorSignupRecord = {
    id,
    reservationCode,
    companyName: input.companyName,
    ownerName: input.ownerName,
    email: input.email,
    phone: input.phone,
    metroArea: input.metroArea,
    zipCode: input.zipCode,
    fleetSize: input.fleetSize,
    planTier: input.planTier,
    monthlyPlanCents: input.monthlyPlanCents,
    currentSoftware: input.currentSoftware,
    needsTelnyxNumber: input.needsTelnyxNumber,
    needsNfcPack: input.needsNfcPack,
    needsPlayStore: input.needsPlayStore,
    estimatedAnnualLiftCents: input.estimatedAnnualLiftCents,
    notes: input.notes ?? null,
    status: 'reserved',
    createdAt: now,
  };

  const pg = getPostgresDb();
  if (pg) {
    await pg.insert(schema.operatorSignups).values({
      ...signup,
      createdAt: new Date(now),
    });
  } else {
    const store = readLocalStore();
    store.operatorSignups.unshift(signup);
    writeLocalStore(store);
  }

  const seal = await appendProvenanceSeal('operator_signup', signup.id, {
    reservationCode: signup.reservationCode,
    companyName: signup.companyName,
    metroArea: signup.metroArea,
    planTier: signup.planTier,
    fleetSize: signup.fleetSize,
  });

  return { signup, verifiedRecordCode: seal.recordCode };
}

export async function listOperatorSignups(): Promise<OperatorSignupRecord[]> {
  const pg = getPostgresDb();
  if (pg) {
    const rows = await pg
      .select()
      .from(schema.operatorSignups)
      .orderBy(desc(schema.operatorSignups.createdAt))
      .limit(100);
    return rows.map((r) => ({
      ...r,
      planTier: r.planTier as OperatorSignupRecord['planTier'],
      status: r.status as OperatorSignupRecord['status'],
      createdAt: r.createdAt.toISOString(),
    }));
  }
  return readLocalStore().operatorSignups;
}

export async function resetToCleanProduction(): Promise<{ sandboxActive: false }> {
  const store = readLocalStore();
  store.units = [];
  store.vans = [];
  store.jobs = [];
  store.diagnostics = [];
  store.refrigerantLogs = [];
  store.comfortClub = [];
  store.nfcTags = [];
  store.seals = [];
  store.approvals = [];
  store.telnyxEvents = [];
  store.operatorSignups = [];
  store.sandboxActive = false;
  writeLocalStore(store);
  return { sandboxActive: false };
}
