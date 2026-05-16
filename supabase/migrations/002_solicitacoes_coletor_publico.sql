-- Campos extras para doações visíveis aos coletores e política de leitura para parceiros
-- Rode no SQL Editor se o projeto já tinha só a 001.

alter table public.solicitacoes_coleta
  add column if not exists materiais jsonb not null default '[]'::jsonb,
  add column if not exists descricao_quantidade text,
  add column if not exists visivel_coletores boolean not null default true,
  add column if not exists morador_nome_exibicao text,
  add column if not exists morador_endereco_resumido text;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  r public.user_role;
begin
  r := 'morador'::public.user_role;
  if (new.raw_user_meta_data->>'app_role') = 'parceiro' then
    r := 'parceiro'::public.user_role;
  elsif (new.raw_user_meta_data->>'app_role') = 'admin' then
    r := 'admin'::public.user_role;
  end if;

  insert into public.profiles (id, display_name, role)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      split_part(new.email, '@', 1)
    ),
    r
  );
  return new;
end;
$$;

-- Coletores (parceiros) veem pedidos públicos agendados ou em rota
create policy "solicitacoes_select_parceiro_publicas" on public.solicitacoes_coleta
  for select to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'parceiro'::public.user_role
    )
    and coalesce(visivel_coletores, true) = true
    and status in ('agendada'::public.solicitacao_status, 'em_rota'::public.solicitacao_status)
  );
