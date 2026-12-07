'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface BrandProfileDto {
  id: string;
  companyName: string;
  shortName: string;
  tagline: string;
  licenseNumber: string;
  dispatchPhone: string;
  serviceRegion: string;
  googleReviewUrl: string;
  financingPartner: string;
  tuneUpPromoCents: string;
  neighborPromoCents: string;
  formattedTuneUpPromo: string;
  formattedNeighborPromo: string;
}

const FALLBACK_BRAND: BrandProfileDto = {
  id: 'primary',
  companyName: 'Central Florida Climate Craft',
  shortName: 'ClimateCraft',
  tagline: '20+ Years of Greater Orlando Climate Mastery',
  licenseNumber: 'FL-CAC1821904',
  dispatchPhone: '+14075550199',
  serviceRegion: 'Orange, Osceola & Seminole Counties',
  googleReviewUrl: 'https://g.page/r/climatecraftfl/review',
  financingPartner: 'Wisetack Consumer Financing',
  tuneUpPromoCents: '6900',
  neighborPromoCents: '4900',
  formattedTuneUpPromo: '$69.00',
  formattedNeighborPromo: '$49.00',
};

interface BrandContextValue {
  brand: BrandProfileDto;
  refreshBrand: () => Promise<void>;
}

const BrandContext = createContext<BrandContextValue>({
  brand: FALLBACK_BRAND,
  refreshBrand: async () => undefined,
});

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrand] = useState<BrandProfileDto>(FALLBACK_BRAND);

  const refreshBrand = useCallback(async () => {
    try {
      const res = await fetch('/api/brand');
      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.brand) {
          setBrand(data.brand as BrandProfileDto);
        }
      }
    } catch {
      // Keep fallback
    }
  }, []);

  useEffect(() => {
    refreshBrand().catch(() => undefined);
  }, [refreshBrand]);

  return <BrandContext.Provider value={{ brand, refreshBrand }}>{children}</BrandContext.Provider>;
}

export function useBrand() {
  return useContext(BrandContext);
}
