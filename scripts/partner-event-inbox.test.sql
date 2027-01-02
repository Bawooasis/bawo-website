-- Runs after the stub and the migration. Any failed check raises and stops psql.
\set ON_ERROR_STOP on

insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),  -- admin
  ('00000000-0000-0000-0000-00000000000b');  -- member who submitted in the app
insert into public.users (id, is_admin, role) values
  ('00000000-0000-0000-0000-00000000000a', true, 'admin'),
  ('00000000-0000-0000-0000-00000000000b', false, 'member');

insert into public.external_events (provider, provider_id, title, starts_at, moderation_status, status)
values ('eventbrite', 'eb-1', 'Approved Afrobeats night', now() + interval '3 days', 'approved', 'approved');
insert into public.external_events (provider, provider_id, title, starts_at, moderation_status, status, submitted_by)
values ('community', 'c-1', 'Member tip waiting', now() + interval '3 days', 'pending', 'pending', '00000000-0000-0000-0000-00000000000b');
insert into public.external_events (provider, provider_id, title, starts_at, moderation_status, status)
values ('community', 'c-2', 'Rejected tip', now() + interval '3 days', 'rejected', 'approved');

-- Helper: call as a role, return error code or 'ok'.
create or replace function pg_temp.try_submit(p_email text, p_title text, p_url text, p_start timestamptz, p_venue text default 'Boho Oasis')
returns text language plpgsql as $$
begin
  perform public.submit_partner_event('Ada Partner', p_email, 'Culture Nights', 'Promoters & DJs',
    p_title, p_start, p_start + interval '4 hours', p_venue, '264 Canal St', 'New York',
    p_url, null, 'Afrobeats and amapiano all night', 'nightlife', null);
  return 'ok';
exception when others then
  return sqlstate;
end $$;
grant execute on function pg_temp.try_submit(text, text, text, timestamptz, text) to anon;

-- 1. Anonymous partner can send a valid event, and it lands as a pending draft.
set role anon;
set request.jwt.claim.sub = '';
do $$ begin
  if pg_temp.try_submit('ada@example.com', 'Partner Showcase', 'https://tickets.example.com/e/1', now() + interval '5 days') <> 'ok' then
    raise exception 'valid submission was refused';
  end if;
end $$;
reset role;

do $$
declare r record;
begin
  select * into r from public.external_events where provider = 'partner';
  if r.moderation_status <> 'pending' or r.status <> 'draft' or r.source <> 'partner-form' or r.region <> 'nyc' or r.is_featured then
    raise exception 'partner event not saved as a pending draft: %', row_to_json(r);
  end if;
  if (select count(*) from public.partner_event_submissions where event_id = r.id and contact_email = 'ada@example.com') <> 1 then
    raise exception 'contact details not saved';
  end if;
end $$;

-- 2. The public sees approved events only (no drafts, no rejected).
set role anon;
do $$ begin
  if (select count(*) from public.external_events) <> 1 then
    raise exception 'anon sees % rows, expected only the approved one', (select count(*) from public.external_events);
  end if;
  if exists (select 1 from public.external_events where provider = 'partner') then
    raise exception 'anon can see a partner draft';
  end if;
end $$;

-- 3. Contact details are never public.
do $$ begin
  perform 1 from public.partner_event_submissions;
  raise exception 'anon can read partner contact details';
exception when insufficient_privilege then null;
end $$;

-- 4. Anon can't skip the function and write a live event directly.
do $$ begin
  insert into public.external_events (provider, provider_id, title, starts_at, moderation_status)
  values ('partner', 'sneaky', 'Direct live insert', now() + interval '1 day', 'approved');
  raise exception 'anon inserted directly into external_events';
exception when insufficient_privilege then null;
end $$;

-- 5. Bad input is refused with a clear code.
do $$ begin
  if pg_temp.try_submit('ada@example.com', 'Plain http link', 'http://tickets.example.com', now() + interval '5 days') <> '22023' then
    raise exception 'http link was not refused';
  end if;
  if pg_temp.try_submit('ada@example.com', 'Past night', 'https://tickets.example.com', now() - interval '2 days') <> '22023' then
    raise exception 'past start was not refused';
  end if;
  if pg_temp.try_submit('not-an-email', 'Bad email', 'https://tickets.example.com', now() + interval '5 days') <> '22023' then
    raise exception 'bad email was not refused';
  end if;
end $$;

-- 6. Lagos TSQ / Afrobeats Times Square stay blocked (do-not-contact).
do $$ begin
  if pg_temp.try_submit('x@example.com', 'New Year Party', 'https://tickets.example.com/2', now() + interval '5 days', 'Lagos TSQ') <> '42501' then
    raise exception 'Lagos TSQ venue was not blocked';
  end if;
  if pg_temp.try_submit('x@example.com', 'Afrobeats Times Square Brunch', 'https://tickets.example.com/3', now() + interval '5 days') <> '42501' then
    raise exception 'Afrobeats Times Square title was not blocked';
  end if;
end $$;

-- 7. Rate limit: 5 per email per day.
do $$
declare i int; code text;
begin
  for i in 2..5 loop
    if pg_temp.try_submit('ada@example.com', 'Night ' || i, 'https://tickets.example.com/' || i, now() + interval '6 days') <> 'ok' then
      raise exception 'submission % refused too early', i;
    end if;
  end loop;
  code := pg_temp.try_submit('ada@example.com', 'Night 6', 'https://tickets.example.com/6', now() + interval '6 days');
  if code <> '54000' then
    raise exception 'sixth submission in a day was not rate limited (got %)', code;
  end if;
end $$;
reset role;

-- 8. A member still sees their own pending app submission.
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
do $$ begin
  if not exists (select 1 from public.external_events where provider_id = 'c-1') then
    raise exception 'member cannot see their own pending submission';
  end if;
  if exists (select 1 from public.external_events where provider = 'partner') then
    raise exception 'member can see partner drafts';
  end if;
end $$;
reset role;

-- 9. An admin sees drafts and who sent them.
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
do $$ begin
  if (select count(*) from public.external_events where provider = 'partner') <> 5 then
    raise exception 'admin sees % partner drafts, expected 5', (select count(*) from public.external_events where provider = 'partner');
  end if;
  if (select count(*) from public.partner_event_submissions) <> 5 then
    raise exception 'admin cannot read partner contact details';
  end if;
end $$;
reset role;

-- 10. Approving (what the admin portal's Approve button writes) makes it public.
update public.external_events set moderation_status = 'approved', status = 'active'
where provider = 'partner' and title = 'Partner Showcase';
set role anon;
set request.jwt.claim.sub = '';
do $$ begin
  if not exists (select 1 from public.external_events where title = 'Partner Showcase') then
    raise exception 'approved partner event is not public';
  end if;
  if (select count(*) from public.external_events where provider = 'partner') <> 1 then
    raise exception 'unapproved partner drafts leaked after one approval';
  end if;
end $$;
reset role;

select 'partner-event-inbox db checks: ok' as result;
