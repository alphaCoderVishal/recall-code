begin;
-- Deleted accounts leave a reserved slot so the lifetime limit is 100.
create table public.founding_members (
  slot smallint primary key check (slot between 1 and 100),
  user_id uuid unique references auth.users(id) on delete set null
);
alter table public.founding_members enable row level security;
revoke all on public.founding_members from public, anon, authenticated;
grant select on public.founding_members to authenticated;
create policy "Read own membership" on public.founding_members
for select to authenticated using ((select auth.uid()) = user_id);

create function public.award_founding_member() returns trigger
language plpgsql security definer set search_path = '' as $$
declare next_slot integer;
begin
  if new.deleted_at is not null or new.is_anonymous or
     (new.email_confirmed_at is null and new.phone_confirmed_at is null)
     or exists(select from public.founding_members where slot=100) then
    return new;
  end if;
  perform pg_advisory_xact_lock(74218,100);
  select coalesce(max(slot),0)+1 into next_slot from public.founding_members;
  if next_slot <= 100 then
    insert into public.founding_members(slot,user_id) values(next_slot,new.id)
    on conflict (user_id) do nothing;
  end if;
  return new;
end;
$$;
revoke all on function public.award_founding_member() from public, anon, authenticated;
create trigger award_founding_member after insert or update of email_confirmed_at,phone_confirmed_at,is_anonymous
on auth.users for each row execute function public.award_founding_member();

insert into public.founding_members(slot,user_id)
select row_number() over (order by least(email_confirmed_at,phone_confirmed_at),created_at,id),id
from auth.users where deleted_at is null and not coalesce(is_anonymous,false)
and (email_confirmed_at is not null or phone_confirmed_at is not null)
order by 1 limit 100;

create function public.get_leaderboard_with_badges()
returns table(rank bigint, display_name text, correct_cards integer, is_me boolean, is_founder boolean)
language sql stable security definer set search_path = '' as $$
  with ranked as (
    select rank() over(order by p.correct_cards desc) as rank,
      row_number() over(order by p.correct_cards desc,p.display_name,p.user_id) as position,
      p.user_id,p.display_name,p.correct_cards
    from public.leaderboard_profiles p where p.participating and auth.uid() is not null
  )
  select r.rank,r.display_name,r.correct_cards,r.user_id=auth.uid(), f.slot is not null from ranked r
  left join public.founding_members f on f.user_id=r.user_id
  where r.position<=100 or r.user_id=auth.uid()
  order by r.correct_cards desc,r.display_name,r.user_id;
$$;
revoke all on function public.get_leaderboard_with_badges() from public, anon;
grant execute on function public.get_leaderboard_with_badges() to authenticated;

commit;
