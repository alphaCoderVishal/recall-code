create or replace function public.record_view(p_browser uuid,p_visit uuid,p_page text,p_mobile boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare today date := (now() at time zone 'UTC')::date;
begin
  if p_page is null or p_page not in ('dashboard','catalog','interviews','design','behavior','tracks',
    'review','quiz','progress','library','studio','history','leaderboard','settings','profile',
    'submissions','round','contact','privacy','terms','founding-member','bug-open','bug-start','bug-finish','bug-timeout','bug-share') then
    raise exception 'Unknown page';
  end if;
  insert into public.traffic_views(day,browser_id,visit_id,page,mobile)
    values(today,p_browser,p_visit,p_page,p_mobile)
    on conflict(day,browser_id,visit_id,page,mobile)
    do update set views = least(1000,public.traffic_views.views+1);
  delete from public.traffic_views where day < today-29;
end;
$$;
