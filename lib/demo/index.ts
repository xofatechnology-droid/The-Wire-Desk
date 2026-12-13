// Demo-mode data layer. Converts lib/demo/content.ts into the same shapes the
// Supabase queries return, so every page renders identically without a database.
import type { Post, Category, Tag, Profile, SiteSettings } from '@/lib/types';
import { demoAuthors, demoCategories, demoPosts, demoSettings, demoTags } from './content';

/** True when Supabase isn't configured, or demo mode is forced on. */
export const isDemoMode =
  process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const EPOCH = '2026-01-01T00:00:00.000Z';
const HOUR = 3_600_000;

const categories: Category[] = demoCategories.map((c, i) => ({
  id: `cat-${i + 1}`,
  name: c.name,
  slug: c.slug,
  description: c.description,
  created_at: EPOCH,
}));

const tags: Tag[] = demoTags.map((t, i) => ({ id: `tag-${i + 1}`, name: t.name, slug: t.slug }));

const authors: Profile[] = demoAuthors.map((a) => ({
  id: a.id,
  full_name: a.full_name,
  avatar_url: null,
  role: 'editor',
  created_at: EPOCH,
}));

// Dates are relative to "now" so the demo always looks freshly published.
function buildPosts(): Post[] {
  const now = Date.now();
  return demoPosts.map((p, i) => {
    const category = categories.find((c) => c.slug === p.category) ?? null;
    const published = new Date(now - p.hoursAgo * HOUR).toISOString();
    return {
      id: `post-${i + 1}`,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content: p.content,
      cover_image_url: p.image,
      youtube_url: p.youtube ?? null,
      audio_url: p.audio ?? null,
      category_id: category?.id ?? null,
      author_id: authors[p.author]?.id ?? null,
      status: 'published',
      is_featured: Boolean(p.featured),
      is_breaking: Boolean(p.breaking),
      seo_title: null,
      seo_description: null,
      og_image: null,
      views: p.views,
      published_at: published,
      created_at: published,
      updated_at: published,
      category,
      author: authors[p.author] ?? null,
      tags: tags.filter((t) => p.tags.includes(t.slug)),
    };
  });
}

const byNewest = (a: Post, b: Post) => (b.published_at ?? '').localeCompare(a.published_at ?? '');

export const demo = {
  settings(): SiteSettings {
    return {
      id: 1,
      logo_url: null,
      favicon_url: null,
      adsense_client_id: null,
      adsense_header_slot: null,
      adsense_sidebar_slot: null,
      adsense_in_article_slot: null,
      ...demoSettings,
    };
  },
  categories: () => [...categories].sort((a, b) => a.name.localeCompare(b.name)),
  posts: () => buildPosts().sort(byNewest),
  tagBySlug: (slug: string) => tags.find((t) => t.slug === slug) ?? null,
  categoryBySlug: (slug: string) => categories.find((c) => c.slug === slug) ?? null,
};
