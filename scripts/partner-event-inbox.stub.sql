-- Local stand-in for the parts of Supabase that the partner event inbox
-- migration touches. Used only by scripts/partner-event-inbox-db.test.sh.
-- Mirrors production public.external_events (columns, checks, policies) as of Jan 2, 2027.
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;

create schema auth;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
create function auth.role() returns text language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), current_user)
$$;
grant usage on schema auth to anon, authenticated, service_role;
grant usage on schema public to anon, authenticated, service_role;

create table public.users (id uuid primary key, is_admin boolean, role text);
create function public.current_app_user_row_id() returns uuid language sql stable security definer set search_path = public as $$ select auth.uid() $$;
create function public.is_current_user_admin() returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select (u.is_admin = true or u.role in ('admin','super_admin')) from public.users u where u.id = auth.uid() limit 1), false)
$$;
create function public.current_app_user_is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select u.is_admin = true or u.role = 'admin' from public.users u where u.id = public.current_app_user_row_id() limit 1), false)
$$;

create table public.external_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'eventbrite',
  provider_id text not null,
  title text not null,
  description text,
  url text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  city text,
  country text,
  venue_name text,
  image_url text,
  tags text[],
  source text default 'eventbrite',
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  region text default 'nyc',
  location text,
  status text default 'approved',
  is_featured boolean not null default false,
  submitted_by uuid references auth.users(id) on delete set null,
  moderation_status text not null default 'approved',
  source_url text,
  category text,
  promoter_ticket_url text,
  promo_code text,
  promo_code_note text,
  affiliate_source text,
  constraint chk_moderation_status check (moderation_status = any (array['approved','pending','rejected'])),
  constraint unique_provider_event unique (provider, provider_id)
);
alter table public.external_events enable row level security;
grant select, insert, update, delete on public.external_events to anon, authenticated, service_role;

create policy "External events are viewable by everyone" on public.external_events for select to public using (true);
create policy "Service role can manage external events" on public.external_events for all to public
  using (auth.role() = 'service_role') with check (auth.role() = 'service_role');
create policy "Users can delete own pending community events" on public.external_events for delete to authenticated
  using (submitted_by = auth.uid() and moderation_status = 'pending');
create policy "Users can submit community events" on public.external_events for insert to authenticated
  with check (provider = any (array['community','bawosocial']) and moderation_status = 'pending' and submitted_by = auth.uid());
create policy "Users can update own pending community events" on public.external_events for update to authenticated
  using (submitted_by = auth.uid() and moderation_status = 'pending')
  with check (submitted_by = auth.uid() and moderation_status = 'pending');
