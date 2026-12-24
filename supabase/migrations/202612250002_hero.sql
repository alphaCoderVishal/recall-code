begin;
create table public.hero_activity (
  day date not null,
  visit_id uuid not null,
  action text not null check (action in ('shown','round','import','demo','signup')),
  hits integer not null default 1,
  primary key(day, visit_id, action)
);
alter table public.hero_activity enable row level security;
revoke all on public.hero_activity from public,anon,authenticated;

create function public.record_hero(p_visit uuid,p_action text)
returns void language plpgsql security definer set search_path='' as $$
declare today date := (now() at time zone 'UTC')::date;
begin
  insert into public.hero_activity(day,visit_id,action) values(today,p_visit,p_action)
  on conflict (day,visit_id,action) do update set hits=least(1000,public.hero_activity.hits+1);
  delete from public.hero_activity where day < today-29;
end;
$$;
revoke all on function public.record_hero(uuid,text) from public,authenticated;
grant execute on function public.record_hero(uuid,text) to anon;

alter function public.traffic_report(integer) rename to traffic_before_hero;
revoke all on function public.traffic_before_hero(integer) from public,anon,authenticated;
create function public.traffic_report(p_days integer)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare
  base jsonb := public.traffic_before_hero(p_days);
  today date := (now() at time zone 'UTC')::date;
begin
  return base || (
    with events as (
      select * from public.hero_activity where day between today-p_days+1 and today
    ), totals as (
      select action, sum(hits) clicks, count(distinct visit_id) visits
      from events where action <> 'shown' group by action
    )
    select jsonb_build_object('heroVisits',(select count(distinct visit_id) from events),
      'heroActions',coalesce((select jsonb_agg(totals) from totals),'[]'::jsonb))
  );
end;
$$;
revoke all on function public.traffic_report(integer) from public,anon;
grant execute on function public.traffic_report(integer) to authenticated;
commit;
