-- EcoColet — schema inicial no Supabase (Project → SQL Editor → Run)
-- Auth: perfis criados automaticamente ao registrar usuário.

create extension if not exists "pgcrypto";

create type public.user_role as enum ('morador', 'parceiro', 'admin');
create type public.solicitacao_status as enum ('rascunho', 'agendada', 'em_rota', 'concluida', 'cancelada');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.user_role not null default 'morador',
  display_name text,
  phone text,
  avatar_url text,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.moradores (
  profile_id uuid primary key references public.profiles (id) on delete cascade,
  cpf text,
  endereco_logradouro text,
  endereco_numero text,
  endereco_complemento text,
  endereco_bairro text,
  endereco_cidade text,
  endereco_uf text,
  endereco_cep text,
  observacoes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.parceiros (
  profile_id uuid primary key references public.profiles (id) on delete cascade,
  razao_social text,
  nome_fantasia text,
  cnpj text,
  email_contato text,
  telefone_contato text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.pontos_coleta (
  id uuid primary key default gen_random_uuid(),
  parceiro_id uuid references public.parceiros (profile_id) on delete set null,
  nome text not null,
  descricao text,
  endereco text,
  latitude double precision,
  longitude double precision,
  ativo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.solicitacoes_coleta (
  id uuid primary key default gen_random_uuid(),
  morador_id uuid not null references public.moradores (profile_id) on delete cascade,
  tipo_material_id text,
  data_desejada text,
  horario_desejado text,
  status public.solicitacao_status not null default 'agendada',
  notas text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.coletas_realizadas (
  id uuid primary key default gen_random_uuid(),
  solicitacao_id uuid references public.solicitacoes_coleta (id) on delete set null,
  morador_id uuid not null references public.moradores (profile_id) on delete cascade,
  parceiro_id uuid references public.parceiros (profile_id) on delete set null,
  realizado_em timestamptz not null default now(),
  peso_kg numeric(10, 2),
  observacoes text,
  created_at timestamptz not null default now()
);

create table public.conteudos_educativos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  corpo text,
  imagem_url text,
  ordem int default 0,
  publicado boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.notificacoes (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  titulo text not null,
  corpo text,
  lida boolean not null default false,
  data jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index idx_solicitacoes_morador on public.solicitacoes_coleta (morador_id);
create index idx_solicitacoes_status on public.solicitacoes_coleta (status);
create index idx_coletas_morador on public.coletas_realizadas (morador_id);
create index idx_notificacoes_profile on public.notificacoes (profile_id, lida);
create index idx_pontos_parceiro on public.pontos_coleta (parceiro_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

create trigger trg_moradores_updated
  before update on public.moradores
  for each row execute procedure public.set_updated_at();

create trigger trg_parceiros_updated
  before update on public.parceiros
  for each row execute procedure public.set_updated_at();

create trigger trg_pontos_updated
  before update on public.pontos_coleta
  for each row execute procedure public.set_updated_at();

create trigger trg_solicitacoes_updated
  before update on public.solicitacoes_coleta
  for each row execute procedure public.set_updated_at();

create trigger trg_conteudos_updated
  before update on public.conteudos_educativos
  for each row execute procedure public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      split_part(new.email, '@', 1)
    )
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.moradores enable row level security;
alter table public.parceiros enable row level security;
alter table public.pontos_coleta enable row level security;
alter table public.solicitacoes_coleta enable row level security;
alter table public.coletas_realizadas enable row level security;
alter table public.conteudos_educativos enable row level security;
alter table public.notificacoes enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

create policy "moradores_select_own" on public.moradores
  for select using (auth.uid() = profile_id);
create policy "moradores_insert_own" on public.moradores
  for insert with check (auth.uid() = profile_id);
create policy "moradores_update_own" on public.moradores
  for update using (auth.uid() = profile_id);

create policy "parceiros_select_own" on public.parceiros
  for select using (auth.uid() = profile_id);
create policy "parceiros_insert_own" on public.parceiros
  for insert with check (auth.uid() = profile_id);
create policy "parceiros_update_own" on public.parceiros
  for update using (auth.uid() = profile_id);

create policy "solicitacoes_select_own" on public.solicitacoes_coleta
  for select using (auth.uid() = morador_id);
create policy "solicitacoes_insert_own" on public.solicitacoes_coleta
  for insert with check (auth.uid() = morador_id);
create policy "solicitacoes_update_own" on public.solicitacoes_coleta
  for update using (auth.uid() = morador_id);

create policy "coletas_select_own" on public.coletas_realizadas
  for select using (auth.uid() = morador_id or auth.uid() = parceiro_id);

create policy "notificacoes_select_own" on public.notificacoes
  for select using (auth.uid() = profile_id);
create policy "notificacoes_update_own" on public.notificacoes
  for update using (auth.uid() = profile_id);

create policy "conteudos_select_authenticated" on public.conteudos_educativos
  for select to authenticated using (publicado = true);

create policy "pontos_select_authenticated" on public.pontos_coleta
  for select to authenticated using (ativo = true);
