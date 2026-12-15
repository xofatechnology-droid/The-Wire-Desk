import { NextRequest, NextResponse } from 'next/server';
import {
  checkRateLimit,
  clearRateLimit,
  recordFailedAttempt,
  verifyCredentials,
} from '@/lib/auth';

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  const limit = checkRateLimit(clientIp);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many failed sign-in attempts. Try again in ${limit.retryAfterSec ?? 60}s.` },
      { status: 429, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  const result = verifyCredentials(email, password);
  if (!result.ok) {
    recordFailedAttempt(clientIp);
    return NextResponse.json(
      { error: result.error },
      { status: result.status, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  clearRateLimit(clientIp);
  return NextResponse.json(
    { token: result.token, user: result.user },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
