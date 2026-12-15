import { NextResponse } from 'next/server';
import { getAuthStatus } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(getAuthStatus(), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
