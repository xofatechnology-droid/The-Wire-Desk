import { NextResponse } from 'next/server';
import { issueDemoSession } from '@/lib/auth';

export async function POST() {
  const { token, user } = issueDemoSession();
  return NextResponse.json({ token, user, previewOnly: true });
}
