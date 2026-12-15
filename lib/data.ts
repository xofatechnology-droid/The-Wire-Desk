import { Post, Category, Author } from '@/types';
import { SITE_INFO } from '@/lib/site-info';
import categoriesData from '@/data/content/categories.json';
import authorsData from '@/data/content/authors.json';
import articlesData from '@/data/content/articles.json';

export const COLORS = SITE_INFO.colors;

export const CATEGORIES: Category[] = categoriesData as Category[];

export const AUTHORS: Author[] = authorsData as Author[];

type RawArticleRecord = Omit<Post, 'author'> & { authorId: string };

const AUTHOR_BY_ID = new Map<string, Author>(AUTHORS.map((a) => [a.id, a]));

export const POSTS: Post[] = (articlesData as RawArticleRecord[]).map(({ authorId, ...article }) => ({
  ...article,
  author: AUTHOR_BY_ID.get(authorId) ?? AUTHORS[0],
}));

export function getHeroSlides(): Post[] {
  return POSTS.filter((p) => typeof p.heroOrder === 'number').sort(
    (a, b) => (a.heroOrder ?? 99) - (b.heroOrder ?? 99)
  );
}

export function getLatestSidebarPosts(limit: number = 4): Post[] {
  const marked = POSTS.filter((p) => p.isLatestSidebar);
  if (marked.length >= limit) return marked.slice(0, limit);
  return getLatestPosts(limit);
}

export function getTopStories(): { featured: Post; secondary: Post[] } {
  const top = POSTS.filter((p) => p.isTopStory);
  return {
    featured: top[0] ?? POSTS[0],
    secondary: top.slice(1, 4),
  };
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return POSTS.filter((p) => p.category === categorySlug).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getFeaturedPosts(): Post[] {
  return POSTS.filter((p) => p.featured);
}

export function getLatestPosts(limit?: number): Post[] {
  const sorted = [...POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
}

export function getTrendingPosts(limit: number = 5): Post[] {
  const ranked = POSTS.filter((p) => typeof p.trendingRank === 'number').sort(
    (a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99)
  );
  const rest = POSTS.filter((p) => typeof p.trendingRank !== 'number');
  return [...ranked, ...rest].slice(0, limit);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((a) => a.slug === slug);
}

export function getPostsByAuthor(authorSlug: string): Post[] {
  return POSTS.filter((p) => p.author.slug === authorSlug).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getRelatedPosts(post: Post, limit: number = 3): Post[] {
  const sameCategory = POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  );
  const others = POSTS.filter(
    (p) => p.slug !== post.slug && p.category !== post.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getPrevNextPosts(slug: string): { prev?: Post; next?: Post } {
  const sorted = getLatestPosts();
  const idx = sorted.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? sorted[idx - 1] : undefined,
    next: idx < sorted.length - 1 ? sorted[idx + 1] : undefined,
  };
}

export function searchAllPosts(query: string): Post[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return POSTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.author.name.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.content.toLowerCase().includes(q)
  );
}

export function getPostsByTagSlug(tagSlug: string): { tagName: string; posts: Post[] } {
  const normalized = tagSlug.toLowerCase().replace(/-/g, ' ');
  const matched = POSTS.filter((p) =>
    p.tags.some(
      (t) =>
        t.toLowerCase() === normalized ||
        t.toLowerCase().replace(/\s+/g, '-') === tagSlug.toLowerCase()
    )
  );
  const firstTag = matched[0]?.tags.find(
    (t) =>
      t.toLowerCase() === normalized ||
      t.toLowerCase().replace(/\s+/g, '-') === tagSlug.toLowerCase()
  );
  return {
    tagName: firstTag || tagSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    posts: matched,
  };
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
