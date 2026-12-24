begin;
create schema recallcode_support;
revoke all on schema recallcode_support from public, anon, authenticated;
create table recallcode_support.inbox (
  id uuid primary key default gen_random_uuid(),
  received_at timestamptz not null default now(),
  topic text not null check(topic in ('Help','Feedback','Privacy','Copyright')),
  reply_to text not null check(length(reply_to) between 5 and 254 and reply_to ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
  message text not null check(length(btrim(message)) between 10 and 2000)
);
create index on recallcode_support.inbox(received_at);
alter table recallcode_support.inbox enable row level security;
revoke all on recallcode_support.inbox from public, anon, authenticated;
create function public.contact_recallcode(subject text, email text, body text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare ticket uuid;
begin
  if octet_length(body) > 8000 or octet_length(email) > 254 or octet_length(subject) > 16 then raise exception 'Invalid request'; end if;
  perform pg_advisory_xact_lock(693412383521);
  if (select count(*) from recallcode_support.inbox where received_at > now() - interval '1 hour') >= 100 then raise exception 'Try later'; end if;
  insert into recallcode_support.inbox(topic,reply_to,message) values(subject,lower(btrim(email)),btrim(body)) returning id into ticket;
  return ticket;
end;
$$;
revoke all on function public.contact_recallcode(text,text,text) from public, authenticated, anon;
grant execute on function public.contact_recallcode(text,text,text) to anon;
commit;
