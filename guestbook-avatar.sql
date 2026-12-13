-- Run once in Supabase → SQL Editor (after guestbook.sql and guestbook-delete.sql).
-- Saves which character (0–15) the writer picked next to their message.
alter table public.guestbook add column if not exists avatar smallint check (avatar between 0 and 15);

-- visitors may read it too (reading is granted column by column, so the fingerprints stay hidden)
grant select (avatar) on public.guestbook to anon;
