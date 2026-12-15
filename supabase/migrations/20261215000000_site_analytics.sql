-- NILORA website analytics
-- Anonymous event tracking with admin-only aggregate reads.
create table if not exists public.site_analytics_events (
  id bigint generated always as identity primary key,
  event_name text not null check (event_name in ('page_view','click')),
  page_path text not null check (char_length(page_path) between 1 and 200),
  element_label text check (element_label is null or char_length(element_label) <= 120),
  visitor_id text not null check (char_length(visitor_id) between 16 and 80),
  created_at timestamptz not null default now()
);
create index if not exists site_analytics_events_created_at_idx on public.site_analytics_events (created_at desc);
create index if not exists site_analytics_events_name_created_idx on public.site_analytics_events (event_name, created_at desc);
alter table public.site_analytics_events enable row level security;
revoke all on public.site_analytics_events from public, anon, authenticated;
grant insert on public.site_analytics_events to anon, authenticated;
grant select on public.site_analytics_events to authenticated;
grant usage, select on sequence public.site_analytics_events_id_seq to anon, authenticated;
drop policy if exists "Public can record limited analytics events" on public.site_analytics_events;
drop policy if exists "Admins can read analytics events" on public.site_analytics_events;
create policy "Admins can read analytics events" on public.site_analytics_events for select to authenticated using ((select private.is_platform_admin()));
create policy "Public can record limited analytics events"
on public.site_analytics_events for insert to anon, authenticated
with check (
  event_name in ('page_view','click')
  and char_length(page_path) between 1 and 200
  and char_length(visitor_id) between 16 and 80
  and (element_label is null or char_length(element_label) <= 120)
);
create or replace function public.get_site_analytics(p_days integer default 30)
returns jsonb
language plpgsql
security invoker
set search_path = ''
stable
as $$
declare
  result jsonb;
  v_days integer := greatest(1, least(coalesce(p_days, 30), 90));
begin
  if auth.uid() is null or not exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.platform_role in ('owner','admin')
  ) then
    raise exception 'Not authorized' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'days', v_days,
    'page_views', (select count(*) from public.site_analytics_events e where e.event_name='page_view' and e.created_at >= now() - make_interval(days => v_days)),
    'clicks', (select count(*) from public.site_analytics_events e where e.event_name='click' and e.created_at >= now() - make_interval(days => v_days)),
    'unique_visitors', (select count(distinct e.visitor_id) from public.site_analytics_events e where e.created_at >= now() - make_interval(days => v_days)),
    'users', (select count(*) from public.profiles),
    'farms', (select count(*) from public.farms),
    'daily', coalesce((
      select jsonb_agg(jsonb_build_object('date', d.day::date, 'views', coalesce(x.views,0), 'clicks', coalesce(x.clicks,0)) order by d.day)
      from generate_series(current_date - (v_days - 1), current_date, interval '1 day') d(day)
      left join (
        select e.created_at::date as day,
          count(*) filter (where e.event_name='page_view') as views,
          count(*) filter (where e.event_name='click') as clicks
        from public.site_analytics_events e
        where e.created_at >= now() - make_interval(days => v_days)
        group by e.created_at::date
      ) x on x.day = d.day::date
    ), '[]'::jsonb),
    'top_pages', coalesce((
      select jsonb_agg(jsonb_build_object('page', q.page_path, 'views', q.total) order by q.total desc)
      from (select page_path, count(*) as total from public.site_analytics_events where event_name='page_view' and created_at >= now() - make_interval(days => v_days) group by page_path order by total desc limit 8) q
    ), '[]'::jsonb),
    'top_clicks', coalesce((
      select jsonb_agg(jsonb_build_object('label', q.element_label, 'clicks', q.total) order by q.total desc)
      from (select coalesce(nullif(element_label,''),'Unlabeled') as element_label, count(*) as total from public.site_analytics_events where event_name='click' and created_at >= now() - make_interval(days => v_days) group by 1 order by total desc limit 10) q
    ), '[]'::jsonb)
  ) into result;
  return result;
end;
$$;
revoke all on function public.get_site_analytics(integer) from public, anon;
grant execute on function public.get_site_analytics(integer) to authenticated;
