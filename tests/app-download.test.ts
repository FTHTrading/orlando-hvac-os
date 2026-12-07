import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { DICTIONARIES } from '@/lib/i18n/dictionaries';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

describe('PWA installable app assets and download copy', () => {
  it('provides valid 192x192 and 512x512 PNG icons for native install prompts', () => {
    for (const relPath of ['public/icons/icon-192.png', 'public/icons/icon-512.png']) {
      const absPath = path.join(process.cwd(), relPath);
      expect(fs.existsSync(absPath)).toBe(true);
      const buf = fs.readFileSync(absPath);
      expect(buf.length).toBeGreaterThan(500);
      expect(buf.subarray(0, 8).equals(PNG_MAGIC)).toBe(true);
    }
  });

  it('declares standalone display mode and PNG icons in manifest.json', () => {
    const manifestPath = path.join(process.cwd(), 'public/manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as {
      display: string;
      icons: Array<{ src: string; sizes: string; type: string }>;
    };

    expect(manifest.display).toBe('standalone');
    expect(manifest.icons.some((i) => i.src === '/icons/icon-192.png' && i.type === 'image/png')).toBe(
      true
    );
    expect(manifest.icons.some((i) => i.src === '/icons/icon-512.png' && i.type === 'image/png')).toBe(
      true
    );
  });

  it('includes trilingual download app labels for en, es, and pt', () => {
    for (const lang of ['en', 'es', 'pt'] as const) {
      const dict = DICTIONARIES[lang];
      expect(dict.navDownloadApp.length).toBeGreaterThan(0);
      expect(dict.heroCtaDownloadApp.length).toBeGreaterThan(0);
      expect(dict.downloadAppTitle.length).toBeGreaterThan(0);
      expect(dict.downloadAppSubtitle.length).toBeGreaterThan(0);
    }
  });
});
