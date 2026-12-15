import { NextRequest, NextResponse } from 'next/server';
import { claimInitialAdmin } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const name = typeof body.name === 'string' ? body.name : undefined;

  const result = claimInitialAdmin(email, password, name);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json(
    { token: result.token, user: result.user },
    { status: 201, headers: { 'Cache-Control': 'no-store' } }
  );
}
