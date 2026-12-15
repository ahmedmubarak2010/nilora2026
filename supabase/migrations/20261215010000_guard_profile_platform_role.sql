-- Prevent self-promotion to privileged platform roles.
create or replace function private.guard_profile_platform_role()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if new.platform_role is distinct from old.platform_role and not (select private.is_platform_owner()) then
    raise exception 'Only the platform owner can change platform roles' using errcode = '42501';
  end if;
  return new;
end;
$$;
drop trigger if exists profiles_guard_platform_role on public.profiles;
create trigger profiles_guard_platform_role before update of platform_role on public.profiles for each row execute function private.guard_profile_platform_role();
