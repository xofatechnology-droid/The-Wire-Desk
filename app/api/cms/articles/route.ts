import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { extractBearerToken, isSuperAdmin, verifySessionToken } from '@/lib/auth';
import { sanitizeSafeUrl } from '@/lib/utils';

const CONTENT_DIR = path.resolve(process.cwd(), 'data', 'content');
const ARTICLES_PATH = path.join(CONTENT_DIR, 'articles.json');
const CATEGORIES_PATH = path.join(CONTENT_DIR, 'categories.json');
const AUTHORS_PATH = path.join(CONTENT_DIR, 'authors.json');
const MEDIA_PATH = path.join(CONTENT_DIR, 'media.json');

interface StoredArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  authorId: string;
  featuredImage: string;
  thumbnail: string;
  heroImage?: string;
  imageCaption?: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  timeAgo: string;
  featured: boolean;
  breaking: boolean;
  heroOrder?: number;
  heroKicker?: string;
  isTopStory?: boolean;
  isLatestSidebar?: boolean;
  trendingRank?: number;
  status?: 'Published' | 'Draft';
}

interface StoredAuthor {
  id: string;
  name: string;
  slug: string;
  role: string;
}

function requireAdmin(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  return verifySessionToken(token);
}

function readJson<T>(filePath: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function toSafeSlug(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 90) || `article-${Date.now()}`
  );
}

function validateImageSrc(raw: unknown): string {
  if (typeof raw !== 'string') return '/images/generated/human-nigeria-reporter.jpg';
  const trimmed = raw.trim();
  if (!trimmed) return '/images/generated/human-nigeria-reporter.jpg';
  if (trimmed.startsWith('data:image/')) {
    // Allow strictly safe raster data URLs (never SVG)
    if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
      return trimmed.slice(0, 4_500_000);
    }
    return '/images/generated/human-nigeria-reporter.jpg';
  }
  return sanitizeSafeUrl(trimmed) || '/images/generated/human-nigeria-reporter.jpg';
}

export async function GET(request: NextRequest) {
  const user = requireAdmin(request);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const articles = readJson<StoredArticle[]>(ARTICLES_PATH, []);
  const categories = readJson<Array<{ slug: string; name: string; shortName?: string; color: string; description: string }>>(CATEGORIES_PATH, []);
  const authors = readJson<StoredAuthor[]>(AUTHORS_PATH, []);
  const media = readJson<Array<{ id: string; name: string; url: string; category: string; dimensions: string }>>(MEDIA_PATH, []);

  return NextResponse.json({ articles, categories, authors, media });
}

