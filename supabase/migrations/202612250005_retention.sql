begin;
create table public.daily_best(
 account uuid references auth.users on delete cascade,
 day integer, score smallint not null check(score between 0 and 5),
 primary key(account,day));
alter table public.daily_best enable row level security;
revoke all on public.daily_best from public,anon,authenticated;
create function public.sync_daily(p_scores jsonb,p_account uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); d integer:=floor(extract(epoch from now())/86400);
begin
 if uid is null or uid is distinct from p_account then raise exception 'Login required'; end if;
 insert into public.daily_best(account,day,score)
 select uid,key::integer,value::smallint from jsonb_each_text(p_scores)
 where key ~ '^[1-9][0-9]{4}$' and value ~ '^[0-5]$' and key::integer between d-365 and d
 order by key
 on conflict(account,day) do update set score=greatest(public.daily_best.score,excluded.score);
 delete from public.daily_best where account=uid and day<d-365;
 return (select coalesce(jsonb_object_agg(day,score),'{}') from public.daily_best where account=uid);
end;$$;
revoke all on function public.sync_daily(jsonb,uuid) from public,anon;
grant execute on function public.sync_daily(jsonb,uuid) to authenticated;
create table public.practice_counts(
 browser_id uuid, day date, kind text, n integer default 1,primary key(browser_id,day,kind));
alter table public.practice_counts enable row level security;
revoke all on public.practice_counts from public,anon,authenticated;
create function public.practice_event(p_browser uuid,p_step text)
returns void language plpgsql security definer set search_path='' as $$
declare d date:=(now() at time zone 'UTC')::date;
begin
 if p_step is null or p_step not in ('completed','independent','practice','review','daily') then raise exception 'Invalid activity';end if;
 insert into public.practice_counts(browser_id,day,kind) values(p_browser,d,p_step)
 on conflict(browser_id,day,kind) do update set n=least(1000,public.practice_counts.n+1);
 if p_step in ('completed','independent') then perform public.record_recall(p_browser,p_step);end if;
 delete from public.practice_counts where day<d-29;
end;$$;
revoke all on function public.practice_event(uuid,text) from public,authenticated;
grant execute on function public.practice_event(uuid,text) to anon;
alter function public.traffic_report(integer) rename to pre_retention_report;
revoke all on function public.pre_retention_report(integer) from public,anon,authenticated;
create function public.traffic_report(p_days integer)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare base jsonb:=public.pre_retention_report(p_days);d date:=(now() at time zone 'UTC')::date;
begin
 return base || jsonb_build_object('practice',(
 with r as (select browser_id,min(day) first_day from public.practice_counts
 where kind in ('completed','independent') group by browser_id),
 cohort as (select * from r where first_day between d-p_days+1 and d)
 select jsonb_build_object('attempts',coalesce(sum(n),0),'passes',coalesce(sum(n) filter(where kind='independent'),0),
 'eligible',(select count(*) from cohort where first_day<d-7),
 'returned',(select count(*) from cohort c where first_day<d-7 and exists(select from public.practice_counts v where v.browser_id=c.browser_id and v.day between first_day+1 and first_day+7)))
 from public.practice_counts where day between d-p_days+1 and d and kind in ('completed','independent')));
end;$$;
revoke all on function public.traffic_report(integer) from public,anon;
grant execute on function public.traffic_report(integer) to authenticated;
commit;