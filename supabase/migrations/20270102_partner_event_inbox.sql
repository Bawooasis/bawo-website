-- Partner event inbox: partners send an event from joinbawo.com/partners and
-- it lands as a draft (moderation_status = 'pending') in the admin Event
-- submissions queue. Nothing shows in the app until Alexander approves it there.
--
-- FILE ONLY — do not apply to production without Alexander's go-ahead.
-- Admin check: public.is_current_user_admin() / public.current_app_user_is_admin() (existing).
--
-- 1. public.partner_event_submissions: private contact details (no public read).
-- 2. public.submit_partner_event(...): the only way the website writes. It checks
--    every field, blocks Lagos TSQ / Afrobeats Times Square (do-not-contact), and
--    rate limits, then inserts a pending draft into public.external_events.
-- 3. external_events read policy: the public sees approved events only (today it
--    sees every row, so drafts and rejected events can reach the app's Ask tab).

-- ---------------------------------------------------------------------------
-- 1. Private contact table
-- ---------------------------------------------------------------------------
create table if not exists public.partner_event_submissions (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.external_events(id) on delete cascade,
  contact_name text not null,
  contact_email text not null,
  organization text not null,
  partner_type text,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists partner_event_submissions_email_created_idx
  on public.partner_event_submissions (lower(contact_email), created_at desc);
create index if not exists partner_event_submissions_created_idx
  on public.partner_event_submissions (created_at desc);

alter table public.partner_event_submissions enable row level security;
revoke all on table public.partner_event_submissions from anon, authenticated;

drop policy if exists partner_event_submissions_admin_select on public.partner_event_submissions;
create policy partner_event_submissions_admin_select
  on public.partner_event_submissions
  for select
  to authenticated
  using ((select public.is_current_user_admin()) or (select public.current_app_user_is_admin()));
grant select on table public.partner_event_submissions to authenticated;

comment on table public.partner_event_submissions is
  'Who sent each partner event from joinbawo.com/partners. Admins only; never public.';

-- ---------------------------------------------------------------------------
-- 2. Submit function (anon may call; it only ever writes a pending draft)
-- ---------------------------------------------------------------------------
create or replace function public.partner_event_is_blocked(p_text text)
returns boolean
language sql
immutable
set search_path = public
as $$
  select coalesce(
    regexp_replace(lower(p_text), '[^a-z0-9]', '', 'g') ~
      '(lagostsq|lagosnyc|afrobeatstimessquare|afrobeatstimesquare)',
    false
  );
$$;

create or replace function public.submit_partner_event(
  p_contact_name text,
  p_contact_email text,
  p_organization text,
  p_partner_type text,
  p_title text,
  p_starts_at timestamptz,
  p_ends_at timestamptz,
  p_venue_name text,
  p_location text,
  p_city text,
  p_url text,
  p_image_url text,
  p_description text,
  p_category text,
  p_note text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := left(btrim(regexp_replace(coalesce(p_contact_name, ''), '\s+', ' ', 'g')), 80);
  v_email text := lower(btrim(coalesce(p_contact_email, '')));
  v_org text := left(btrim(regexp_replace(coalesce(p_organization, ''), '\s+', ' ', 'g')), 120);
  v_type text := nullif(left(btrim(coalesce(p_partner_type, '')), 60), '');
  v_title text := btrim(regexp_replace(coalesce(p_title, ''), '\s+', ' ', 'g'));
  v_venue text := nullif(left(btrim(regexp_replace(coalesce(p_venue_name, ''), '\s+', ' ', 'g')), 120), '');
  v_location text := nullif(left(btrim(regexp_replace(coalesce(p_location, ''), '\s+', ' ', 'g')), 200), '');
  v_city text := coalesce(nullif(left(btrim(coalesce(p_city, '')), 80), ''), 'New York');
  v_url text := nullif(btrim(coalesce(p_url, '')), '');
  v_image text := nullif(btrim(coalesce(p_image_url, '')), '');
  v_desc text := nullif(left(btrim(coalesce(p_description, '')), 2000), '');
  v_category text := nullif(left(lower(btrim(coalesce(p_category, ''))), 40), '');
  v_note text := nullif(left(btrim(coalesce(p_note, '')), 500), '');
  v_event_id uuid;
begin
  if length(v_name) < 2 then
    raise exception 'Please add your name' using errcode = '22023';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[a-z]{2,}$' or length(v_email) > 200 then
    raise exception 'Please add a valid email' using errcode = '22023';
  end if;
  if length(v_org) < 2 then
    raise exception 'Please add your organization or brand' using errcode = '22023';
  end if;
  if length(v_title) < 3 or length(v_title) > 140 then
    raise exception 'Event name should be 3 to 140 characters' using errcode = '22023';
  end if;
  if p_starts_at is null then
    raise exception 'Please add when the event starts' using errcode = '22023';
  end if;
  if p_starts_at < now() - interval '1 hour' then
    raise exception 'That start time has already passed' using errcode = '22023';
  end if;
  if p_starts_at > now() + interval '400 days' then
    raise exception 'That start time is too far ahead' using errcode = '22023';
  end if;
  if p_ends_at is not null and (p_ends_at < p_starts_at or p_ends_at > p_starts_at + interval '7 days') then
    raise exception 'End time should be after the start and within a week' using errcode = '22023';
  end if;
  if v_venue is null and v_location is null then
    raise exception 'Please add the venue or address' using errcode = '22023';
  end if;
  if v_url is null then
    raise exception 'Please add a ticket or info link' using errcode = '22023';
  end if;
  if v_url !~* '^https://[^\s/]+\.[^\s]+$' or length(v_url) > 500 then
    raise exception 'Ticket link should start with https://' using errcode = '22023';
  end if;
  if v_image is not null and (v_image !~* '^https://[^\s/]+\.[^\s]+$' or length(v_image) > 500) then
    raise exception 'Flyer link should start with https://' using errcode = '22023';
  end if;
  if v_category is not null and v_category !~ '^[a-z &/-]+$' then
    v_category := null;
  end if;

  -- Do-not-contact organizers and venues (same list the importers use).
  if public.partner_event_is_blocked(concat_ws(' ', v_org, v_title, v_venue, v_location, v_url, v_email)) then
    raise exception 'We can''t list this event' using errcode = '42501';
  end if;

  -- Rate limits: 5 per email per day, 60 site-wide per hour.
  if (select count(*) from public.partner_event_submissions s
      where lower(s.contact_email) = v_email
        and s.created_at > now() - interval '1 day') >= 5 then
    raise exception 'You''ve sent a lot of events today. Please try again tomorrow' using errcode = '54000';
  end if;
  if (select count(*) from public.partner_event_submissions s
      where s.created_at > now() - interval '1 hour') >= 60 then
    raise exception 'We''re getting a lot of events right now. Please try again in an hour' using errcode = '54000';
  end if;

  insert into public.external_events (
    provider, provider_id, title, description, url, starts_at, ends_at,
    city, venue_name, location, image_url, tags, source, region,
    status, moderation_status, is_featured, submitted_by, category, source_url
  ) values (
    'partner',
    'partner-' || gen_random_uuid()::text,
    left(v_title, 140),
    v_desc,
    v_url,
    p_starts_at,
    p_ends_at,
    v_city,
    v_venue,
    v_location,
    v_image,
    array['partner'],
    'partner-form',
    'nyc',
    'draft',
    'pending',
    false,
    null,
    v_category,
    v_url
  )
  returning id into v_event_id;

  insert into public.partner_event_submissions (
    event_id, contact_name, contact_email, organization, partner_type, note
  ) values (
    v_event_id, v_name, v_email, v_org, v_type, v_note
  );

  return v_event_id;
end;
$$;

revoke all on function public.submit_partner_event(text, text, text, text, text, timestamptz, timestamptz, text, text, text, text, text, text, text, text) from public;
grant execute on function public.submit_partner_event(text, text, text, text, text, timestamptz, timestamptz, text, text, text, text, text, text, text, text) to anon, authenticated;

comment on function public.submit_partner_event(text, text, text, text, text, timestamptz, timestamptz, text, text, text, text, text, text, text, text) is
  'joinbawo.com/partners event form. Always inserts moderation_status = pending; approve in joinbawo.com/admin.';

-- ---------------------------------------------------------------------------
-- 3. Public sees approved events only
-- ---------------------------------------------------------------------------
drop policy if exists "External events are viewable by everyone" on public.external_events;
drop policy if exists external_events_public_select_approved on public.external_events;
create policy external_events_public_select_approved
  on public.external_events
  for select
  to anon, authenticated
  using (moderation_status = 'approved');

drop policy if exists external_events_select_own_or_admin on public.external_events;
create policy external_events_select_own_or_admin
  on public.external_events
  for select
  to authenticated
  using (
    submitted_by = (select auth.uid())
    or (select public.is_current_user_admin())
    or (select public.current_app_user_is_admin())
  );
