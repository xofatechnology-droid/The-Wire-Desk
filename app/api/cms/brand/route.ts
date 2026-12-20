import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { extractBearerToken, isSuperAdmin, verifySessionToken } from '@/lib/auth';
import type { SiteInfoConfig } from '@/lib/site-info';

const SITE_INFO_PATH = path.resolve(process.cwd(), 'data', 'info', 'site.json');
const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;
const SAFE_DATA_IMAGE_RE = /^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/;

function requireAdmin(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  return verifySessionToken(token);
}

function readSiteInfo(): SiteInfoConfig {
  return JSON.parse(fs.readFileSync(SITE_INFO_PATH, 'utf8')) as SiteInfoConfig;
}

function writeSiteInfoAtomic(data: SiteInfoConfig): void {
  const tmpPath = `${SITE_INFO_PATH}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  fs.renameSync(tmpPath, SITE_INFO_PATH);
}

function sanitizeImageDataUrl(val: unknown): string | null | undefined {
  if (val === undefined) return undefined;
  if (val === null || val === '') return null;
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  if (trimmed.length > 2_800_000) return undefined;
  if (SAFE_DATA_IMAGE_RE.test(trimmed)) return trimmed;
  return undefined;
}

export async function GET(request: NextRequest) {
  const user = requireAdmin(request);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  const siteInfo = readSiteInfo();
  return NextResponse.json({ brand: siteInfo.brand, contact: siteInfo.contact });
}

export async function PUT(request: NextRequest) {
  const user = requireAdmin(request);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (!isSuperAdmin(user)) {
    return NextResponse.json(
      { error: 'Demo Preview mode is read-only. Sign in as an administrator to update brand settings.' },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid settings payload.' }, { status: 400 });
  }

  const siteInfo = readSiteInfo();
  const nextBrand = { ...siteInfo.brand };

  if (typeof body.siteTitle === 'string' && body.siteTitle.trim()) {
    nextBrand.siteTitle = body.siteTitle.trim().slice(0, 80);
  }
  if (typeof body.tagline === 'string') {
    nextBrand.tagline = body.tagline.trim().slice(0, 140);
  }
  if (typeof body.primaryColor === 'string' && HEX_COLOR_RE.test(body.primaryColor.trim())) {
    nextBrand.primaryColor = body.primaryColor.trim();
  }
  if (typeof body.secondaryColor === 'string' && HEX_COLOR_RE.test(body.secondaryColor.trim())) {
    nextBrand.secondaryColor = body.secondaryColor.trim();
  }

  const logoVal = sanitizeImageDataUrl(body.logoDataUrl);
  if (logoVal !== undefined) nextBrand.logoDataUrl = logoVal;

  const faviconVal = sanitizeImageDataUrl(body.faviconDataUrl);
  if (faviconVal !== undefined) nextBrand.faviconDataUrl = faviconVal;

  const nextInfo: SiteInfoConfig = {
    ...siteInfo,
    brand: nextBrand,
    colors: {
      ...siteInfo.colors,
      primary: nextBrand.primaryColor,
      navy: nextBrand.secondaryColor,
    },
  };

  writeSiteInfoAtomic(nextInfo);
  revalidatePath('/');

  return NextResponse.json({ brand: nextInfo.brand });
}
