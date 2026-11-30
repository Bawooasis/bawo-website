-- Partner link events: anon may INSERT only, never SELECT.
-- FILE ONLY — do not apply to production until this file is reviewed.
-- Depends on: 20261116_partner_growth.sql and 20261119_partner_rls.sql
-- Website writes with the anon key and Prefer: return=minimal.
-- Admin reads stay on partner_link_events_select_own (authenticated admin).

-- ---------------------------------------------------------------------------
-- Allow the website event names alongside the original app event names.
-- ---------------------------------------------------------------------------
do $$
declare
  r record;
begin
  for r in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace nsp on nsp.oid = rel.relnamespace
    where nsp.nspname = 'public'
      and rel.relname = 'partner_link_events'
      and con.contype = 'c'
      and pg_get_constraintdef(con.oid) ilike '%event_type%'
  loop
    execute format(
      'alter table public.partner_link_events drop constraint %I',
      r.conname
    );
  end loop;
end $$;

alter table public.partner_link_events
  add constraint partner_link_events_event_type_check
  check (
    event_type in (
      'click',
      'join_click',
      'waitlist_signup',
      'signup',
      'save',
      'activation'
    )
  );

-- Keep the existing security-definer helper in sync with the new event names.
create or replace function public.record_partner_link_event(
  p_partner_code text,
  p_event_type text,
  p_session_id text default null,
  p_path text default null,
  p_meta jsonb default '{}'::jsonb
)
returns uuid
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  v_partner_id uuid;
  v_event_id uuid;
begin
  if p_event_type is null
     or p_event_type not in (
       'click',
       'join_click',
       'waitlist_signup',
       'signup',
       'save',
       'activation'
     ) then
    raise exception 'invalid event_type' using errcode = '22023';
  end if;

  select id
    into v_partner_id
  from public.partner_profiles
  where code = p_partner_code
    and status = 'approved'
  limit 1;

  if v_partner_id is null then
    raise exception 'partner code not found or not approved' using errcode = 'P0002';
  end if;

  insert into public.partner_link_events (
    partner_id, event_type, session_id, path, meta
  ) values (
    v_partner_id,
    p_event_type,
    nullif(btrim(coalesce(p_session_id, '')), ''),
    nullif(btrim(coalesce(p_path, '')), ''),
    coalesce(p_meta, '{}'::jsonb)
  )
  returning id into v_event_id;

  return v_event_id;
end;
$$;

revoke all on function public.record_partner_link_event(text, text, text, text, jsonb) from public;
grant execute on function public.record_partner_link_event(text, text, text, text, jsonb)
  to anon, authenticated, service_role;

-- True only for an approved partner and an allowed event type.
-- Security definer so the anon insert policy can check partner_profiles
-- without granting anon SELECT on that table.
create or replace function public.partner_event_may_insert(
  p_partner_id uuid,
  p_event_type text
)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
  select p_event_type in (
    'click',
    'join_click',
    'waitlist_signup',
    'signup',
    'save',
    'activation'
  )
  and exists (
    select 1
    from public.partner_profiles
    where id = p_partner_id
      and status = 'approved'
  );
$$;

revoke all on function public.partner_event_may_insert(uuid, text) from public;
grant execute on function public.partner_event_may_insert(uuid, text)
  to anon, authenticated, service_role;

alter table public.partner_link_events enable row level security;

drop policy if exists partner_link_events_anon_insert on public.partner_link_events;
create policy partner_link_events_anon_insert
  on public.partner_link_events
  for insert
  to anon
  with check (public.partner_event_may_insert(partner_id, event_type));

revoke all on table public.partner_link_events from anon;
grant insert on table public.partner_link_events to anon;
revoke select on table public.partner_link_events from anon;

grant select on table public.partner_link_events to authenticated;
grant all on table public.partner_link_events to service_role;
