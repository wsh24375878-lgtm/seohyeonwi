-- Run once in Supabase → SQL Editor (after guestbook.sql).
-- Lets the person who wrote a message delete it — and nobody else.
-- When a message is posted, the writer's browser keeps a secret key; only its fingerprint (sha256) is stored here.
-- Deleting asks for the key: the fingerprint has to match.
alter table public.guestbook add column if not exists delete_hash text;

-- visitors can read the messages but never the fingerprints
revoke select on public.guestbook from anon;
grant select (id, nickname, message, created_at) on public.guestbook to anon;

create or replace function public.guestbook_delete(p_id bigint, p_key text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare n int;
begin
  delete from public.guestbook
   where id = p_id
     and delete_hash is not null
     and delete_hash = encode(sha256(convert_to(p_key, 'UTF8')), 'hex');
  get diagnostics n = row_count;
  return n > 0;
end $$;

revoke all on function public.guestbook_delete(bigint, text) from public;
grant execute on function public.guestbook_delete(bigint, text) to anon;