export async function POST(request: NextRequest) {
  const user = requireAdmin(request);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (!isSuperAdmin(user)) {
    return NextResponse.json(
      { error: 'Demo Preview mode is read-only. Sign in as an administrator to publish changes.' },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const title = typeof body?.title === 'string' ? body.title.trim().slice(0, 200) : '';
  if (!title) {
    return NextResponse.json({ error: 'Article title is required.' }, { status: 400 });
  }

  const articles = readJson<StoredArticle[]>(ARTICLES_PATH, []);
  const categories = readJson<Array<{ slug: string }>>(CATEGORIES_PATH, []);
  const validCatSlugs = new Set(categories.map((c) => c.slug));

  const category =
    typeof body?.category === 'string' && validCatSlugs.has(body.category)
      ? body.category
      : 'politics';

  const excerpt =
    typeof body?.excerpt === 'string' && body.excerpt.trim()
      ? body.excerpt.trim().slice(0, 400)
      : title;
  const content =
    typeof body?.content === 'string' && body.content.trim()
      ? body.content.trim().slice(0, 40_000)
      : `<p>${excerpt}</p>`;
  const image = validateImageSrc(body?.thumbnail ?? body?.featuredImage);
  const status = body?.status === 'Draft' ? 'Draft' : 'Published';
  const nowIso = new Date().toISOString();

  const rawSlug = typeof body?.slug === 'string' && body.slug.trim() ? toSafeSlug(body.slug) : toSafeSlug(title);
  const slugExists = articles.some((a) => a.slug === rawSlug);
  const slug = slugExists ? `${rawSlug}-${Date.now().toString(36).slice(-4)}` : rawSlug;

  const created: StoredArticle = {
    id: `art-${crypto.randomBytes(5).toString('hex')}`,
    slug,
    title,
    subtitle: excerpt,
    excerpt,
    content,
    category,
    tags: Array.isArray(body?.tags)
      ? body.tags.filter((t: unknown): t is string => typeof t === 'string').map((t: string) => t.trim().slice(0, 40)).filter(Boolean).slice(0, 10)
      : [category.charAt(0).toUpperCase() + category.slice(1)],
    authorId: typeof body?.authorId === 'string' && body.authorId.trim() ? body.authorId.trim() : '1',
    featuredImage: image,
    thumbnail: image,
    publishedAt: nowIso,
    updatedAt: nowIso,
    readingTime: Math.max(1, Math.ceil(content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200)),
    timeAgo: 'Just now',
    featured: Boolean(body?.featured),
    breaking: Boolean(body?.breaking),
    isTopStory: Boolean(body?.isTopStory),
    status,
  };

  writeJsonAtomic(ARTICLES_PATH, [created, ...articles]);
  revalidatePath('/');
  revalidatePath(`/post/${created.slug}`);
  revalidatePath(`/category/${created.category}`);

  return NextResponse.json({ article: created }, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const user = requireAdmin(request);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (!isSuperAdmin(user)) {
    return NextResponse.json(
      { error: 'Demo Preview mode is read-only. Sign in as an administrator to save edits.' },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === 'string' ? body.id : '';
  if (!id) {
    return NextResponse.json({ error: 'Article id is required.' }, { status: 400 });
  }

  const articles = readJson<StoredArticle[]>(ARTICLES_PATH, []);
  const idx = articles.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
  }

  const existing = articles[idx];
  const title = typeof body?.title === 'string' && body.title.trim() ? body.title.trim().slice(0, 200) : existing.title;
  const excerpt = typeof body?.excerpt === 'string' ? body.excerpt.trim().slice(0, 400) : existing.excerpt;
  const content = typeof body?.content === 'string' ? body.content.trim().slice(0, 40_000) : existing.content;
  const image = body?.thumbnail || body?.featuredImage ? validateImageSrc(body.thumbnail ?? body.featuredImage) : existing.featuredImage;

  const updated: StoredArticle = {
    ...existing,
    title,
    subtitle: excerpt || existing.subtitle,
    excerpt: excerpt || existing.excerpt,
    content: content || existing.content,
    category: typeof body?.category === 'string' && body.category.trim() ? body.category.trim() : existing.category,
    authorId: typeof body?.authorId === 'string' && body.authorId.trim() ? body.authorId.trim() : existing.authorId,
    featuredImage: image,
    thumbnail: image,
    ...(existing.heroImage ? { heroImage: image } : {}),
    featured: typeof body?.featured === 'boolean' ? body.featured : existing.featured,
    isTopStory: typeof body?.isTopStory === 'boolean' ? body.isTopStory : existing.isTopStory,
    status: body?.status === 'Draft' ? 'Draft' : body?.status === 'Published' ? 'Published' : existing.status ?? 'Published',
    updatedAt: new Date().toISOString(),
  };

  articles[idx] = updated;
  writeJsonAtomic(ARTICLES_PATH, articles);
  revalidatePath('/');
  revalidatePath(`/post/${updated.slug}`);
  revalidatePath(`/category/${updated.category}`);

  return NextResponse.json({ article: updated });
}

export async function DELETE(request: NextRequest) {
  const user = requireAdmin(request);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (!isSuperAdmin(user)) {
    return NextResponse.json(
      { error: 'Demo Preview mode is read-only. Sign in as an administrator to delete articles.' },
      { status: 403 }
    );
  }

  const idsParam = request.nextUrl.searchParams.get('ids') || request.nextUrl.searchParams.get('id') || '';
  const ids = idsParam.split(',').map((s) => s.trim()).filter(Boolean);
  if (ids.length === 0) {
    return NextResponse.json({ error: 'Article id is required.' }, { status: 400 });
  }

  const idSet = new Set(ids);
  const articles = readJson<StoredArticle[]>(ARTICLES_PATH, []);
  const next = articles.filter((a) => !idSet.has(a.id));
  if (next.length === articles.length) {
    return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
  }

  writeJsonAtomic(ARTICLES_PATH, next);
  revalidatePath('/');

  return NextResponse.json({ deletedCount: articles.length - next.length });
}
