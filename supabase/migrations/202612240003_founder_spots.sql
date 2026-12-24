begin;
-- Count reserved slots too. No membership records are exposed.
create function public.remaining_founder_spots() returns integer
language sql stable security definer set search_path = '' as $$
  select 100 - count(*)::integer from public.founding_members;
$$;
revoke all on function public.remaining_founder_spots() from public;
grant execute on function public.remaining_founder_spots() to anon, authenticated;
commit;
