-- ShagrowU flagship site: initial schema + RLS policies.
-- Run via Supabase SQL editor or CLI migration BEFORE any production traffic
-- hits this project. An unauthenticated public site with an open table is a
-- real, common breach pattern — this file is not optional polish.

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  source_page text,
  created_at timestamptz not null default now(),
  handled boolean not null default false
);

alter table public.contact_submissions enable row level security;

-- Anonymous visitors may INSERT (submit the form) and nothing else.
create policy "contact_submissions_insert_anon"
  on public.contact_submissions
  for insert
  to anon
  with check (true);

-- Explicitly no select/update/delete policy for anon or authenticated —
-- reads happen only via the service-role key from the server, which
-- bypasses RLS by design. Do not add a public select policy here.

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  client text not null,
  industry text[] not null default '{}',
  capability text[] not null default '{}',
  summary text,
  outcome_metrics jsonb not null default '[]',
  cover_image jsonb,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

create policy "projects_select_published"
  on public.projects
  for select
  to anon, authenticated
  using (published = true);

-- No public insert/update/delete — content is authored via the service-role
-- key (internal tooling) only, matching the MDX-first launch strategy where
-- this table exists for the future CMS migration, not active use yet.

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  linked_case_study_id uuid references public.projects(id),
  published boolean not null default false,
  published_at timestamptz
);

alter table public.blog_posts enable row level security;

create policy "blog_posts_select_published"
  on public.blog_posts
  for select
  to anon, authenticated
  using (published = true);

-- Enforce the SEO review's internal-linking requirement at the data layer,
-- not just as an editorial guideline: a post cannot be published without a
-- linked case study.
alter table public.blog_posts
  add constraint blog_posts_requires_case_study
  check (published = false or linked_case_study_id is not null);
