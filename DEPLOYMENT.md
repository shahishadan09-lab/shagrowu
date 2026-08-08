# Deployment Runbook

Everything code-level, config-level, and judgment-call-level has already been
handled in this repository. What's left below is the small set of things
that genuinely cannot be done by anyone except ShagrowU — they require
creating accounts and holding credentials that don't exist yet.

## What's already decided and done (no action needed)

- **`LAUNCH_READY` defaults to `false`.** This is a deliberate call, not an
  oversight: `app/robots.ts` blocks all crawlers until this is explicitly
  set to `true` in production. Flip it only once real case studies exist
  (see SEO review's minimum-content gate) — indexing an empty portfolio
  would hurt more than help. **This is the one setting you should
  consciously decide to change, not just fill in.**
- **Privacy Policy** — written for real, directly from what the code
  actually collects (`app/privacy/page.tsx`). Accurate as of today; get a
  lawyer to sign off on jurisdiction-specific wording before treating it as
  final, but it's not a placeholder anymore.
- **Terms of Service** — deliberately NOT written. It requires real
  business decisions (payment terms, refund policy, IP transfer, liability)
  that only ShagrowU can make. `app/terms/page.tsx` lists exactly which
  decisions are needed.
- Security headers, CSP with per-request nonces, RLS policies, rate
  limiting, error handling, accessibility — all implemented and verified
  with `tsc`/`eslint` against the actual source.

## What only you can do (needs your own accounts)

### 1. Supabase project
1. Create a project at supabase.com.
2. Run `supabase/migrations/0001_init.sql` in the SQL editor — this creates
   the tables **with RLS already enabled**. Don't skip this file; without
   it, either nothing works or (worse) something works insecurely.
3. Copy the Project URL, anon key, and service role key into your
   deployment's environment variables (see `.env.example`).
4. Create **two** Supabase projects if you want preview deployments
   isolated from production data (recommended, per the architecture
   review) — one for `production`, one for `preview`/`staging`.

### 2. Upstash Redis (rate limiting)
1. Create a free Redis database at upstash.com, or use Vercel's Upstash
   integration directly from your Vercel project dashboard (this
   auto-populates the `KV_REST_API_*` env vars for you — the easier path).
2. If done manually, copy `KV_REST_API_URL` and `KV_REST_API_TOKEN` into
   your env vars.

### 3. Resend (contact form email notifications) — optional
1. Create an account at resend.com, verify a sending domain.
2. Add `RESEND_API_KEY` and `STUDIO_NOTIFICATION_EMAIL` to env vars.
3. **If you skip this:** the contact form still works fully — submissions
   still save to Supabase — you just won't get an email ping and will need
   to check the database directly.

### 4. Domain
`lib/seo.ts` currently has `SITE_URL = "https://shagrowu.com"` as a
placeholder — I could not verify whether ShagrowU actually owns this
domain (that's an account/registrar fact, not something I can check from
here). Confirm the real domain and update that one constant before launch;
it feeds every canonical URL, sitemap entry, and Open Graph tag on the
site.

### 5. Vercel project
1. Import this repository into Vercel.
2. Add every variable from `.env.example` in Project Settings → Environment
   Variables — separately for Production and Preview if you set up two
   Supabase projects per step 1.
3. Deploy. First deploy will fetch Google Fonts at build time — this
   couldn't be verified in the sandbox this was built in (network-
   restricted), so **watch the first build log** specifically for font
   fetch errors. If it fails, the fallback is switching `next/font/google`
   to `next/font/local` in `app/layout.tsx` with self-hosted font files.
4. Once live and `LAUNCH_READY=true`, submit the sitemap
   (`/sitemap.xml`) in Google Search Console.

## Order of operations

Supabase → Upstash → (optional) Resend → confirm domain → Vercel env vars
→ deploy → verify contact form end-to-end on the live URL → flip
`LAUNCH_READY=true` only once real case studies are published.
