import { NextRequest, NextResponse } from 'next/server';
import { extractBearerToken, verifySessionToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  const user = verifySessionToken(token);

  if (!user) {
    return NextResponse.json(
      { authenticated: false, error: 'Authentication required.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    { authenticated: true, user },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
