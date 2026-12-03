-- Meu Treino: banco da dupla (WL e Caio)
-- Cole tudo isto no Supabase > SQL Editor > New query e clique em Run. Pode rodar de novo sem problema.
--
-- Como protege: o app manda o "código da dupla" num cabeçalho (x-sala) em toda chamada.
-- As regras abaixo só deixam ler e gravar as linhas da sala cujo código bate. Sem o código,
-- a chave pública (que fica no site) não enxerga nada.

create table if not exists public.treino (
  sala       text        not null check (char_length(sala) between 12 and 80),
  pessoa     text        not null check (pessoa ~ '^[a-z0-9_-]{1,24}$'),
  dados      jsonb       not null default '{}'::jsonb check (pg_column_size(dados) < 500000),
  atualizado timestamptz not null default now(),
  primary key (sala, pessoa)
);

alter table public.treino enable row level security;

-- o código da dupla que veio no cabeçalho da chamada
create or replace function public.sala_da_chamada() returns text
language sql stable
set search_path = ''
as $$
  select coalesce(nullif(current_setting('request.headers', true), '')::json ->> 'x-sala', '')
$$;

drop policy if exists "dupla le a propria sala"      on public.treino;
drop policy if exists "dupla cria na propria sala"   on public.treino;
drop policy if exists "dupla muda na propria sala"   on public.treino;

create policy "dupla le a propria sala" on public.treino
  for select to anon, authenticated
  using (sala = public.sala_da_chamada());

create policy "dupla cria na propria sala" on public.treino
  for insert to anon, authenticated
  with check (sala = public.sala_da_chamada());

create policy "dupla muda na propria sala" on public.treino
  for update to anon, authenticated
  using (sala = public.sala_da_chamada())
  with check (sala = public.sala_da_chamada());

-- ninguém apaga pelo site; apagar só pelo painel do Supabase
revoke all on public.treino from anon, authenticated;
grant select, insert, update on public.treino to anon, authenticated;
grant execute on function public.sala_da_chamada() to anon, authenticated;
