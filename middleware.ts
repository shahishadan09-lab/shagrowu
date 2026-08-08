import { NextResponse, type NextRequest } from "next/server";

/**
 * Per-request CSP nonce. Next.js automatically applies this nonce to its own
 * internal bootstrap/hydration scripts once it detects a nonce in the
 * Content-Security-Policy response header — no extra config needed for
 * framework-injected scripts. Only scripts WE author (e.g. the JSON-LD tag
 * in app/layout.tsx) need the nonce passed explicitly via `headers()`.
 *
 * `style-src 'unsafe-inline'` is kept deliberately: Tailwind compiles
 * arbitrary values into real stylesheet rules at build time (not inline
 * style attributes), and Framer Motion sets styles via the DOM `style`
 * property in JS, which CSP's style-src does not govern at all. Removing
 * 'unsafe-inline' from style-src would add complexity for no measurable
 * security gain here — script injection is the actual attack surface this
 * addresses, not style injection.
 */
export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");

  const cspHeader = `
    default-src 'self';
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic';
    style-src 'self' 'unsafe-inline';
    img-src 'self' data: blob: *.supabase.co;
    font-src 'self' data:;
    connect-src 'self' *.supabase.co vitals.vercel-insights.com;
    frame-ancestors 'none';
    base-uri 'self';
    form-action 'self';
    object-src 'none';
    upgrade-insecure-requests;
  `.replace(/\s{2,}/g, " ").trim();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspHeader);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", cspHeader);

  return response;
}

export const config = {
  matcher: [
    // Apply to all routes except static assets and image optimization,
    // which don't render HTML and don't need a per-request nonce.
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
