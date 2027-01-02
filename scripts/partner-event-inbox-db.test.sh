#!/usr/bin/env bash
# Applies supabase/migrations/20270102_partner_event_inbox.sql to a throwaway
# local Postgres database (never production) and checks it.
# Needs a local Postgres you can reach with psql. Set PGHOST/PGPORT/PGUSER as needed.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
db="partner_event_inbox_test_$$"
psql -v ON_ERROR_STOP=1 -q -d postgres -c "create database $db" >/dev/null
trap 'psql -q -d postgres -c "drop database if exists $db" >/dev/null; psql -q -d postgres -c "drop role if exists anon; drop role if exists authenticated; drop role if exists service_role" >/dev/null 2>&1 || true' EXIT
psql -v ON_ERROR_STOP=1 -q -d "$db" -f "$root/scripts/partner-event-inbox.stub.sql" >/dev/null
psql -v ON_ERROR_STOP=1 -q -d "$db" -f "$root/supabase/migrations/20270102_partner_event_inbox.sql" >/dev/null
psql -v ON_ERROR_STOP=1 -q -d "$db" -f "$root/scripts/partner-event-inbox.test.sql" -t
