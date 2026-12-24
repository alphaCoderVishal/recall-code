begin;
create table public.recall_funnel (
 browser_id uuid primary key, home date not null, imported date, completed date, solved date
);
alter table public.recall_funnel enable row level security;
revoke all on public.recall_funnel from public, anon, authenticated;
create function public.record_recall(p_browser uuid,p_step text)
returns void language plpgsql security definer set search_path='' as $$
declare d date := (now() at time zone 'UTC')::date;
begin
 if p_step='home' then
  delete from public.recall_funnel where home<d-29;
  insert into public.recall_funnel(browser_id,home) values(p_browser,d) on conflict do nothing;
 elsif p_step='import' then
  update public.recall_funnel set imported=d where browser_id=p_browser and imported is null;
 elsif p_step in ('completed','independent') then
  update public.recall_funnel set completed=coalesce(completed,d),
   solved=case when p_step='independent' then coalesce(solved,d) else solved end
   where browser_id=p_browser and imported is not null;
 else raise exception 'Invalid step';
 end if;
end;
$$;
revoke all on function public.record_recall(uuid,text) from public, authenticated;
grant execute on function public.record_recall(uuid,text) to anon;
alter function public.traffic_report(integer) rename to acquisition_report;
revoke all on function public.acquisition_report(integer) from public, anon, authenticated;
create function public.traffic_report(p_days integer)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare base jsonb := public.acquisition_report(p_days);
 d date := (now() at time zone 'UTC')::date;
begin
 return base || jsonb_build_object('recall',(
 select jsonb_build_object('home',count(*),'imports',count(imported),'completed',count(completed),
 'solved',count(solved),'eligible',count(*) filter(where completed<d-7),
 'returned',count(*) filter(where completed<d-7 and exists(
 select from public.traffic_views v where v.browser_id=f.browser_id
 and v.day between f.completed+1 and f.completed+7
 and v.page not in ('privacy','terms','contact','founding-member'))))
 from public.recall_funnel f where home between d-p_days+1 and d));
end;
$$;
revoke all on function public.traffic_report(integer) from public,anon;
grant execute on function public.traffic_report(integer) to authenticated;
commit;
