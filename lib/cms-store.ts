'use client';

import { POSTS, CATEGORIES } from '@/lib/data';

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
  siteTitle: 'The-Wire-Desk',
  tagline: 'Real News. Clearer View.',
  logoDataUrl: null,
  faviconDataUrl: null,
  primaryColor: '#E30613',
  secondaryColor: '#111827',
  showTicker: true,
  compactCards: false,
  borderRadius: 'rounded',
};

export const BRAND_STORAGE_KEY = 'twd_brand_settings_v1';
export const ARTICLES_STORAGE_KEY = 'twd_cms_articles_v1';
export const CATEGORIES_STORAGE_KEY = 'twd_cms_categories_v1';
export const AUDIT_STORAGE_KEY = 'twd_cms_audit_v1';
export const COMMENTS_STORAGE_KEY = 'twd_cms_comments_v1';
export const SUBSCRIBERS_STORAGE_KEY = 'twd_cms_subscribers_v1';

export const BRAND_CHANGE_EVENT = 'twd-brand-settings-updated';

export const MEDIA_LIBRARY_ITEMS = [
  { id: 'm1', name: 'hero-nigeria-reporter.jpg', url: '/images/generated/hero-nigeria-reporter.jpg', category: 'Top Stories', dimensions: '1600×900' },
  { id: 'm2', name: 'hero-lagos-smart-city.jpg', url: '/images/generated/hero-lagos-smart-city.jpg', category: 'Top Stories', dimensions: '1600×900' },
  { id: 'm3', name: 'hero-business-growth.jpg', url: '/images/generated/hero-business-growth.jpg', category: 'Business', dimensions: '1600×900' },
  { id: 'm4', name: 'hero-tech-ai.jpg', url: '/images/generated/hero-tech-ai.jpg', category: 'Tech', dimensions: '1600×900' },
  { id: 'm5', name: 'hero-world-summit.jpg', url: '/images/generated/hero-world-summit.jpg', category: 'World', dimensions: '1600×900' },
  { id: 'm6', name: 'sports-super-eagles.jpg', url: '/images/generated/sports-super-eagles.jpg', category: 'Sports', dimensions: '1600×900' },
  { id: 'm7', name: 'top-tinubu.jpg', url: '/images/top-tinubu.jpg', category: 'Politics', dimensions: '1200×800' },
  { id: 'm8', name: 'hero-lagos.jpg', url: '/images/hero-lagos.jpg', category: 'Business', dimensions: '1200×800' },
  { id: 'm9', name: 'latest-eagles.png', url: '/images/latest-eagles.png', category: 'Sports', dimensions: '800×600' },
  { id: 'm10', name: 'health-clinic.jpg', url: '/images/health-clinic.jpg', category: 'Health', dimensions: '1200×800' },
  { id: 'm11', name: 'top-economy.jpg', url: '/images/top-economy.jpg', category: 'Business', dimensions: '1200×800' },
  { id: 'm12', name: 'top-education.jpg', url: '/images/top-education.jpg', category: 'Politics', dimensions: '1200×800' },
  { id: 'm13', name: 'world-unity.jpg', url: '/images/world-unity.jpg', category: 'World', dimensions: '1200×800' },
  { id: 'm14', name: 'ent-kids.png', url: '/images/ent-kids.png', category: 'Entertainment', dimensions: '1200×800' },
];

