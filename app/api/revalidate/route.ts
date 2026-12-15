import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { timingSafeEqualString } from '@/lib/auth';

// Supabase Database Webhook endpoint for instant cache revalidation.
// Send REVALIDATE_SECRET via `Authorization: Bearer <secret>` or `x-revalidate-secret` header.
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.REVALIDATE_SECRET?.trim();
  if (!expectedSecret) {
    return NextResponse.json(
      { error: 'Revalidation webhook is not configured.' },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get('authorization');
  const bearerSecret = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : null;
  const headerSecret = request.headers.get('x-revalidate-secret')?.trim() || null;
  const providedSecret = bearerSecret || headerSecret;

  if (!providedSecret || !timingSafeEqualString(providedSecret, expectedSecret)) {
    return NextResponse.json({ error: 'Invalid secret' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const rawSlug = typeof body?.record?.slug === 'string' ? body.record.slug.trim() : '';

  revalidatePath('/');
  if (rawSlug && SLUG_REGEX.test(rawSlug)) {
    revalidatePath(`/post/${rawSlug}`);
  }
  revalidatePath('/sitemap.xml');

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
