-- NILORA shared Google authentication for the admin workspace.
-- Users may request admin access; only the platform owner can approve it.
create table if not exists public.admin_access_requests (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

alter table public.admin_access_requests enable row level security;
revoke all on public.admin_access_requests from public, anon, authenticated;
grant select, insert on public.admin_access_requests to authenticated;

drop policy if exists "Users create their own admin access request" on public.admin_access_requests;
drop policy if exists "Users and owner read admin access requests" on public.admin_access_requests;

create policy "Users and owner read admin access requests"
on public.admin_access_requests for select to authenticated
using (
  user_id = (select auth.uid())
  or exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.platform_role = 'owner'
  )
);

create policy "Users create their own admin access request"
on public.admin_access_requests for insert to authenticated
with check (
  user_id = (select auth.uid())
  and lower(email) = lower(coalesce((select auth.jwt())->>'email',''))
  and status = 'pending'
);

create or replace function public.guard_profile_role_change()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.platform_role is distinct from old.platform_role then
    if auth.uid() is null or not exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.platform_role = 'owner'
    ) then
      raise exception 'Only the platform owner can change platform roles'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_guard_platform_role on public.profiles;
create trigger profiles_guard_platform_role
before update of platform_role on public.profiles
for each row execute function public.guard_profile_role_change();

create or replace function public.owner_review_admin_request(
  p_user_id uuid,
  p_decision text
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
begin
  if auth.uid() is null or not exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.platform_role = 'owner'
  ) then
    raise exception 'Only the platform owner can review admin requests'
      using errcode = '42501';
  end if;

  if p_decision not in ('approve','reject') then
    raise exception 'Invalid decision' using errcode = '22023';
  end if;

  if p_decision = 'approve' then
    update public.profiles
      set platform_role = 'admin'
      where id = p_user_id;
    if not found then
      raise exception 'User profile not found' using errcode = 'P0002';
    end if;
    v_status := 'approved';
  else
    v_status := 'rejected';
  end if;

  update public.admin_access_requests
    set status = v_status, reviewed_at = now()
    where user_id = p_user_id and status = 'pending';

  if not found then
    raise exception 'No pending request found' using errcode = 'P0002';
  end if;

  return v_status;
end;
$$;

revoke all on function public.owner_review_admin_request(uuid,text) from public, anon;
grant execute on function public.owner_review_admin_request(uuid,text) to authenticated;
