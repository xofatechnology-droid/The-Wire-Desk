import { NextResponse, type NextRequest } from 'next/server';

// XOFA Bot Shield — blocks common site-cloners, scrapers, and AI training crawlers
// on the live Marketplace preview deployment.
const XOFA_BOT_SHIELD_RE =
  /(httrack|webcopier|sitesucker|teleport|cyotek|wget|scrapy|python-requests|python-urllib|go-http-client|gptbot|chatgpt-user|oai-searchbot|claudebot|anthropic-ai|perplexitybot|ccbot|bytespider|diffbot|firecrawl|apify|ahrefsbot|semrushbot|mj12bot|phantomjs|selenium|curl\/)/i;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/api/health' || pathname === '/health') {
    return NextResponse.next();
  }

  const ua = request.headers.get('user-agent') || '';
  if (XOFA_BOT_SHIELD_RE.test(ua)) {
    return NextResponse.json(
      { error: 'Access denied by XOFA Bot Shield' },
      {
        status: 403,
        headers: { 'X-XOFA-Shield': 'blocked-bot' },
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
