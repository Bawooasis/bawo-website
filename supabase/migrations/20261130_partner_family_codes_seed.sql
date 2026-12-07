-- Family partner rows for the six vanity links.
-- FILE ONLY — review before applying to production. Does not run by itself.
-- Ids and codes match src/directory/partnerCodes.ts FAMILY_PARTNERS.
-- House kit codes (PRM- / VEN- / STU-) are not modified.
-- Requires public.partner_profiles from 20261116_partner_growth.sql.

insert into public.partner_profiles (
  id,
  code,
  partner_type,
  organization_name,
  contact_name,
  contact_email,
  status,
  sample_link,
  notes,
  reviewed_at
) values (
  'd7a65930-35a5-4a19-a7ad-498d74164970'::uuid,
  'NIN-FAMILY',
  'promoter',
  'NIN',
  'Alexander',
  'hello@joinbawo.com',
  'approved',
  'https://www.joinbawo.com/nin',
  'Vanity link /nin',
  now()
) on conflict (code) do update set
  partner_type = excluded.partner_type,
  organization_name = excluded.organization_name,
  contact_name = excluded.contact_name,
  contact_email = excluded.contact_email,
  status = excluded.status,
  sample_link = excluded.sample_link,
  notes = excluded.notes,
  updated_at = now();

insert into public.partner_profiles (
  id,
  code,
  partner_type,
  organization_name,
  contact_name,
  contact_email,
  status,
  sample_link,
  notes,
  reviewed_at
) values (
  '53e3e80a-15a6-4aca-af01-257f3a4c87f8'::uuid,
  'ASU-FAMILY',
  'student_society',
  'NYU ASU',
  'Alexander',
  'hello@joinbawo.com',
  'approved',
  'https://www.joinbawo.com/nyu-asu',
  'Vanity link /nyu-asu',
  now()
) on conflict (code) do update set
  partner_type = excluded.partner_type,
  organization_name = excluded.organization_name,
  contact_name = excluded.contact_name,
  contact_email = excluded.contact_email,
  status = excluded.status,
  sample_link = excluded.sample_link,
  notes = excluded.notes,
  updated_at = now();

insert into public.partner_profiles (
  id,
  code,
  partner_type,
  organization_name,
  contact_name,
  contact_email,
  status,
  sample_link,
  notes,
  reviewed_at
) values (
  '39447690-fd88-4be9-a952-b369daf04c81'::uuid,
  'AGSA-FAMILY',
  'student_society',
  'NYU AGSA',
  'Alexander',
  'hello@joinbawo.com',
  'approved',
  'https://www.joinbawo.com/agsa',
  'Vanity link /agsa',
  now()
) on conflict (code) do update set
  partner_type = excluded.partner_type,
  organization_name = excluded.organization_name,
  contact_name = excluded.contact_name,
  contact_email = excluded.contact_email,
  status = excluded.status,
  sample_link = excluded.sample_link,
  notes = excluded.notes,
  updated_at = now();

insert into public.partner_profiles (
  id,
  code,
  partner_type,
  organization_name,
  contact_name,
  contact_email,
  status,
  sample_link,
  notes,
  reviewed_at
) values (
  '281796cd-7caa-4374-af60-55a3a35d1cbe'::uuid,
  'AFROBEAT-FAMILY',
  'promoter',
  'Afrobeat Nights NYC',
  'Alexander',
  'hello@joinbawo.com',
  'approved',
  'https://www.joinbawo.com/afrobeat-nights',
  'Vanity link /afrobeat-nights',
  now()
) on conflict (code) do update set
  partner_type = excluded.partner_type,
  organization_name = excluded.organization_name,
  contact_name = excluded.contact_name,
  contact_email = excluded.contact_email,
  status = excluded.status,
  sample_link = excluded.sample_link,
  notes = excluded.notes,
  updated_at = now();

insert into public.partner_profiles (
  id,
  code,
  partner_type,
  organization_name,
  contact_name,
  contact_email,
  status,
  sample_link,
  notes,
  reviewed_at
) values (
  '6a7005ec-ff49-440f-a945-e56ce94794a0'::uuid,
  'SUYA-FAMILY',
  'venue',
  'Brooklyn Suya',
  'Alexander',
  'hello@joinbawo.com',
  'approved',
  'https://www.joinbawo.com/brooklyn-suya',
  'Vanity link /brooklyn-suya',
  now()
) on conflict (code) do update set
  partner_type = excluded.partner_type,
  organization_name = excluded.organization_name,
  contact_name = excluded.contact_name,
  contact_email = excluded.contact_email,
  status = excluded.status,
  sample_link = excluded.sample_link,
  notes = excluded.notes,
  updated_at = now();

insert into public.partner_profiles (
  id,
  code,
  partner_type,
  organization_name,
  contact_name,
  contact_email,
  status,
  sample_link,
  notes,
  reviewed_at
) values (
  'ae493227-c650-44e7-a9ba-dae54584ea83'::uuid,
  'CULTURE-FAMILY',
  'promoter',
  'Dept of Culture',
  'Alexander',
  'hello@joinbawo.com',
  'approved',
  'https://www.joinbawo.com/dept-of-culture',
  'Vanity link /dept-of-culture',
  now()
) on conflict (code) do update set
  partner_type = excluded.partner_type,
  organization_name = excluded.organization_name,
  contact_name = excluded.contact_name,
  contact_email = excluded.contact_email,
  status = excluded.status,
  sample_link = excluded.sample_link,
  notes = excluded.notes,
  updated_at = now();
