-- Run once in Supabase → SQL Editor (after guestbook.sql and guestbook-delete.sql).
-- Saves the character the writer made next to their message: a short code of 10, 11, 16 or 17 letters/digits
-- (one per part: hairstyle, hair colour, skin, face point, top, its colour, bottoms, their colour, shoes, their colour, item;
-- six more when several face points are worn together). Safe to run again.
alter table public.guestbook add column if not exists avatar text;
alter table public.guestbook alter column avatar type text using avatar::text;   -- in case an earlier version made it a number
alter table public.guestbook drop constraint if exists guestbook_avatar_check;
alter table public.guestbook add constraint guestbook_avatar_check check (avatar ~ '^[0-9a-z]{10}([0-9a-z]|[0-9a-z]{6}|[0-9a-z]{7})?$');

-- visitors may read it too (reading is granted column by column, so the fingerprints stay hidden)
grant select (avatar) on public.guestbook to anon;
