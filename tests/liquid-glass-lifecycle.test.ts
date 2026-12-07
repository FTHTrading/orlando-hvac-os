import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  HVAC_LIFECYCLE_SCENARIOS,
  HVAC_SIMULATION_MODES,
} from '../src/lib/hvac/scenarios';

const ROOT = path.resolve(__dirname, '..');
const FORBIDDEN_TERMS = /\b(web3|blockchain|crypto|wallet|smart\s*contract|decentralized|on-?chain)\b/i;
const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

describe('3D Liquid Glass HVAC Lifecycle & Photo Suite', () => {
  it('verifies all 9 high-resolution HVAC photographs exist and are non-trivial', () => {
    const expectedPhotos = [
      'hero-lake-nona-home.jpg',
      'carrier-heat-pump.jpg',
      'smart-thermostat-live.jpg',
      'ductwork-precision.jpg',
      'hvac-field-service.jpg',
      'florida-storm-surge.jpg',
      'copper-refrigerant-piping.jpg',
      'refrigerant-gauge-check.jpg',
      'inverter-heat-pump-closeup.jpg',
    ];

    for (const file of expectedPhotos) {
      const fullPath = path.join(ROOT, 'public', 'images', 'photos', file);
      expect(fs.existsSync(fullPath), `Missing photo ${file}`).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(50_000);
    }
  });

  it('provides 6 3D simulation modes and 8 real-world HVAC lifecycle stages with valid photos and zero jargon', () => {
    expect(HVAC_SIMULATION_MODES).toHaveLength(6);
    expect(HVAC_LIFECYCLE_SCENARIOS).toHaveLength(8);

    const serialized = JSON.stringify({ HVAC_SIMULATION_MODES, HVAC_LIFECYCLE_SCENARIOS });
    expect(serialized).not.toMatch(FORBIDDEN_TERMS);
    expect(serialized).not.toMatch(EMOJI_REGEX);

    for (const stage of HVAC_LIFECYCLE_SCENARIOS) {
      const assetPath = path.join(ROOT, 'public', stage.photoPath.replace(/^\//, ''));
      expect(fs.existsSync(assetPath), `Missing stage photo ${stage.photoPath}`).toBe(true);
    }
  });
});
