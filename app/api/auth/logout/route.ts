import { NextRequest, NextResponse } from 'next/server';
import { extractBearerToken, revokeSessionToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  revokeSessionToken(token);
  return NextResponse.json(
    { signedOut: true },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
