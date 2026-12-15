'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BrandSettings,
  BRAND_CHANGE_EVENT,
  DEFAULT_BRAND_SETTINGS,
  loadStoredBrandSettings,
  saveBrandSettings,
} from '@/lib/cms-store';

interface BrandContextValue {
  brand: BrandSettings;
  updateBrand: (next: BrandSettings) => void;
  resetBrand: () => void;
}

const BrandContext = createContext<BrandContextValue>({
  brand: DEFAULT_BRAND_SETTINGS,
  updateBrand: () => {},
  resetBrand: () => {},
});

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrand] = useState<BrandSettings>(DEFAULT_BRAND_SETTINGS);

  useEffect(() => {
    const stored = loadStoredBrandSettings();
    setBrand(stored);

    const onBrandUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<BrandSettings>;
      if (customEvent.detail) {
        setBrand(customEvent.detail);
      } else {
        setBrand(loadStoredBrandSettings());
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'twd_brand_settings_v1') {
        setBrand(loadStoredBrandSettings());
      }
    };

    window.addEventListener(BRAND_CHANGE_EVENT, onBrandUpdate);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(BRAND_CHANGE_EVENT, onBrandUpdate);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  // Apply dynamic CSS custom properties & favicon whenever Brand Settings change
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.style.setProperty('--twd-red', brand.primaryColor);
    document.documentElement.style.setProperty('--twd-navy', brand.secondaryColor);

    if (brand.faviconDataUrl) {
      let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = brand.faviconDataUrl;
    }
  }, [brand]);

  const updateBrand = (next: BrandSettings) => {
    setBrand(next);
    saveBrandSettings(next);
  };

  const resetBrand = () => {
    setBrand(DEFAULT_BRAND_SETTINGS);
    saveBrandSettings(DEFAULT_BRAND_SETTINGS);
  };

  return (
    <BrandContext.Provider value={{ brand, updateBrand, resetBrand }}>
      {children}
    </BrandContext.Provider>
  );
}

export function useBrandSettings() {
  return useContext(BrandContext);
}
