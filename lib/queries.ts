import { createClient } from '@/lib/supabase/server';
import { isDemoMode, demo } from '@/lib/demo';
import type { Post, Category, SiteSettings, Tag } from '@/lib/types';

// Every query falls back to bundled demo content when Supabase isn't configured
// (see lib/demo). Once env vars are set, real data is used automatically.

const POST_SELECT = `
  *,
  category:categories(*),
  author:profiles(*),
  tags:post_tags(tag:tags(*))
`;

function flattenTags(post: any): Post {
  return { ...post, tags: (post.tags ?? []).map((t: any) => t.tag) };
}

const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  site_name: 'The Wire Desk',
  tagline: 'Reporting, without the noise.',
  logo_url: null,
  favicon_url: null,
  adsense_client_id: null,
  adsense_header_slot: null,
  adsense_sidebar_slot: null,
  adsense_in_article_slot: null,
  social_twitter: null,
  social_facebook: null,
  social_instagram: null,
  social_youtube: null,
  contact_email: null,
  contact_phone: null,
  contact_address: null,
  footer_text: 'All rights reserved.',
};

export async function getSiteSettings(): Promise<SiteSettings> {
  if (isDemoMode) return demo.settings();
  const supabase = createClient();
  const { data } = await supabase.from('site_settings').select('*').eq('id', 1).single();
  return { ...DEFAULT_SETTINGS, ...(data ?? {}) };
}

export async function getCategories(): Promise<Category[]> {
  if (isDemoMode) return demo.categories();
  const supabase = createClient();
  const { data } = await supabase.from('categories').select('*').order('name');
  return data ?? [];
}

export async function getFeaturedPosts(limit = 5): Promise<Post[]> {
  if (isDemoMode) return demo.posts().filter((p) => p.is_featured).slice(0, limit);
  const supabase = createClient();
  const { data } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('status', 'published')
    .eq('is_featured', true)
    .order('published_at', { ascending: false })
    .limit(limit);
  return (data ?? []).map(flattenTags);
}

export async function getLatestPosts(limit = 12, offset = 0): Promise<Post[]> {
  if (isDemoMode) return demo.posts().slice(offset, offset + limit);
  const supabase = createClient();
  const { data } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1);
  return (data ?? []).map(flattenTags);
}

export async function getTrendingPosts(limit = 5): Promise<Post[]> {
  if (isDemoMode) return demo.posts().sort((a, b) => b.views - a.views).slice(0, limit);
  const supabase = createClient();
  const { data } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('status', 'published')
    .order('views', { ascending: false })
    .limit(limit);
  return (data ?? []).map(flattenTags);
}

export async function getBreakingPosts(limit = 6): Promise<Post[]> {
  if (isDemoMode) return demo.posts().filter((p) => p.is_breaking).slice(0, limit);
  const supabase = createClient();
  const { data } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('status', 'published')
    .eq('is_breaking', true)
    .order('published_at', { ascending: false })
    .limit(limit);
  return (data ?? []).map(flattenTags);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (isDemoMode) return demo.posts().find((p) => p.slug === slug) ?? null;
  const supabase = createClient();
  const { data } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('slug', slug)
    .single();
  return data ? flattenTags(data) : null;
}

export async function getPostsByCategory(slug: string, limit = 12, offset = 0): Promise<{ posts: Post[]; category: Category | null }> {
  if (isDemoMode) {
    const category = demo.categoryBySlug(slug);
    if (!category) return { posts: [], category: null };
    const posts = demo.posts().filter((p) => p.category_id === category.id).slice(offset, offset + limit);
    return { posts, category };
  }
  const supabase = createClient();
  const { data: category } = await supabase.from('categories').select('*').eq('slug', slug).single();
  if (!category) return { posts: [], category: null };
  const { data } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('status', 'published')
    .eq('category_id', category.id)
    .order('published_at', { ascending: false })
    .range(offset, offset + limit - 1);
  return { posts: (data ?? []).map(flattenTags), category };
}

export async function getPostsByTag(slug: string): Promise<{ tag: Tag | null; posts: Post[] }> {
  if (isDemoMode) {
    const tag = demo.tagBySlug(slug);
    if (!tag) return { tag: null, posts: [] };
    return { tag, posts: demo.posts().filter((p) => p.tags?.some((t) => t.slug === slug)) };
  }
  const supabase = createClient();
  const { data: tag } = await supabase.from('tags').select('*').eq('slug', slug).single();
  if (!tag) return { tag: null, posts: [] };
  const { data } = await supabase
    .from('post_tags')
    .select('post:posts(*, category:categories(*), author:profiles(*))')
    .eq('tag_id', tag.id);
  const posts = (data ?? [])
    .map((row: any) => row.post)
    .filter((p: any) => p && p.status === 'published')
    .sort((a: any, b: any) => (b.published_at || '').localeCompare(a.published_at || ''));
  return { tag, posts };
}

export async function getRelatedPosts(post: Post, limit = 4): Promise<Post[]> {
  if (isDemoMode) {
    const others = demo.posts().filter((p) => p.id !== post.id);
    const sameCategory = others.filter((p) => p.category_id === post.category_id);
    // Top up with latest stories so every demo article shows a full related grid
    return [...sameCategory, ...others.filter((p) => !sameCategory.includes(p))].slice(0, limit);
  }
  const supabase = createClient();
  const { data } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('status', 'published')
    .eq('category_id', post.category_id)
    .neq('id', post.id)
    .order('published_at', { ascending: false })
    .limit(limit);
  return (data ?? []).map(flattenTags);
}

export async function searchPosts(query: string): Promise<Post[]> {
  const cleaned = query.trim().slice(0, 120);
  if (!cleaned) return [];

  if (isDemoMode) {
    const q = cleaned.toLowerCase();
    return demo
      .posts()
      .filter((p) => [p.title, p.excerpt ?? '', p.content].some((f) => f.toLowerCase().includes(q)))
      .slice(0, 30);
  }

  // Strip PostgREST filter delimiters so user input cannot inject extra filter clauses
  const safeFilterTerm = cleaned.replace(/[(),%*\\]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!safeFilterTerm) return [];

  const supabase = createClient();
  const { data } = await supabase
    .from('posts')
    .select(POST_SELECT)
    .eq('status', 'published')
    .or(
      `title.ilike.%${safeFilterTerm}%,excerpt.ilike.%${safeFilterTerm}%,content.ilike.%${safeFilterTerm}%`
    )
    .order('published_at', { ascending: false })
    .limit(30);
  return (data ?? []).map(flattenTags);
}

export async function getSitemapEntries(): Promise<{ posts: { slug: string; updated_at: string }[]; categories: { slug: string }[] }> {
  if (isDemoMode) {
    return {
      posts: demo.posts().map((p) => ({ slug: p.slug, updated_at: p.updated_at })),
      categories: demo.categories().map((c) => ({ slug: c.slug })),
    };
  }
  const supabase = createClient();
  const [{ data: posts }, { data: categories }] = await Promise.all([
    supabase.from('posts').select('slug, updated_at').eq('status', 'published'),
    supabase.from('categories').select('slug'),
  ]);
  return { posts: posts ?? [], categories: categories ?? [] };
}

export async function incrementViews(postId: string) {
  if (isDemoMode) return;
  const supabase = createClient();
  await supabase.rpc('increment_post_views', { post_id: postId });
}
