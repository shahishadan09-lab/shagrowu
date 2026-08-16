-- ShagrowU Portfolio CMS/Admin: schema extension + admin auth + storage.
-- Additive only — does not touch contact_submissions or blog_posts.
-- Safe to run more than once (every statement is idempotent).

-- ============================================================
-- 1. New columns on public.projects
-- ============================================================

alter table public.projects
  add column if not exists short_description text,
  add column if not exists full_description text,
  add column if not exists client_name text,
  add column if not exists service text[] not null default '{}',
  add column if not exists technologies text[] not null default '{}',
  add column if not exists project_type text,
  add column if not exists problem text,
  add column if not exists solution text,
  add column if not exists outcome text,
  add column if not exists results text,
  add column if not exists gallery_images jsonb not null default '[]',
  add column if not exists live_url text,
  add column if not exists featured boolean not null default false,
  add column if not exists project_date date,
  add column if not exists seo_title text,
  add column if not exists seo_description text;

-- ============================================================
-- 2. admin_users — the actual authorization boundary
-- ============================================================

create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Deliberately NO select/insert/update/delete policy for anon or
-- authenticated here. The only way to read this table is the
-- service-role key, called server-side. Do not add a public policy —
-- if this table becomes readable, the RLS admin check below becomes
-- meaningless (anyone could see who the admins are; worse, a bug that
-- lets someone INSERT into this table would grant them admin).

-- ============================================================
-- 3 & 4. RLS configuration + exact admin authorization policies
--         on public.projects
-- ============================================================

-- Existing "projects_select_published" policy (public read, published
-- only) is untouched — re-declared here via drop-and-recreate only for
-- idempotency, content unchanged from 0001_init.sql.
drop policy if exists "projects_select_published" on public.projects;
create policy "projects_select_published"
  on public.projects
  for select
  to anon, authenticated
  using (published = true);

-- NEW: authenticated admins (rows present in admin_users) can also
-- SELECT unpublished/draft projects — needed so the admin dashboard can
-- list drafts, not just published ones.
drop policy if exists "projects_admin_select_all" on public.projects;
create policy "projects_admin_select_all"
  on public.projects
  for select
  to authenticated
  using (
    exists (select 1 from public.admin_users a where a.id = auth.uid())
  );

-- NEW: authenticated admins can INSERT/UPDATE/DELETE. This is a second,
-- defense-in-depth layer — the actual admin write path in the app uses
-- the service-role key (which bypasses RLS entirely) after its own
-- server-side admin_users check. This policy exists so that even a
-- future authenticated (non-service-role) write attempt is still
-- blocked unless the user is a real admin — a bug in the app-layer
-- check doesn't become a bug in the database.
drop policy if exists "projects_admin_insert" on public.projects;
create policy "projects_admin_insert"
  on public.projects
  for insert
  to authenticated
  with check (
    exists (select 1 from public.admin_users a where a.id = auth.uid())
  );

drop policy if exists "projects_admin_update" on public.projects;
create policy "projects_admin_update"
  on public.projects
  for update
  to authenticated
  using (
    exists (select 1 from public.admin_users a where a.id = auth.uid())
  )
  with check (
    exists (select 1 from public.admin_users a where a.id = auth.uid())
  );

drop policy if exists "projects_admin_delete" on public.projects;
create policy "projects_admin_delete"
  on public.projects
  for delete
  to authenticated
  using (
    exists (select 1 from public.admin_users a where a.id = auth.uid())
  );

-- ============================================================
-- 5. Portfolio image storage bucket
-- ============================================================

-- Public read (images must display on the public site), 5MB limit,
-- restricted to actual image MIME types — enforced by Supabase Storage
-- itself, not just by RLS, so an oversized or wrong-type upload is
-- rejected before it ever reaches a policy check.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-images',
  'portfolio-images',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ============================================================
-- 6. Exact storage SELECT/INSERT/UPDATE/DELETE policies
-- ============================================================

-- Note: RLS is already enabled on storage.objects by default on every
-- Supabase project, and only Supabase's internal role can toggle it —
-- attempting to re-enable it here fails with "must be owner of table
-- objects". Safe to skip; it's already on.

drop policy if exists "portfolio_images_public_read" on storage.objects;
create policy "portfolio_images_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-images');

drop policy if exists "portfolio_images_admin_insert" on storage.objects;
create policy "portfolio_images_admin_insert"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-images'
    and exists (select 1 from public.admin_users a where a.id = auth.uid())
  );

drop policy if exists "portfolio_images_admin_update" on storage.objects;
create policy "portfolio_images_admin_update"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'portfolio-images'
    and exists (select 1 from public.admin_users a where a.id = auth.uid())
  )
  with check (
    bucket_id = 'portfolio-images'
    and exists (select 1 from public.admin_users a where a.id = auth.uid())
  );

drop policy if exists "portfolio_images_admin_delete" on storage.objects;
create policy "portfolio_images_admin_delete"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'portfolio-images'
    and exists (select 1 from public.admin_users a where a.id = auth.uid())
  );

-- ============================================================
-- 7. Indexes
-- ============================================================

-- slug and admin_users.email already have unique constraints, which
-- create their own indexes automatically — not duplicated here.

create index if not exists idx_projects_published
  on public.projects (published)
  where published = true;

create index if not exists idx_projects_featured
  on public.projects (featured)
  where featured = true;
