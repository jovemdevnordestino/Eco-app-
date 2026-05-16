-- Permite que o app crie a própria linha em profiles se o trigger não rodou (ex.: conta antiga).
-- Usa TO authenticated + (select auth.uid()) como no guia do Supabase (evita falha de RLS no PostgREST).

drop policy if exists "profiles_insert_own" on public.profiles;

create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

grant insert on table public.profiles to authenticated;

-- Cria profiles para contas que já existem em auth mas ficaram sem linha em public.profiles
insert into public.profiles (id, display_name, role)
select
  u.id,
  coalesce(
    u.raw_user_meta_data->>'full_name',
    u.raw_user_meta_data->>'name',
    split_part(u.email, '@', 1)
  ),
  case
    when u.raw_user_meta_data->>'app_role' = 'parceiro' then 'parceiro'::public.user_role
    when u.raw_user_meta_data->>'app_role' = 'admin' then 'admin'::public.user_role
    else 'morador'::public.user_role
  end
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id);
