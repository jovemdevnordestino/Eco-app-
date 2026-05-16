-- Ponto de coleta cadastrado (mapa + lista no app)
-- Rode no SQL Editor do Supabase se ainda não existir este registro.

delete insert into public.pontos_coleta (nome, descricao, endereco, latitude, longitude, ativo)
values (
  'Ponto de coleta EcoCollect(Magazine Luiza)',
  'Local de entrega e descarte de eletrônicos cadastrado pela equipe.',
  'Local principal de coleta (ver mapa no aplicativo)',
  -8.419621139802617,
  -37.053862388983234,
  true
);