// First 8 rows match the reference dashboard exactly, followed by 16 additional articles (24 total = 3 pages of 8)
const RAW_INITIAL_CMS_ARTICLES: CmsArticle[] = [
  {
    id: 'art-1',
    slug: 'nigeria-charts-new-path-brighter-future',
    title: 'Nigeria Charts New Path for a Brighter Future',
    excerpt: 'Unity, good governance, and long-term infrastructure reform anchor a renewed national development outlook.',
    content: 'Lawmakers and regional leaders gathered in Abuja to advance a broad national governance agenda focused on transparency, energy reliability, and economic inclusion.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Top Stories',
    categorySlug: 'top-stories',
    author: 'Admin',
    status: 'Published',
    publishedDate: 'Dec 15, 2025',
    publishedTime: '10:30 AM',
    thumbnail: '/images/generated/hero-nigeria-reporter.jpg',
    featured: true,
    topStory: true,
  },
  {
    id: 'art-2',
    slug: 'fg-rolls-out-fresh-reforms-boost-economy',
    title: 'FG Rolls Out Fresh Reforms to Boost Economy',
    excerpt: 'Targeted fiscal incentives and streamlined export procedures aim to strengthen non-oil sector momentum.',
    content: 'The Federal Government unveiled a coordinated package of industrial and customs reforms designed to accelerate domestic manufacturing and ease capital inflows.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Politics',
    categorySlug: 'politics',
    author: 'Admin',
    status: 'Published',
    publishedDate: 'Dec 15, 2025',
    publishedTime: '09:15 AM',
    thumbnail: '/images/top-tinubu.jpg',
    featured: false,
    topStory: true,
  },
  {
    id: 'art-3',
    slug: 'lagos-targets-smarter-greener-city-2030',
    title: 'Lagos Targets Smarter, Greener City by 2030',
    excerpt: 'Clean transit corridors, urban solar microgrids, and waterfront flood resilience lead the 2030 master plan.',
    content: 'Urban planners in Lagos detailed new multi-modal transit investments and smart grid sensors engineered to reduce commute times and lower municipal emissions.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Business',
    categorySlug: 'business',
    author: 'Admin',
    status: 'Published',
    publishedDate: 'Dec 15, 2025',
    publishedTime: '08:45 AM',
    thumbnail: '/images/hero-lagos.jpg',
    featured: true,
    topStory: false,
  },
  {
    id: 'art-4',
    slug: 'super-eagles-gear-up-world-cup-qualifier',
    title: 'Super Eagles Gear Up for World Cup Qualifier',
    excerpt: 'Squad tactical sessions intensify in camp ahead of crucial qualifying fixtures across the continent.',
    content: 'Coaching staff emphasized disciplined pressing and rapid wing transitions as key international players joined full training sessions ahead of matchday.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Sports',
    categorySlug: 'sports',
    author: 'Admin',
    status: 'Published',
    publishedDate: 'Dec 15, 2025',
    publishedTime: '07:50 AM',
    thumbnail: '/images/latest-eagles.png',
    featured: false,
    topStory: false,
  },
  {
    id: 'art-5',
    slug: 'new-health-plan-improve-access-across-nigeria',
    title: 'New Health Plan to Improve Access Across Nigeria',
    excerpt: 'Expanded primary care clinics, maternal health hubs, and digital medical records roll out nationwide.',
    content: 'Public health officials announced an upgrade program covering over 400 rural and peri-urban clinics with modern diagnostics and cold-chain supply networks.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Health',
    categorySlug: 'health',
    author: 'Admin',
    status: 'Published',
    publishedDate: 'Dec 15, 2025',
    publishedTime: '06:30 AM',
    thumbnail: '/images/health-clinic.jpg',
    featured: false,
    topStory: false,
  },
  {
    id: 'art-6',
    slug: 'lagos-moves-closer-world-class-smart-city',
    title: 'Lagos Moves Closer to World-Class Smart City',
    excerpt: 'New intelligent highway systems, fiber corridors, and waterfront transit hubs transform daily mobility.',
    content: 'Intelligent traffic telemetry and expanded rail-bus interchanges are steadily reshaping commuter corridors across Lagos Island and the mainland.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Top Stories',
    categorySlug: 'top-stories',
    author: 'Admin',
    status: 'Published',
    publishedDate: 'Dec 14, 2025',
    publishedTime: '10:20 PM',
    thumbnail: '/images/generated/hero-lagos-smart-city.jpg',
    featured: true,
    topStory: true,
  },
  {
    id: 'art-7',
    slug: 'experts-see-strong-economic-growth-2026',
    title: 'Experts See Strong Economic Growth in 2026',
    excerpt: 'Driven by structural reforms, renewed capital investment, and resilient digital services exports.',
    content: 'Macroeconomic analysts project steadier inflation and stronger private-sector credit growth as regional trade corridors mature into 2026.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Business',
    categorySlug: 'business',
    author: 'Admin',
    status: 'Draft',
    publishedDate: '—',
    publishedTime: '',
    thumbnail: '/images/generated/hero-business-growth.jpg',
    featured: true,
    topStory: false,
  },
  {
    id: 'art-8',
    slug: 'ai-new-era-of-innovation',
    title: 'AI: A New Era of Innovation',
    excerpt: 'How artificial intelligence is reshaping healthcare diagnostics, software engineering, and digital journalism.',
    content: 'African research labs and enterprise software teams are deploying applied AI systems tailored to local languages, agritech, and clinical workflows.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Tech',
    categorySlug: 'technology',
    author: 'Admin',
    status: 'Draft',
    publishedDate: '—',
    publishedTime: '',
    thumbnail: '/images/generated/hero-tech-ai.jpg',
    featured: true,
    topStory: false,
  },
  // Additional 16 articles so total = 24 articles (Pages 1, 2, 3)
  ...POSTS.filter(
    (p) =>
      ![
        'nigeria-charts-new-path-brighter-future',
        'fg-rolls-out-fresh-reforms-boost-economy',
        'lagos-targets-smarter-greener-city-2030',
        'super-eagles-gear-up-world-cup-qualifier',
        'new-health-plan-improve-access-across-nigeria',
        'lagos-moves-closer-world-class-smart-city',
        'experts-see-strong-economic-growth-2026',
        'ai-new-era-of-innovation',
      ].includes(p.slug)
  ).map((p, idx): CmsArticle => {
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
  {
    id: 'art-extra-1',
    slug: 'ecowas-energy-corridor-expands-grid-capacity',
    title: 'West African Energy Corridor Expands Cross-Border Grid Capacity',
    excerpt: 'Regional transmission upgrades aim to stabilize industrial power delivery across key coastal hubs.',
    content: 'Energy ministers reviewed milestones on high-voltage interconnections linking regional generation plants.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'World',
    categorySlug: 'world',
    author: 'Fatima Ibrahim',
    status: 'Published',
    publishedDate: 'Dec 11, 2025',
    publishedTime: '02:40 PM',
    thumbnail: '/images/generated/hero-world-summit.jpg',
    featured: false,
    topStory: false,
  },
  {
    id: 'art-extra-2',
    slug: 'afrobeats-global-tour-sets-attendance-record',
    title: 'Afrobeats Arena Season Sets New International Attendance Record',
    excerpt: 'Live production crews and independent labels expand stadium tours across Europe and North America.',
    content: 'Concert promoters highlighted growing global demand for West African live music showcases and festival residencies.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Entertainment',
    categorySlug: 'entertainment',
    author: 'Tunde Bakare',
    status: 'Published',
    publishedDate: 'Dec 10, 2025',
    publishedTime: '05:10 PM',
    thumbnail: '/images/ent-kids.png',
    featured: false,
    topStory: false,
  },
  {
    id: 'art-extra-3',
    slug: 'coastal-architecture-minimalist-homes-lagos',
    title: 'Inside the New Wave of Sustainable Coastal Architecture',
    excerpt: 'Passive cooling, local laterite masonry, and courtyard gardens define modern residential design.',
    content: 'Architects across Victoria Island and Lekki are prioritizing natural ventilation and low-carbon construction materials.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Lifestyle',
    categorySlug: 'lifestyle',
    author: 'Adaeze Nwosu',
    status: 'Published',
    publishedDate: 'Dec 09, 2025',
    publishedTime: '11:05 AM',
    thumbnail: '/images/hero-lagos.jpg',
    featured: false,
    topStory: false,
  },
  {
    id: 'art-extra-4',
    slug: 'fintech-instant-settlement-rail-reaches-milestone',
    title: 'Instant Payment Rails Process Record Monthly Volume',
    excerpt: 'Small merchants adopt QR and real-time bank transfers as digital commerce expands into secondary cities.',
    content: 'Clearinghouse reports show steady double-digit growth in merchant acceptance and low-value retail settlements.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Tech',
    categorySlug: 'technology',
    author: 'Segun Oke',
    status: 'Published',
    publishedDate: 'Dec 08, 2025',
    publishedTime: '04:25 PM',
    thumbnail: '/images/tech-ai.jpg',
    featured: false,
    topStory: false,
  },
  {
    id: 'art-extra-5',
    slug: 'national-athletics-trials-spotlight-rising-sprinters',
    title: 'National Athletics Trials Spotlight Rising Sprint Talent',
    excerpt: 'Junior relay squads clock personal bests ahead of next season international championship calendar.',
    content: 'Track federation coaches praised grassroots collegiate programs for producing a deep roster of sprinters and jumpers.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Sports',
    categorySlug: 'sports',
    author: 'Ibrahim Musa',
    status: 'Published',
    publishedDate: 'Dec 07, 2025',
    publishedTime: '01:15 PM',
    thumbnail: '/images/generated/sports-super-eagles.jpg',
    featured: false,
    topStory: false,
  },
  {
    id: 'art-extra-6',
    slug: 'agricultural-cold-chain-reduces-post-harvest-loss',
    title: 'Solar Cold-Chain Hubs Cut Post-Harvest Losses for Farmers',
    excerpt: 'Modular off-grid storage units help perishable produce reach urban markets fresher and at fairer prices.',
    content: 'Agritech cooperatives operating across northern and middle-belt farm clusters report higher farmer earnings.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Business',
    categorySlug: 'business',
    author: 'Fatima Ibrahim',
    status: 'Draft',
    publishedDate: '—',
    publishedTime: '',
    thumbnail: '/images/top-economy.jpg',
    featured: false,
    topStory: false,
  },
  {
    id: 'art-extra-7',
    slug: 'university-stem-fellowships-open-2026-cohort',
    title: 'National STEM Fellowships Open Applications for 2026 Cohort',
    excerpt: 'Research grants support clean energy engineering, computational biology, and public data science.',
    content: 'University consortia announced expanded laboratory stipends and industry mentorship tracks for graduate fellows.\n\nNote: Demonstration editorial article for preview purposes.',
    category: 'Health',
    categorySlug: 'health',
    author: 'Adaeze Nwosu',
    status: 'Published',
    publishedDate: 'Dec 06, 2025',
    publishedTime: '09:40 AM',
    thumbnail: '/images/top-education.jpg',
    featured: false,
    topStory: false,
  },
];

export const INITIAL_CMS_ARTICLES: CmsArticle[] = RAW_INITIAL_CMS_ARTICLES.slice(0, 24);

export const INITIAL_CMS_CATEGORIES: CmsCategory[] = [
  { id: 'cat-top', name: 'Top Stories', slug: 'top-stories', color: '#E30613', description: 'Lead homepage headlines and breaking dispatches.' },
  ...CATEGORIES.map((c, i) => ({
    id: `cat-${i + 1}`,
    name: c.shortName ?? c.name,
    slug: c.slug,
    color: c.color,
    description: c.description,
  })),
];

export const INITIAL_AUDIT_LOGS: CmsAuditLog[] = [
  { id: 'log-1', action: 'Published article', target: 'Nigeria Charts New Path for a Brighter Future', actor: 'Admin', timestamp: 'Dec 15, 2025 · 10:30 AM', type: 'create' },
  { id: 'log-2', action: 'Updated draft', target: 'AI: A New Era of Innovation', actor: 'Admin', timestamp: 'Dec 15, 2025 · 09:48 AM', type: 'update' },
  { id: 'log-3', action: 'Saved Brand Settings', target: 'Primary Color #E30613', actor: 'Admin', timestamp: 'Dec 15, 2025 · 08:20 AM', type: 'brand' },
  { id: 'log-4', action: 'Published article', target: 'Super Eagles Gear Up for World Cup Qualifier', actor: 'Admin', timestamp: 'Dec 15, 2025 · 07:50 AM', type: 'create' },
];

export const INITIAL_COMMENTS: CmsComment[] = [
  { id: 'c-1', articleTitle: 'Nigeria Charts New Path for a Brighter Future', author: 'Chinedu Okafor', content: 'Clear and well-structured overview of the legislative roadmap.', date: 'Dec 15, 2025 · 10:42 AM', status: 'Approved' },
  { id: 'c-2', articleTitle: 'Lagos Targets Smarter, Greener City by 2030', author: 'Amina Bello', content: 'Looking forward to seeing the clean transit lanes expand to the mainland.', date: 'Dec 15, 2025 · 09:30 AM', status: 'Approved' },
  { id: 'c-3', articleTitle: 'New Health Plan to Improve Access Across Nigeria', author: 'Dr. Kemi Adeyemi', content: 'Primary clinic digitization will make referrals significantly faster.', date: 'Dec 15, 2025 · 08:12 AM', status: 'Pending' },
];

export const INITIAL_SUBSCRIBERS: CmsSubscriber[] = [
  { id: 'sub-1', email: 'editorial.reader@example.com', subscribedAt: 'Dec 15, 2025', status: 'Active' },
  { id: 'sub-2', email: 'lagos.briefing@example.com', subscribedAt: 'Dec 14, 2025', status: 'Active' },
  { id: 'sub-3', email: 'markets.desk@example.com', subscribedAt: 'Dec 13, 2025', status: 'Active' },
  { id: 'sub-4', email: 'abuja.policy@example.com', subscribedAt: 'Dec 12, 2025', status: 'Active' },
];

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
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80) || `article-${Date.now()}`;
}
