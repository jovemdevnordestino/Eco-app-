-- Se a 003 rodou com a policy antiga, execute só este arquivo no SQL Editor.
-- Corrige: "new row violates row-level security policy for table profiles"

drop policy if exists "profiles_insert_own" on public.profiles;

create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

grant insert on table public.profiles to authenticated;
