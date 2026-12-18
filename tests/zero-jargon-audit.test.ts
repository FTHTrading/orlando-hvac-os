import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '..');

function collectFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(full));
    } else if (/\.(ts|tsx|md|json|js)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const FORBIDDEN_USER_FACING_TERMS = [
  /\bweb3\b/i,
  /\bblockchain\b/i,
  /\bcrypto(currency)?\b/i,
  /\bwallet\b/i,
  /\bsmart\s*contract\b/i,
  /\bdecentralized\b/i,
  /\bon-?chain\b/i,
  /\bgas\s*fee\b/i,
  /\bnft\b/i,
];

// Unicode emoji presentation ranges (ensures zero emojis in institutional UI/copy)
const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

describe('Zero-Jargon & Zero-Emoji Facade Audit', () => {
  it('contains zero crypto/web3 jargon or emojis across UI, i18n, public, and docs', () => {
    const scanRoots = [
      path.join(ROOT, 'src', 'components'),
      path.join(ROOT, 'src', 'lib', 'i18n'),
      path.join(ROOT, 'public'),
      path.join(ROOT, 'docs'),
      path.join(ROOT, 'src', 'app', 'page.tsx'),
      path.join(ROOT, 'src', 'app', 'tech'),
      path.join(ROOT, 'src', 'app', 'admin'),
      path.join(ROOT, 'src', 'app', 'tap'),
      path.join(ROOT, 'src', 'app', 'service-areas'),
      path.join(ROOT, 'src', 'app', 'guides'),
      path.join(ROOT, 'src', 'app', 'platform'),
      path.join(ROOT, 'src', 'app', 'downloads'),
      path.join(ROOT, 'src', 'app', 'llms.txt'),
      path.join(ROOT, 'README.md'),
    ];

    const files = scanRoots.flatMap((target) => {
      if (fs.existsSync(target) && fs.statSync(target).isFile()) return [target];
      return collectFiles(target);
    });

    expect(files.length).toBeGreaterThan(10);

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of FORBIDDEN_USER_FACING_TERMS) {
        expect(content, `Forbidden term ${pattern} found in ${file}`).not.toMatch(pattern);
      }
      expect(content, `Emoji character found in ${file}`).not.toMatch(EMOJI_REGEX);
    }
  });

  it('enforces zero 555 placeholder phones, zero fabricated reviews, and plain consumer/showcase copy', () => {
    const noPlaceholderTargets = [
      path.join(ROOT, 'src', 'components'),
      path.join(ROOT, 'src', 'lib', 'i18n'),
      path.join(ROOT, 'src', 'lib', 'seo'),
      path.join(ROOT, 'src', 'lib', 'db', 'repository.ts'),
      path.join(ROOT, 'src', 'lib', 'pdf'),
      path.join(ROOT, 'src', 'app', 'page.tsx'),
    ];
    const phoneFiles = noPlaceholderTargets.flatMap((t) =>
      fs.existsSync(t) && fs.statSync(t).isFile() ? [t] : collectFiles(t)
    );
    for (const file of phoneFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Placeholder 555 phone found in ${file}`).not.toMatch(
        /555[-.\s]?01\d\d|\b555-\d{4}\b/
      );
    }

    const jsonLdSrc = fs.readFileSync(path.join(ROOT, 'src', 'lib', 'seo', 'jsonld.ts'), 'utf8');
    expect(jsonLdSrc).not.toContain('aggregateRating');

    const consumerCopyTargets = [
      path.join(ROOT, 'src', 'app', 'page.tsx'),
      path.join(ROOT, 'src', 'components', 'homeowner'),
      path.join(ROOT, 'src', 'components', 'platform'),
      path.join(ROOT, 'src', 'components', 'admin', 'AdminGuidedTour.tsx'),
      path.join(ROOT, 'src', 'components', 'admin', 'VaultConnectionsDrawer.tsx'),
      path.join(ROOT, 'src', 'lib', 'i18n'),
      path.join(ROOT, 'src', 'lib', 'finance', 'operator-roi.ts'),
    ];
    const copyFiles = consumerCopyTargets.flatMap((t) =>
      fs.existsSync(t) && fs.statSync(t).isFile() ? [t] : collectFiles(t)
    );
    for (const file of copyFiles) {
      const content = fs.readFileSync(file, 'utf8');
      for (const techTerm of [/\bPostgreSQL\b/i, /\bIndexedDB\b/i, /\bAES-256-GCM\b/i, /\bOSRM\b/]) {
        expect(content, `Technical term ${techTerm} leaked into copy file ${file}`).not.toMatch(techTerm);
      }
    }

    const homePage = fs.readFileSync(path.join(ROOT, 'src', 'app', 'page.tsx'), 'utf8');
    expect(homePage).toContain('TrustProofStrip');
  });
});
