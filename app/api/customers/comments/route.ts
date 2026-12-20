import { NextRequest, NextResponse } from 'next/server';
import { extractBearerToken, isSuperAdmin, verifySessionToken } from '@/lib/auth';
import {
  addComment,
  deleteCommentRecord,
  listAllComments,
  listPublicComments,
  updateCommentStatus,
} from '@/lib/customer-store';

export async function GET(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  const adminUser = verifySessionToken(token);

  // Authenticated Super Administrators receive the full moderation list (without exposing raw emails)
  if (isSuperAdmin(adminUser) && request.nextUrl.searchParams.get('scope') === 'admin') {
    const comments = listAllComments().map(({ email: _email, ...rest }) => rest);
    return NextResponse.json({ comments });
  }

  // Demo Preview sessions only receive already-public approved comments (never private pending submissions)
  const articleTitle = request.nextUrl.searchParams.get('articleTitle') || undefined;
  return NextResponse.json({ comments: listPublicComments(articleTitle) });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const result = addComment({
    articleTitle: typeof body?.articleTitle === 'string' ? body.articleTitle : '',
    author: typeof body?.author === 'string' ? body.author : '',
    email: typeof body?.email === 'string' ? body.email : undefined,
    content: typeof body?.content === 'string' ? body.content : '',
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json({ comment: result.comment }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const token = extractBearerToken(request.headers.get('authorization'));
  const user = verifySessionToken(token);
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (!isSuperAdmin(user)) {
    return NextResponse.json({ error: 'Demo Preview mode is read-only.' }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === 'string' ? body.id : '';
  const status = body?.status === 'Approved' ? 'Approved' : body?.status === 'Pending' ? 'Pending' : null;
  if (!id || !status) {
    return NextResponse.json({ error: 'Valid comment id and status are required.' }, { status: 400 });
  }

  const updated = updateCommentStatus(id, status);
  return NextResponse.json({ updated });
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
    return NextResponse.json({ error: 'Comment id is required.' }, { status: 400 });
  }

  const deleted = deleteCommentRecord(id);
  return NextResponse.json({ deleted });
}
