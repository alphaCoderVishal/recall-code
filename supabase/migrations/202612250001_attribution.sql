begin;
create table public.visit_sources (
 browser_id uuid not null, visit_id uuid not null,
 started timestamptz not null default now(),
 source text not null check(source in ('youtube','instagram','x','reddit','upwork','direct')),
 primary key(browser_id,visit_id)
);
create index visit_expiry on public.visit_sources(started);
create table public.signup_sources (
 account uuid primary key references auth.users(id) on delete cascade,
 day date not null, source text not null
);
alter table public.visit_sources enable row level security;
alter table public.signup_sources enable row level security;
revoke all on public.visit_sources,public.signup_sources from public,anon,authenticated;

create function public.record_landing(p_browser uuid,p_visit uuid,p_page text,p_mobile boolean,p_source text)
returns void language plpgsql security definer set search_path='' as $$
begin
 perform public.record_view(p_browser,p_visit,p_page,p_mobile);
 insert into public.visit_sources(browser_id,visit_id,source)
 values(p_browser,p_visit,p_source) on conflict do nothing;
 delete from public.visit_sources where started < date_trunc('day',now(),'UTC') - interval '29 days';
 delete from public.signup_sources where day < (now() at time zone 'UTC')::date - 29;
end;
$$;
revoke all on function public.record_landing(uuid,uuid,text,boolean,text) from public,authenticated;
grant execute on function public.record_landing(uuid,uuid,text,boolean,text) to anon;

create function public.attribute_signup(p_browser uuid,p_visit uuid)
returns void language sql security definer set search_path='' as $$
 insert into public.signup_sources(account,day,source)
 select u.id,(u.created_at at time zone 'UTC')::date,v.source
 from auth.users u cross join public.visit_sources v
 where u.id=auth.uid() and u.deleted_at is null and not u.is_anonymous
 and u.email_confirmed_at is not null and u.created_at >= now()-interval '1 day'
 and v.browser_id=p_browser and v.visit_id=p_visit and v.started<=u.created_at
 on conflict do nothing;
$$;
revoke all on function public.attribute_signup(uuid,uuid) from public,anon;
grant execute on function public.attribute_signup(uuid,uuid) to authenticated;

alter function public.traffic_report(integer) rename to traffic_summary;
revoke all on function public.traffic_summary(integer) from public,anon,authenticated;
create function public.traffic_report(p_days integer)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare
 base jsonb := public.traffic_summary(p_days);
 first_day date := (now() at time zone 'UTC')::date - p_days + 1;
begin
 return base || jsonb_build_object('sources',(
 with visits as (
 select coalesce(v.source,'unknown') as source,count(distinct t.browser_id) browsers,
 count(distinct (t.browser_id,t.visit_id)) visits
 from public.traffic_views t left join public.visit_sources v using(browser_id,visit_id)
 where t.day>=first_day group by 1
 ), signups as (
 select coalesce(s.source,'unknown') as source,count(*) signups
 from auth.users u left join public.signup_sources s on s.account=u.id
 where u.created_at >= (first_day::timestamp at time zone 'UTC')
 and u.deleted_at is null and not u.is_anonymous and u.email_confirmed_at is not null
 group by 1
 )
 select jsonb_agg(jsonb_build_object('source',source,'browsers',coalesce(browsers,0),
 'visits',coalesce(visits,0),'signups',coalesce(signups,0)) order by source)
 from unnest(array['youtube','instagram','x','reddit','upwork','direct','unknown']) as platforms(source)
 left join visits using(source) left join signups using(source)
 ));
end;
$$;
revoke all on function public.traffic_report(integer) from public,anon;
grant execute on function public.traffic_report(integer) to authenticated;
commit;
