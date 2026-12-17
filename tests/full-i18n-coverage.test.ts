import { describe, expect, it } from 'vitest';
import {
  getLocalizedLifecycleScenarios,
  getLocalizedSimulationModes,
  getSiteCopy,
} from '@/lib/i18n/site-copy';
import { DICTIONARIES } from '@/lib/i18n/dictionaries';

describe('full-site trilingual (EN / ES / PT) coverage', () => {
  it('provides distinct translations across every platform & homeowner section for es and pt', () => {
    const en = getSiteCopy('en');
    const es = getSiteCopy('es');
    const pt = getSiteCopy('pt');

    for (const target of [es, pt]) {
      expect(target.platformHero.title).not.toBe(en.platformHero.title);
      expect(target.platformHero.ctaReserve).not.toBe(en.platformHero.ctaReserve);
      expect(target.scene3d.title).not.toBe(en.scene3d.title);
      expect(target.downloadApp.installBtn).not.toBe(en.downloadApp.installBtn);
      expect(target.roiCalculator.title).not.toBe(en.roiCalculator.title);
      expect(target.lifecycle.title).not.toBe(en.lifecycle.title);
      expect(target.liveTour.title).not.toBe(en.liveTour.title);
      expect(target.pricing.comparisonTitle).not.toBe(en.pricing.comparisonTitle);
      expect(target.pricing.pricingTitle).not.toBe(en.pricing.pricingTitle);
      expect(target.signup.title).not.toBe(en.signup.title);
      expect(target.gallery.title).not.toBe(en.gallery.title);
      expect(target.serviceAreas.title).not.toBe(en.serviceAreas.title);
      expect(target.downloadsHub.title).not.toBe(en.downloadsHub.title);
    }

    expect(es.platformHero.title).not.toBe(pt.platformHero.title);
    expect(DICTIONARIES.es.navContractors).not.toBe(DICTIONARIES.en.navContractors);
    expect(DICTIONARIES.pt.navContractors).not.toBe(DICTIONARIES.en.navContractors);
  });

  it('localizes all 6 3D simulation modes and all 8 HVAC lifecycle stages cleanly', () => {
    const enModes = getLocalizedSimulationModes('en');
    const esModes = getLocalizedSimulationModes('es');
    const ptModes = getLocalizedSimulationModes('pt');

    expect(enModes).toHaveLength(6);
    expect(esModes).toHaveLength(6);
    expect(ptModes).toHaveLength(6);

    for (let i = 0; i < 6; i += 1) {
      expect(esModes[i].label).not.toBe(enModes[i].label);
      expect(ptModes[i].label).not.toBe(enModes[i].label);
      expect(esModes[i].summary.length).toBeGreaterThan(20);
      expect(ptModes[i].summary.length).toBeGreaterThan(20);
    }

    const enStages = getLocalizedLifecycleScenarios('en');
    const esStages = getLocalizedLifecycleScenarios('es');
    const ptStages = getLocalizedLifecycleScenarios('pt');

    expect(enStages).toHaveLength(8);
    expect(esStages).toHaveLength(8);
    expect(ptStages).toHaveLength(8);

    for (let i = 0; i < 8; i += 1) {
      expect(esStages[i].title).not.toBe(enStages[i].title);
      expect(ptStages[i].title).not.toBe(enStages[i].title);
      expect(esStages[i].ctaLabel).not.toBe(enStages[i].ctaLabel);
      expect(ptStages[i].ctaLabel).not.toBe(enStages[i].ctaLabel);
    }
  });

  it('uses authentic UTF-8 Portuguese and Spanish diacritics without stripped ASCII typos', () => {
    const ptText = JSON.stringify({ dict: DICTIONARIES.pt, site: getSiteCopy('pt') });
    const esText = JSON.stringify({ dict: DICTIONARIES.es, site: getSiteCopy('es') });

    for (const ch of ['ç', 'ã', 'õ', 'é', 'á', 'ó']) {
      expect(ptText).toContain(ch);
    }
    for (const ch of ['ñ', 'á', 'é', 'í', 'ó', 'ú']) {
      expect(esText).toContain(ch);
    }

    const strippedPtTypos = [
      /\bLigacoes\b/i,
      /\bOrcamento\b/i,
      /\bTecnico\b/i,
      /\bSotao\b/i,
      /\bEmergencia\b/i,
      /\bOperacoes\b/i,
      /\bOpcoes\b/i,
      /\bLicenca\b/i,
    ];
    const strippedEsTypos = [
      /\bDisenado\b/i,
      /\bOptimo\b/i,
      /\bTelefono\b/i,
      /\bDireccion\b/i,
      /\bMecanico\b/i,
      /\bTecnico\b/i,
    ];

    for (const pattern of strippedPtTypos) {
      expect(ptText).not.toMatch(pattern);
    }
    for (const pattern of strippedEsTypos) {
      expect(esText).not.toMatch(pattern);
    }
  });
});
