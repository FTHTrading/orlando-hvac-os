import { describe, expect, it } from 'vitest';
import { calculateReplacementEnergyRoi } from '../src/lib/finance/roi';
import { getBrandProfile, updateBrandProfile } from '../src/lib/db/repository';

describe('Orlando Energy ROI Engine & Brand Studio', () => {
  it('computes pure bigint Orlando cooling savings across SEER tiers', () => {
    const from10Seer = calculateReplacementEnergyRoi({
      tonnageTenths: 40,
      currentSeer: 10,
      newSeer2Tenths: 185,
      utilityProvider: 'OUC',
      monthlyFinancingCents: 10_000n,
    });

    const from14Seer = calculateReplacementEnergyRoi({
      tonnageTenths: 40,
      currentSeer: 14,
      newSeer2Tenths: 185,
      utilityProvider: 'OUC',
      monthlyFinancingCents: 10_000n,
    });

    expect(from10Seer.annualSavingsCents).toBeGreaterThan(from14Seer.annualSavingsCents);
    expect(from10Seer.fiveYearSavingsCents).toBe(from10Seer.annualSavingsCents * 5n);
    expect(from10Seer.tenYearSavingsCents).toBe(from10Seer.annualSavingsCents * 10n);
    expect(from10Seer.effectiveNetMonthlyCents).toBeLessThan(10_000n);
  });

  it('persists white-label brand profile updates cleanly', async () => {
    const original = await getBrandProfile();
    const updated = await updateBrandProfile({
      companyName: 'Lake Nona Mechanical Masters',
      shortName: 'NonaHVAC',
      tagline: 'Trusted Central Florida Cooling Since 2005',
      licenseNumber: 'FL-CAC1821904',
      dispatchPhone: '+14075550199',
      serviceRegion: 'Orange, Osceola & Seminole Counties',
      googleReviewUrl: 'https://g.page/r/climatecraftfl/review',
      financingPartner: 'Wisetack Consumer Financing',
      tuneUpPromoCents: 6900n,
      neighborPromoCents: 4900n,
    });
    expect(updated.companyName).toBe('Lake Nona Mechanical Masters');

    // Restore original default so workspace remains clean
    await updateBrandProfile({
      companyName: original.companyName,
      shortName: original.shortName,
      tagline: original.tagline,
      licenseNumber: original.licenseNumber,
      dispatchPhone: original.dispatchPhone,
      serviceRegion: original.serviceRegion,
      googleReviewUrl: original.googleReviewUrl,
      financingPartner: original.financingPartner,
      tuneUpPromoCents: original.tuneUpPromoCents,
      neighborPromoCents: original.neighborPromoCents,
    });
  });
});
