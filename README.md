# ShagrowU Flagship Site

Production foundation for the ShagrowU flagship website, built against the
approved Business Blueprint → Architecture Review → Design System docs.

## Setup

```bash
npm install
cp .env.example .env.local   # fill in real values
npm run dev
```

## What's actually verified (not just written)

This codebase was checked with real tooling in a sandboxed environment, not
just written and assumed correct:

- `npm install` — succeeds cleanly, zero peer-dependency conflicts, zero
  deprecated-package warnings.
- `npx tsc --noEmit` — passes with strict mode, `noUncheckedIndexedAccess`,
  and every other flag in `tsconfig.json` enabled. Zero errors.
- `npx eslint .` — passes with `next/core-web-vitals` + `next/typescript`
  rulesets. Zero errors in project source.
- `npx next build` — **could not be verified end-to-end in this sandbox**
  because the build environment's network allowlist blocks
  `fonts.googleapis.com`, which `next/font/google` needs at build time. This
  is an environment restriction, not a code defect — it will resolve on
  Vercel or any normal CI runner. If you want to remove this dependency
  entirely, swap `next/font/google` in `app/layout.tsx` for self-hosted
  font files via `next/font/local` — same API, zero external fetch.

## Real issues found and fixed during the build (audit log)

Rather than claim a clean audit with no evidence, here's what was actually
wrong and what was done about it:

1. **Peer dependency conflict.** `@react-three/drei@9.x` requires React 18;
   the project was initially pinned to React 19. `npm install` failed
   outright. Fixed by pinning React/ReactDOM/@types to 18.3.x — matches
   what the rest of the R3F v8 ecosystem actually supports.
2. **Known CVE.** `next@15.1.6` has a disclosed security vulnerability
   (CVE-2025-66478). Bumped to `15.5.22`, the latest patched 15.x release —
   stayed on the same major to avoid an unreviewed App Router API jump.
3. **Deprecated packages.** `@studio-freight/lenis` was renamed to `lenis`;
   `@vercel/kv` is deprecated in favor of `@upstash/redis`. Both swapped for
   their maintained successors — `lib/rate-limit.ts` and
   `components/motion/SmoothScrollProvider.tsx` updated accordingly. Env var
   names were kept aligned with what Vercel's own KV/Upstash integration
   provisions, so no redeploy-time renaming is needed.
4. **Strict-mode TypeScript errors (2, both real):**
   - `Button.tsx` typed its props as plain `ButtonHTMLAttributes` while
     rendering a `motion.button` — the two prop sets conflict on drag/
     animation event handlers. Fixed by typing `ButtonProps` against
     Framer Motion's own `HTMLMotionProps<"button">`.
   - `SmoothScrollProvider.tsx` registered one anonymous function with
     `gsap.ticker.add()` and tried to remove a *different* anonymous
     function in cleanup — the ticker callback was never actually being
     unregistered on unmount, a real memory-leak-shaped bug. Fixed by
     storing a single stable function reference for both add and remove.
5. **Lint config gap.** The initial ESLint run reported 5,259 problems —
   all of them in `.next/types/**`, Next.js's own auto-generated
   type-checking artifacts, not project code. The flat-config setup wasn't
   excluding `.next/`. Fixed the ignore pattern; real project source lints
   clean (0 errors).

## Honest scope note — what is NOT in this codebase

- **No fabricated case studies, client logos, or metrics.** `lib/data/
  projects.ts` returns real, empty data until actual client work exists.
  Every page that depends on it (`/`, `/work`, `/work/[slug]`) has a
  genuine designed empty state instead. Filling this in with placeholder
  "Client A / Client B" content was deliberately avoided — it would look
  exactly like the templated competitors this site is positioned against,
  and would violate the launch-content gate from the SEO review.
- **No real legal copy.** `/privacy` and `/terms` are explicitly marked
  as placeholders in-page. Do not deploy without real review.
- **`app/robots.ts` defaults to blocking all crawlers** until
  `LAUNCH_READY=true` is set in production env vars — this is the SEO
  review's minimum-content gate enforced in code, not just documented.
- **RLS migration exists (`supabase/migrations/0001_init.sql`) but has not
  been run against a real Supabase project** in this environment — no
  Supabase project credentials exist here to run it against. Run it before
  any production traffic touches the database.
- **Blog content, additional case studies, and the CMS migration** are
  Phase 2/3 per the approved roadmap — not part of this launch scaffold.

## Environment variables

See `.env.example`. All are required for full functionality; the app will
throw a clear error at startup if Supabase vars are missing (see
`lib/supabase.ts`), rather than failing silently later.
