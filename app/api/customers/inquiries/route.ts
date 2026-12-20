import { NextRequest, NextResponse } from 'next/server';
import { extractBearerToken, isSuperAdmin, verifySessionToken } from '@/lib/auth';
import { addInquiry, listInquiries } from '@/lib/customer-store';

const DEMO_INQUIRIES = [
  {
    id: 'demo-inq-1',
    type: 'advertise' as const,
    name: 'Sample Media Partner',
    email: 'partner.preview@example.com',
    category: 'Homepage Sponsorship',
    message: 'Sample advertising inquiry shown in Demo Preview mode. Live customer inquiries are hidden until administrator sign-in.',
    submittedAt: '2026-01-20T11:00:00.000Z',
  },
];

export async function GET(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  const user = verifySessionToken(token);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (!isSuperAdmin(user)) {
    return NextResponse.json({ inquiries: DEMO_INQUIRIES, previewOnly: true });
  }

  return NextResponse.json({ inquiries: listInquiries() });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const result = addInquiry({
    type: body?.type === 'advertise' ? 'advertise' : 'contact',
    name: typeof body?.name === 'string' ? body.name : '',
    email: typeof body?.email === 'string' ? body.email : '',
    category: typeof body?.category === 'string' ? body.category : 'General',
    message: typeof body?.message === 'string' ? body.message : '',
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json({ received: true, id: result.inquiry.id }, { status: 201 });
}
