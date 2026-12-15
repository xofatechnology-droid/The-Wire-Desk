'use client';

import { POSTS, CATEGORIES } from '@/lib/data';
import { SITE_INFO } from '@/lib/site-info';
import mediaCatalog from '@/data/content/media.json';
import cmsSeed from '@/data/content/cms-seed.json';
import customerDefaults from '@/data/customers/defaults.json';

export type ArticleStatus = 'Published' | 'Draft';

export interface CmsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  categorySlug: string;
  author: string;
  status: ArticleStatus;
  publishedDate: string;
  publishedTime: string;
  thumbnail: string;
  featured: boolean;
  topStory: boolean;
}

export interface BrandSettings {
  siteTitle: string;
  tagline: string;
  logoDataUrl: string | null;
  faviconDataUrl: string | null;
  primaryColor: string;
  secondaryColor: string;
  showTicker: boolean;
  compactCards: boolean;
  borderRadius: 'rounded' | 'sharp' | 'soft';
}

export interface CmsCategory {
  id: string;
  name: string;
  slug: string;
  color: string;
  description: string;
}

export interface CmsAuditLog {
  id: string;
  action: string;
  target: string;
  actor: string;
  timestamp: string;
  type: 'create' | 'update' | 'delete' | 'brand';
}

export interface CmsComment {
  id: string;
  articleTitle: string;
  author: string;
  content: string;
  date: string;
  status: 'Approved' | 'Pending';
}

export interface CmsSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: 'Active' | 'Unsubscribed';
}

export const DEFAULT_BRAND_SETTINGS: BrandSettings = {
  siteTitle: SITE_INFO.brand.siteTitle,
  tagline: SITE_INFO.brand.tagline,
  logoDataUrl: SITE_INFO.brand.logoDataUrl,
  faviconDataUrl: SITE_INFO.brand.faviconDataUrl,
  primaryColor: SITE_INFO.brand.primaryColor,
  secondaryColor: SITE_INFO.brand.secondaryColor,
  showTicker: SITE_INFO.brand.showTicker,
  compactCards: SITE_INFO.brand.compactCards,
  borderRadius: SITE_INFO.brand.borderRadius,
};

export const BRAND_STORAGE_KEY = 'twd_brand_settings_v1';
export const ARTICLES_STORAGE_KEY = 'twd_cms_articles_v1';
export const CATEGORIES_STORAGE_KEY = 'twd_cms_categories_v1';
export const AUDIT_STORAGE_KEY = 'twd_cms_audit_v1';
export const COMMENTS_STORAGE_KEY = 'twd_cms_comments_v1';
export const SUBSCRIBERS_STORAGE_KEY = 'twd_cms_subscribers_v1';

export const BRAND_CHANGE_EVENT = 'twd-brand-settings-updated';

export const MEDIA_LIBRARY_ITEMS = mediaCatalog;

const FEATURED_CMS_ROWS = cmsSeed.featuredCmsRows as CmsArticle[];
const EXTRA_CMS_ROWS = cmsSeed.extraCmsRows as CmsArticle[];
const FEATURED_SLUGS = new Set(FEATURED_CMS_ROWS.map((row) => row.slug));

const RAW_INITIAL_CMS_ARTICLES: CmsArticle[] = [
  ...FEATURED_CMS_ROWS,
  ...POSTS.filter((p) => !FEATURED_SLUGS.has(p.slug)).map((p, idx): CmsArticle => {
    const matchedCat = CATEGORIES.find((c) => c.slug === p.category);
    const displayCat = matchedCat ? matchedCat.shortName ?? matchedCat.name : p.category;
    return {
      id: `art-site-${idx + 9}`,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      content: p.content,
      category: displayCat,
      categorySlug: p.category,
      author: p.author.name,
      status: idx % 4 === 3 ? 'Draft' : 'Published',
      publishedDate: idx % 4 === 3 ? '—' : `Dec ${14 - Math.min(idx, 10)}, 2025`,
      publishedTime: idx % 4 === 3 ? '' : `${(9 + (idx % 3)).toString().padStart(2, '0')}:15 AM`,
      thumbnail: p.thumbnail ?? p.featuredImage,
      featured: Boolean(p.featured),
      topStory: Boolean(p.isTopStory),
    };
  }),
  ...EXTRA_CMS_ROWS,
];

export const INITIAL_CMS_ARTICLES: CmsArticle[] = RAW_INITIAL_CMS_ARTICLES.slice(0, 24);

export const INITIAL_CMS_CATEGORIES: CmsCategory[] = [
  {
    id: 'cat-top',
    name: 'Top Stories',
    slug: 'top-stories',
    color: SITE_INFO.brand.primaryColor,
    description: 'Lead homepage headlines and breaking dispatches.',
  },
  ...CATEGORIES.map((c, i) => ({
    id: `cat-${i + 1}`,
    name: c.shortName ?? c.name,
    slug: c.slug,
    color: c.color,
    description: c.description,
  })),
];

export const INITIAL_AUDIT_LOGS: CmsAuditLog[] = cmsSeed.auditLogs as CmsAuditLog[];
export const INITIAL_COMMENTS: CmsComment[] = customerDefaults.comments as CmsComment[];
export const INITIAL_SUBSCRIBERS: CmsSubscriber[] = customerDefaults.subscribers as CmsSubscriber[];

export function loadStoredBrandSettings(): BrandSettings {
  if (typeof window === 'undefined') return DEFAULT_BRAND_SETTINGS;
  try {
    const raw = window.localStorage.getItem(BRAND_STORAGE_KEY);
    if (!raw) return DEFAULT_BRAND_SETTINGS;
    return { ...DEFAULT_BRAND_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_BRAND_SETTINGS;
  }
}

export function saveBrandSettings(settings: BrandSettings): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(settings));
  window.dispatchEvent(new CustomEvent(BRAND_CHANGE_EVENT, { detail: settings }));
}

export function loadStoredArticles(): CmsArticle[] {
  if (typeof window === 'undefined') return INITIAL_CMS_ARTICLES;
  try {
    const raw = window.localStorage.getItem(ARTICLES_STORAGE_KEY);
    if (!raw) return INITIAL_CMS_ARTICLES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_CMS_ARTICLES;
  } catch {
    return INITIAL_CMS_ARTICLES;
  }
}

export function saveStoredArticles(articles: CmsArticle[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles));
}

export function slugifyTitle(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 80) || `article-${Date.now()}`
  );
}
