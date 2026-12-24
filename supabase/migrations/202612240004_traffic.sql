begin;
create table public.traffic_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table public.traffic_views (
  day date not null,
  browser_id uuid not null,
  visit_id uuid not null,
  page text not null,
  mobile boolean not null,
  views integer not null default 1,
  primary key(day,browser_id,visit_id,page,mobile)
);
alter table public.traffic_admins enable row level security;
alter table public.traffic_views enable row level security;
revoke all on public.traffic_admins, public.traffic_views from public, anon, authenticated;

create function public.record_view(p_browser uuid,p_visit uuid,p_page text,p_mobile boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare today date := (now() at time zone 'UTC')::date;
begin
  if p_page is null or p_page not in ('dashboard','catalog','interviews','design','behavior','tracks',
    'review','quiz','progress','library','studio','history','leaderboard','settings','profile',
    'submissions','round','contact','privacy','terms','founding-member') then
    raise exception 'Unknown page';
  end if;
  insert into public.traffic_views(day,browser_id,visit_id,page,mobile)
    values(today,p_browser,p_visit,p_page,p_mobile)
    on conflict(day,browser_id,visit_id,page,mobile)
    do update set views = least(1000,public.traffic_views.views+1);
  delete from public.traffic_views where day < today-29;
end;
$$;
revoke all on function public.record_view(uuid,uuid,text,boolean) from public;
grant execute on function public.record_view(uuid,uuid,text,boolean) to anon;

create function public.traffic_report(p_days integer)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare today date := (now() at time zone 'UTC')::date;
begin
  if not exists(select from public.traffic_admins where user_id=auth.uid()) then
    raise exception 'Admin access required' using errcode='42501';
  end if;
  if p_days is null or p_days not in (1,7,30) then raise exception 'Invalid period'; end if;
  return (
    with activity as materialized (
      select * from public.traffic_views where day between today-p_days+1 and today
    ), daily as (
      select today-i as day, count(distinct a.browser_id) as visitors,
        coalesce(sum(a.views),0) as views
      from generate_series(0,p_days-1) as i
      left join activity a on a.day=today-i group by i
    ), pages as (
      select page,sum(views) as views,count(distinct browser_id) as visitors
      from activity group by page
    )
    select jsonb_build_object(
      'visitors',count(distinct browser_id),'visits',count(distinct (browser_id,visit_id)),
      'views',coalesce(sum(views),0),'mobileViews',coalesce(sum(views) filter(where mobile),0),
      'returning',(select count(*) from (select browser_id from activity group by browser_id having count(distinct visit_id)>1) r),
      'daily',(select jsonb_agg(daily order by day) from daily),
      'pages',coalesce((select jsonb_agg(pages order by views desc,page) from pages),'[]'::jsonb)
    ) from activity
  );
end;
$$;
revoke all on function public.traffic_report(integer) from public, anon;
grant execute on function public.traffic_report(integer) to authenticated;
commit;
