'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { toSlug, excerptFromMarkdown, sanitizeSafeUrl } from '@/lib/utils';
import type { SiteSettings } from '@/lib/types';

const ALLOWED_SETTINGS_FIELDS = [
  'site_name',
  'tagline',
  'logo_url',
  'favicon_url',
  'adsense_client_id',
  'adsense_header_slot',
  'adsense_sidebar_slot',
  'adsense_in_article_slot',
  'social_twitter',
  'social_facebook',
  'social_instagram',
  'social_youtube',
  'contact_email',
  'contact_phone',
  'contact_address',
  'footer_text',
] as const;

const URL_SETTINGS_FIELDS = new Set<string>([
  'logo_url',
  'favicon_url',
  'social_twitter',
  'social_facebook',
  'social_instagram',
  'social_youtube',
]);

async function requireStaffUser() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { error: 'Database backend is not configured.' as const, user: null, supabase: null };
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' as const, user: null, supabase: null };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, role')
    .eq('id', user.id)
    .single();

  if (!profile || !['admin', 'editor'].includes(profile.role)) {
    return { error: 'Insufficient permissions' as const, user: null, supabase: null };
  }

  return { error: null, user, supabase };
}

// ---------- AUTH ----------

export async function signIn(formData: FormData) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { error: 'Supabase is not configured. Use /crud for built-in CMS sign in.' };
  }

  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  if (!email || !password) return { error: 'Email and password are required.' };

  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: 'Invalid email or password.' };
  redirect('/admin');
}

export async function signOut() {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = createClient();
    await supabase.auth.signOut();
  }
  redirect('/admin/login');
}

// ---------- POSTS ----------

export interface PostFormInput {
  id?: string;
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  cover_image_url?: string;
  youtube_url?: string;
  audio_url?: string;
  category_id?: string;
  status: 'draft' | 'published';
  is_featured?: boolean;
  is_breaking?: boolean;
  seo_title?: string;
  seo_description?: string;
  og_image?: string;
  tag_names?: string[];
}

export async function savePost(input: PostFormInput) {
  const auth = await requireStaffUser();
  if (auth.error || !auth.supabase || !auth.user) return { error: auth.error || 'Not authenticated' };
  const { supabase, user } = auth;

  const title = input.title?.trim();
  if (!title) return { error: 'Title is required.' };
  const status = input.status === 'published' ? 'published' : 'draft';

  const slug = input.slug?.trim() ? toSlug(input.slug) : toSlug(title);
  const excerpt = input.excerpt?.trim() || excerptFromMarkdown(input.content || '');

  const payload: Record<string, unknown> = {
    title,
    slug,
    excerpt,
    content: input.content || '',
    cover_image_url: sanitizeSafeUrl(input.cover_image_url) || null,
    youtube_url: sanitizeSafeUrl(input.youtube_url) || null,
    audio_url: sanitizeSafeUrl(input.audio_url) || null,
    category_id: input.category_id || null,
    status,
    is_featured: !!input.is_featured,
    is_breaking: !!input.is_breaking,
    seo_title: input.seo_title?.trim() || null,
    seo_description: input.seo_description?.trim() || null,
    og_image: sanitizeSafeUrl(input.og_image) || null,
    author_id: user.id,
  };
  if (status === 'published') {
    payload.published_at = new Date().toISOString();
  }

  let postId = input.id;
  if (postId) {
    const { error } = await supabase.from('posts').update(payload).eq('id', postId);
    if (error) return { error: error.message };
  } else {
    const { data, error } = await supabase.from('posts').insert(payload).select('id').single();
    if (error) return { error: error.message };
    postId = data.id;
  }

  if (postId && input.tag_names) {
    await syncTags(postId, input.tag_names);
  }

  revalidatePath('/');
  revalidatePath(`/post/${slug}`);
  revalidatePath('/admin/posts');
  return { success: true, id: postId, slug };
}

async function syncTags(postId: string, tagNames: string[]) {
  const auth = await requireStaffUser();
  if (auth.error || !auth.supabase) return;
  const { supabase } = auth;

  const clean = tagNames.map((t) => t.trim()).filter(Boolean).slice(0, 20);

  const tagIds: string[] = [];
  for (const name of clean) {
    const slug = toSlug(name);
    if (!slug) continue;
    const { data: existing } = await supabase.from('tags').select('id').eq('slug', slug).single();
    if (existing) {
      tagIds.push(existing.id);
    } else {
      const { data: created } = await supabase.from('tags').insert({ name, slug }).select('id').single();
      if (created) tagIds.push(created.id);
    }
  }

  await supabase.from('post_tags').delete().eq('post_id', postId);
  if (tagIds.length) {
    await supabase.from('post_tags').insert(tagIds.map((tag_id) => ({ post_id: postId, tag_id })));
  }
}

