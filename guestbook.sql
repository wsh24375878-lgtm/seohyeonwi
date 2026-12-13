-- Run once in Supabase → SQL Editor. Creates the guestbook table and lets anyone
-- read messages and add a new one (nickname 1–20 chars, message 1–300 chars), but not edit or delete.
create table if not exists public.guestbook (
  id bigint generated always as identity primary key,
  nickname text not null check (char_length(btrim(nickname)) between 1 and 20),
  message  text not null check (char_length(btrim(message)) between 1 and 300),
  created_at timestamptz not null default now()
);

alter table public.guestbook enable row level security;

drop policy if exists "guestbook read" on public.guestbook;
create policy "guestbook read" on public.guestbook for select to anon using (true);

drop policy if exists "guestbook write" on public.guestbook;
create policy "guestbook write" on public.guestbook for insert to anon with check (true);

-- newer Supabase projects don't give the public (anon) role table access by default
grant select, insert on public.guestbook to anon;
