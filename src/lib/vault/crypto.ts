import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export interface EncryptedEnvelope {
  encryptedPayload: string;
  ivHex: string;
  authTagHex: string;
  keySource: 'env' | 'local-dev-file';
}

const DATA_DIR = path.join(process.cwd(), '.data');
const DEV_KEY_FILE = path.join(DATA_DIR, '.vault-dev.key');
const KEY_SALT = 'climatecraft-orlando-hvac-vault-v1';

function resolveMasterSecret(): { secret: string; keySource: 'env' | 'local-dev-file' } {
  const envKey = process.env.VAULT_MASTER_KEY?.trim();
  if (envKey && envKey.length >= 16) {
    return { secret: envKey, keySource: 'env' };
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DEV_KEY_FILE)) {
    const existing = fs.readFileSync(DEV_KEY_FILE, 'utf8').trim();
    if (existing.length >= 32) {
      return { secret: existing, keySource: 'local-dev-file' };
    }
  }

  const generated = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(DEV_KEY_FILE, generated, { encoding: 'utf8', mode: 0o600 });
  return { secret: generated, keySource: 'local-dev-file' };
}

function deriveAesKey(secret: string): Buffer {
  return crypto.scryptSync(secret, KEY_SALT, 32);
}

export function getVaultKeyStatus(): { configuredViaEnv: boolean; warning: string | null } {
  const envKey = process.env.VAULT_MASTER_KEY?.trim();
  if (envKey && envKey.length >= 16) {
    return { configuredViaEnv: true, warning: null };
  }
  return {
    configuredViaEnv: false,
    warning:
      'VAULT_MASTER_KEY is not set in environment; using local development key file (.data/.vault-dev.key). Set VAULT_MASTER_KEY before production deployment.',
  };
}

export function encryptVaultPayload(data: Record<string, string>): EncryptedEnvelope {
  const { secret, keySource } = resolveMasterSecret();
  const key = deriveAesKey(secret);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const plaintext = JSON.stringify(data);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return {
    encryptedPayload: encrypted.toString('base64'),
    ivHex: iv.toString('hex'),
    authTagHex: authTag.toString('hex'),
    keySource,
  };
}

export function decryptVaultPayload(envelope: {
  encryptedPayload: string;
  ivHex: string;
  authTagHex: string;
}): Record<string, string> {
  const { secret } = resolveMasterSecret();
  const key = deriveAesKey(secret);
  const iv = Buffer.from(envelope.ivHex, 'hex');
  const authTag = Buffer.from(envelope.authTagHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(envelope.encryptedPayload, 'base64')),
    decipher.final(),
  ]);
  return JSON.parse(decrypted.toString('utf8')) as Record<string, string>;
}

export function maskSecretValue(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.length <= 8) return '****';
  return `${trimmed.slice(0, 4)}****${trimmed.slice(-4)}`;
}
