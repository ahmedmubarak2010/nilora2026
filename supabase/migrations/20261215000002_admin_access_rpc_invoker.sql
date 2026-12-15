-- Keep the owner approval RPC as SECURITY INVOKER.
-- RLS permits only the owner to update requests and existing owner policies
-- permit the owner to update profile roles; the role guard trigger remains active.
grant update on public.admin_access_requests to authenticated;

drop policy if exists "Owner reviews admin access requests" on public.admin_access_requests;
create policy "Owner reviews admin access requests"
on public.admin_access_requests for update to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.platform_role = 'owner'
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.platform_role = 'owner'
  )
);

create or replace function public.owner_review_admin_request(
  p_user_id uuid,
  p_decision text
)
returns text
language plpgsql
security invoker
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
