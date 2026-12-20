import siteInfoData from '@/data/info/site.json';

export interface SiteBureau {
  name: string;
  address: string;
}

export interface SitePillar {
  icon: 'shield' | 'eye' | 'globe' | 'users';
  title: string;
  body: string;
}

export interface AdPlacementOption {
  icon: 'monitor' | 'chart' | 'mail' | 'megaphone';
  title: string;
  desc: string;
}

export interface SiteInfoConfig {
  brand: {
    siteTitle: string;
    tagline: string;
    description: string;
    footerTagline: string;
    logoDataUrl: string | null;
    faviconDataUrl: string | null;
    primaryColor: string;
    secondaryColor: string;
    showTicker: boolean;
    compactCards: boolean;
    borderRadius: 'rounded' | 'sharp' | 'soft';
  };
  colors: Record<string, string>;
  contact: {
    email: string;
    phone: string;
    deskHours: string;
    summaryLocation: string;
    bureaus: SiteBureau[];
    departments: string[];
  };
  social: {
    youtube: string;
    facebook: string;
    x: string;
    instagram: string;
    linkedin: string;
  };
  about: {
    headline: string;
    lead: string;
    pillars: SitePillar[];
  };
  advertise: {
    headline: string;
    lead: string;
    placements: AdPlacementOption[];
    formats: string[];
  };
  editorialNotice: string;
}

export const MARKETPLACE_PRODUCT_URL =
  'https://www.xofa-technology.com/product/xofa-wiredesk-008';

export const MARKETPLACE_HOME_URL = 'https://www.xofa-technology.com';

export const SITE_INFO: SiteInfoConfig = siteInfoData as SiteInfoConfig;