export async function deletePost(id: string) {
  const auth = await requireStaffUser();
  if (auth.error || !auth.supabase) return { error: auth.error || 'Not authenticated' };
  if (!id || typeof id !== 'string') return { error: 'Invalid post ID' };

  const { error } = await auth.supabase.from('posts').delete().eq('id', id);
  revalidatePath('/admin/posts');
  revalidatePath('/');
  return { error: error?.message };
}

// ---------- CATEGORIES ----------

export async function saveCategory(input: { id?: string; name: string; description?: string }) {
  const auth = await requireStaffUser();
  if (auth.error || !auth.supabase) return { error: auth.error || 'Not authenticated' };

  const name = input.name?.trim();
  if (!name) return { error: 'Category name is required.' };
  const slug = toSlug(name);
  if (!slug) return { error: 'Invalid category name.' };

  if (input.id) {
    const { error } = await auth.supabase
      .from('categories')
      .update({ name, slug, description: input.description?.trim() || null })
      .eq('id', input.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await auth.supabase
      .from('categories')
      .insert({ name, slug, description: input.description?.trim() || null });
    if (error) return { error: error.message };
  }
  revalidatePath('/admin/categories');
  revalidatePath('/');
  return { success: true };
}

export async function deleteCategory(id: string) {
  const auth = await requireStaffUser();
  if (auth.error || !auth.supabase) return { error: auth.error || 'Not authenticated' };
  if (!id || typeof id !== 'string') return { error: 'Invalid category ID' };

  const { error } = await auth.supabase.from('categories').delete().eq('id', id);
  revalidatePath('/admin/categories');
  return { error: error?.message };
}

// ---------- SITE SETTINGS ----------

export async function saveSiteSettings(input: Partial<SiteSettings>) {
  const auth = await requireStaffUser();
  if (auth.error || !auth.supabase) return { error: auth.error || 'Not authenticated' };

  // Strict field allowlist to prevent mass assignment
  const rawInput = input as Record<string, unknown>;
  const sanitized: Record<string, string | null> = {};
  for (const field of ALLOWED_SETTINGS_FIELDS) {
    if (field in rawInput) {
      const raw = rawInput[field];
      if (raw === null || raw === undefined || raw === '') {
        sanitized[field] = null;
      } else if (typeof raw === 'string') {
        sanitized[field] = URL_SETTINGS_FIELDS.has(field)
          ? sanitizeSafeUrl(raw)
          : raw.trim().slice(0, 500);
      }
    }
  }

  const { error } = await auth.supabase.from('site_settings').update(sanitized).eq('id', 1);
  if (error) return { error: error.message };
  revalidatePath('/');
  revalidatePath('/admin/settings');
  return { success: true };
}

// ---------- MEDIA ----------

export async function recordMedia(input: { url: string; filename: string; file_type: string }) {
  const auth = await requireStaffUser();
  if (auth.error || !auth.supabase || !auth.user) return { error: auth.error || 'Not authenticated' };

  const safeUrl = sanitizeSafeUrl(input.url);
  if (!safeUrl) return { error: 'Invalid media URL' };

  const { error } = await auth.supabase.from('media').insert({
    url: safeUrl,
    filename: String(input.filename || '').slice(0, 255),
    file_type: String(input.file_type || '').slice(0, 100),
    uploaded_by: auth.user.id,
  });
  revalidatePath('/admin/media');
  return { error: error?.message };
}

export async function deleteMedia(id: string, url: string) {
  const auth = await requireStaffUser();
  if (auth.error || !auth.supabase) return { error: auth.error || 'Not authenticated' };
  if (!id || typeof id !== 'string') return { error: 'Invalid media ID' };

  // Extract storage path safely and block any directory traversal
  const marker = '/storage/v1/object/public/media/';
  const idx = typeof url === 'string' ? url.indexOf(marker) : -1;
  if (idx !== -1) {
    const rawPath = url.slice(idx + marker.length).split('?')[0];
    if (rawPath && !rawPath.includes('..') && !rawPath.startsWith('/')) {
      await auth.supabase.storage.from('media').remove([rawPath]);
    }
  }

  const { error } = await auth.supabase.from('media').delete().eq('id', id);
  revalidatePath('/admin/media');
  return { error: error?.message };
}
