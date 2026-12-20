import { NextRequest, NextResponse } from 'next/server';
import { extractBearerToken, isSuperAdmin, verifySessionToken } from '@/lib/auth';
import { addSubscriber, listSubscribers, removeSubscriber } from '@/lib/customer-store';

const DEMO_SUBSCRIBERS = [
  { id: 'demo-sub-1', email: 'reader.preview@example.com', subscribedAt: '2026-01-15T09:30:00.000Z', status: 'Active' as const },
  { id: 'demo-sub-2', email: 'markets.digest@example.com', subscribedAt: '2026-01-18T14:15:00.000Z', status: 'Active' as const },
];

export async function GET(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  const user = verifySessionToken(token);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (!isSuperAdmin(user)) {
    return NextResponse.json({ subscribers: DEMO_SUBSCRIBERS, previewOnly: true });
  }

  return NextResponse.json({ subscribers: listSubscribers() });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email : '';

  const result = addSubscriber(email);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(
    {
      subscribed: true,
      alreadySubscribed: result.alreadySubscribed,
    },
    { status: 201 }
  );
}

export async function DELETE(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  const user = verifySessionToken(token);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (!isSuperAdmin(user)) {
    return NextResponse.json({ error: 'Demo Preview mode is read-only.' }, { status: 403 });
  }

  const id = request.nextUrl.searchParams.get('id') || '';
  if (!id) {
    return NextResponse.json({ error: 'Subscriber id is required.' }, { status: 400 });
  }

  const removed = removeSubscriber(id);
  return NextResponse.json({ removed });
}
