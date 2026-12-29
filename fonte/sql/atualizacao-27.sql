-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 27 DO BANCO: BUSCAR LEADS (dentro do módulo de Ligações)
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 1 a 26.
--  * A vendedora busca lojas de uma cidade da região dela, marca as que interessam e elas entram em Possíveis clientes como "Novo".
--  * Fonte: base aberta da Overture Maps (licença aberta), guardada por cidade na área privada "leads". Quem busca é a função buscar-leads.
--  * Só acrescenta: campos novos (vazios nas lojas que já existem) e tabelas novas. Não apaga nem altera nenhuma loja ou ligação.
--  * Região, limites por dia e loja repetida são conferidos aqui no banco, não só na tela.
-- =====================================================================

-- 1. CAMPOS NOVOS EM POSSÍVEIS CLIENTES (todos opcionais)
alter table prospects add column if not exists origem        text check (origem in ('busca_leads'));
alter table prospects add column if not exists nichos        text[];
alter table prospects add column if not exists endereco      text check (length(endereco) <= 300);
alter table prospects add column if not exists lugar_id      text;                                    -- identificador da loja na base aberta
alter table prospects add column if not exists importado_em  timestamptz;
alter table prospects add column if not exists importado_por uuid references perfis (id) on delete set null;
alter table prospects add column if not exists ddd_cidade    text check (ddd_cidade ~ '^[1-9][0-9]$');   -- loja importada: a região vem do DDD da cidade, não do telefone
create unique index if not exists prospects_lugar on prospects (lugar_id) where lugar_id is not null;

-- 2. TABELAS NOVAS
create table if not exists cidades_ddd (                 -- municípios do Brasil com o DDD
  uf    text not null check (uf ~ '^[A-Z]{2}$'),
  chave text not null,                                   -- nome sem acento e sem espaço
  nome  text not null,
  ddd   text not null check (ddd ~ '^[1-9][0-9]$'),
  primary key (uf, chave)
);
create table if not exists leads_config (
  id              int primary key default 1 check (id = 1),
  buscas_dia      int not null default 10 check (buscas_dia between 0 and 500),
  importacoes_dia int not null default 50 check (importacoes_dia between 0 and 1000),
  confianca_min   numeric not null default 0.60 check (confianca_min between 0.60 and 0.99),
  atualizado_em   timestamptz not null default now()
);
insert into leads_config (id) values (1) on conflict (id) do nothing;
create table if not exists leads_buscas (
  id          uuid primary key default gen_random_uuid(),
  usuario_id  uuid not null references perfis (id),
  em          timestamptz not null default now(),
  dia         date not null default (now() at time zone 'America/Sao_Paulo')::date,
  cidade      text not null,
  uf          text not null,
  nichos      text[] not null,
  encontradas int not null default 0,
  importadas  int not null default 0,
  unique (usuario_id, dia, uf, cidade, nichos)           -- a mesma busca no mesmo dia não gasta outra
);
create index if not exists leads_buscas_em on leads_buscas (em desc);

alter table cidades_ddd  enable row level security;
alter table leads_config enable row level security;
alter table leads_buscas enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where tablename = 'cidades_ddd' and policyname = 'cidades_ddd_ver') then create policy cidades_ddd_ver on cidades_ddd for select to authenticated using ((select sou_vendas())); end if;
  if not exists (select 1 from pg_policies where tablename = 'leads_config' and policyname = 'leads_config_ver') then create policy leads_config_ver on leads_config for select to authenticated using ((select sou_vendas())); end if;
  if not exists (select 1 from pg_policies where tablename = 'leads_config' and policyname = 'leads_config_admin') then create policy leads_config_admin on leads_config for update to authenticated using ((select sou_admin())) with check ((select sou_admin())); end if;
  if not exists (select 1 from pg_policies where tablename = 'leads_buscas' and policyname = 'leads_buscas_ver') then create policy leads_buscas_ver on leads_buscas for select to authenticated using ((select sou_admin()) or ((select sou_vendas()) and usuario_id = (select auth.uid()))); end if;
end $$;
revoke all on cidades_ddd, leads_config, leads_buscas from anon, authenticated;
grant select on cidades_ddd, leads_config, leads_buscas to authenticated;
grant update (buscas_dia, importacoes_dia, confianca_min, atualizado_em) on leads_config to authenticated;
grant all on cidades_ddd, leads_config, leads_buscas to service_role;

insert into storage.buckets (id, name, public) values ('leads', 'leads', false) on conflict (id) do nothing;      -- sem regra de acesso: só a função buscar-leads lê

-- 3. APOIO
create or replace function leads_chave(t text) returns text language sql immutable set search_path = public, pg_temp as $$
  select regexp_replace(translate(lower(coalesce(t, '')), 'áàâãäéèêëíìîïóòôõöúùûüçñÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑ', 'aaaaaeeeeiiiiooooouuuucnaaaaaeeeeiiiiooooouuuucn'), '[^a-z0-9]', '', 'g')
$$;
-- telefone só com números e DDD; celular antigo (sem o 9) fica igual ao novo
create or replace function leads_tel(t text) returns text language sql immutable set search_path = public, pg_temp as $$
  select case when d ~ '^[1-9][0-9][6-9][0-9]{7}$' then left(d, 2) || '9' || substr(d, 3) else d end
    from (select case when n ~ '^55[0-9]{10,11}$' then substr(n, 3) else n end as d from (select regexp_replace(regexp_replace(coalesce(t, ''), '\D', '', 'g'), '^0+', '') as n) a) b
$$;
create or replace function leads_nome(p uuid) returns text language sql stable security definer set search_path = public, pg_temp as $$
  select initcap(split_part(trim(nome), ' ', 1)) from perfis where id = p
$$;

-- os dados da importação só mudam pela importação (ou pela administração); mudou a cidade na ficha, a região acompanha
create or replace function prospects_dados_lead() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if coalesce(current_setting('jcn.importando', true), '') <> '1' then
    if tg_op = 'INSERT' then
      new.origem := null; new.lugar_id := null; new.importado_em := null; new.importado_por := null; new.ddd_cidade := null;
    else
      new.origem := old.origem; new.lugar_id := old.lugar_id; new.importado_em := old.importado_em; new.ddd_cidade := old.ddd_cidade;
      if new.importado_por is not null or exists (select 1 from perfis where id = old.importado_por) then new.importado_por := old.importado_por; end if;      -- só esvazia se o usuário foi removido
      if old.ddd_cidade is not null and (leads_chave(new.cidade), upper(new.uf)) is distinct from (leads_chave(old.cidade), upper(old.uf)) then
        new.ddd_cidade := (select ddd from cidades_ddd where uf = upper(new.uf) and chave = leads_chave(new.cidade));
      end if;
    end if;
  end if;
  return new;
end $$;
do $$ begin
  if not exists (select 1 from pg_trigger where tgname = 'prospects_lead' and tgrelid = 'prospects'::regclass) then
    create trigger prospects_lead before insert or update on prospects for each row execute function prospects_dados_lead(); end if;
end $$;

-- a vendedora da loja: igual à atualização 23 (se a 23 for rodada de novo, rode esta em seguida); só a loja importada usa o DDD da cidade no lugar do DDD do telefone
create or replace function por_vendedora_da_loja() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin new.vendedora_id := vendedora_da_loja(new.loja, new.uf, coalesce(new.ddd_cidade, new.telefone)); return new; end $$;
create or replace function separar_lojas_por_regiao() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  update prospects set vendedora_id = null where vendedora_id is distinct from vendedora_da_loja(loja, uf, coalesce(ddd_cidade, telefone));      -- o gatilho acima põe a vendedora certa
  return null;
end $$;

-- 4. A BUSCA (chamadas pela função buscar-leads, que confere o login antes)
create or replace function leads_quem() returns uuid
language sql stable security definer set search_path = public, pg_temp as $$ select auth.uid() where sou_vendas() $$;

-- de quem é a cidade e se a pessoa pode buscar nela. Erro = mensagem pronta para a tela
create or replace function leads_conferir(p_uid uuid, p_cidade text, p_uf text) returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare pf perfis; c cidades_ddd; dona uuid;
begin
  select * into pf from perfis where id = p_uid and ativo and papel::text in ('admin', 'vendedor');
  if pf.id is null then raise exception 'Você não tem permissão para buscar leads.' using errcode = '42501'; end if;
  select * into c from cidades_ddd where uf = upper(p_uf) and chave = leads_chave(p_cidade);
  if c.uf is null then raise exception 'Não encontrei a cidade "%" em %. Confira o nome e o estado.', p_cidade, upper(p_uf); end if;
  dona := vendedora_da_loja('', c.uf, c.ddd);
  if pf.papel::text <> 'admin' then
    if not exists (select 1 from vendas_regioes where vendedor_id = p_uid) then raise exception 'Seu acesso não tem uma região definida. Fale com a administração.'; end if;
    if dona is null then raise exception '%/% ainda não tem vendedora definida. Fale com a administração.', c.nome, c.uf; end if;
    if dona <> p_uid then raise exception '%/% é da região de %. Só ela ou a administração pode buscar lojas nessa cidade.', c.nome, c.uf, leads_nome(dona); end if;
  end if;
  return jsonb_build_object('admin', pf.papel::text = 'admin', 'cidade', c.nome, 'uf', c.uf, 'chave', c.chave, 'ddd', c.ddd, 'dona', leads_nome(dona));
end $$;

create or replace function leads_saldo(p_uid uuid) returns jsonb
language sql stable security definer set search_path = public, pg_temp as $$
  select jsonb_build_object('buscas_dia', g.buscas_dia, 'importacoes_dia', g.importacoes_dia,
    'buscas', greatest(g.buscas_dia - (select count(*) from leads_buscas b where b.usuario_id = p_uid and b.dia = h.dia), 0),
    'importacoes', greatest(g.importacoes_dia - (select count(*) from prospects p where p.importado_por = p_uid and (p.importado_em at time zone 'America/Sao_Paulo')::date = h.dia), 0))
  from leads_config g, (select (now() at time zone 'America/Sao_Paulo')::date as dia) h
$$;

create or replace function leads_iniciar(p_uid uuid, p_cidade text, p_uf text, p_nichos text[]) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare c jsonb; b leads_buscas; s jsonb; ns text[]; hoje date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  c := leads_conferir(p_uid, p_cidade, p_uf);
  select array_agg(distinct x order by x) into ns from unnest(p_nichos) x where x in ('agropecuaria', 'pet', 'construcao', 'ferramentas', 'utilidades', 'moveleiro');
  if ns is null then raise exception 'Marque pelo menos um nicho.'; end if;
  perform pg_advisory_xact_lock(hashtext('leads:' || p_uid));                                           -- dois cliques ao mesmo tempo não furam o limite
  select * into b from leads_buscas where usuario_id = p_uid and dia = hoje and uf = c->>'uf' and cidade = c->>'cidade' and nichos = ns;
  if b.id is null then
    s := leads_saldo(p_uid);
    if not (c->>'admin')::boolean and (s->>'buscas')::int < 1 then raise exception 'Você já usou as suas buscas de hoje (limite de % por dia). Amanhã libera de novo.', s->>'buscas_dia'; end if;
    insert into leads_buscas (usuario_id, dia, cidade, uf, nichos) values (p_uid, hoje, c->>'cidade', c->>'uf', ns) returning * into b;
  end if;
  return c || jsonb_build_object('busca', b.id, 'nichos', to_jsonb(ns), 'confianca_min', (select confianca_min from leads_config));
end $$;

create or replace function leads_encontradas(p_busca uuid, p_n int) returns void
language sql security definer set search_path = public, pg_temp as $$ update leads_buscas set encontradas = p_n where id = p_busca $$;

-- quais destas lojas já existem (Possíveis clientes, orçamentos ou pedidos). Devolve os identificadores
create or replace function leads_repetidas(p_lojas jsonb) returns text[]
language sql stable security definer set search_path = public, pg_temp as $$
  with l as (select x->>'id' as id, leads_tel(x->>'telefone') as tel from jsonb_array_elements(p_lojas) x),
       t as (select leads_tel(telefone) as tel from prospects union select leads_tel(cliente_telefone) from orcamentos where cliente_telefone is not null
             union select leads_tel(cliente_telefone) from pedidos where cliente_telefone is not null)
  select coalesce(array_agg(l.id), '{}') from l where l.tel in (select tel from t) or l.id in (select lugar_id from prospects where lugar_id is not null)
$$;

-- importa as lojas marcadas. p_lojas vem da base guardada (a função lê de novo), nunca do navegador
create or replace function leads_importar(p_uid uuid, p_busca uuid, p_lojas jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare b leads_buscas; c jsonb; s jsonb; rep text[]; novas int := 0; pedidas int := jsonb_array_length(p_lojas);
begin
  perform pg_advisory_xact_lock(hashtext('leads:' || p_uid));
  select * into b from leads_buscas where id = p_busca and usuario_id = p_uid;
  if b.id is null then raise exception 'Faça a busca de novo antes de importar.'; end if;
  c := leads_conferir(p_uid, b.cidade, b.uf);
  if pedidas < 1 then raise exception 'Marque pelo menos uma loja.'; end if;
  rep := leads_repetidas(p_lojas); s := leads_saldo(p_uid);
  if not (c->>'admin')::boolean and pedidas - cardinality(rep) > (s->>'importacoes')::int then
    raise exception 'Você marcou % lojas e hoje ainda pode importar % (limite de % por dia).', pedidas - cardinality(rep), s->>'importacoes', s->>'importacoes_dia';
  end if;
  perform set_config('request.jwt.claim.sub', p_uid::text, true); perform set_config('jcn.importando', '1', true);
  with l as (select distinct on (leads_tel(x->>'telefone')) x from jsonb_array_elements(p_lojas) x where not (x->>'id' = any (rep)) order by leads_tel(x->>'telefone')),
       n as (insert into prospects (loja, telefone, cidade, uf, criado_por, origem, nichos, endereco, lugar_id, importado_em, importado_por, ddd_cidade)
             select left(trim(x->>'nome'), 160), leads_tel(x->>'telefone'), c->>'cidade', c->>'uf', p_uid, 'busca_leads', array(select jsonb_array_elements_text(x->'nichos')),
                    nullif(left(trim(coalesce(x->>'endereco', '')), 300), ''), x->>'id', now(), p_uid, c->>'ddd' from l
             on conflict do nothing returning 1)
  select count(*) into novas from n;
  perform set_config('jcn.importando', '', true);
  update leads_buscas set importadas = importadas + novas where id = b.id;
  return jsonb_build_object('importadas', novas, 'repetidas', pedidas - novas, 'dona', c->>'dona');
end $$;

-- o que resta hoje para quem está usando a tela
create or replace function leads_meu_saldo() returns jsonb
language sql stable security definer set search_path = public, pg_temp as $$ select leads_saldo(auth.uid()) where sou_vendas() $$;

-- 5. CARGA DA BASE: segredo interno entre o banco e a função (gerado aqui, nunca sai do servidor)
do $$ begin
  if not exists (select 1 from vault.secrets where name = 'leads_segredo_interno') then
    perform vault.create_secret(encode(gen_random_bytes(32), 'hex'), 'leads_segredo_interno', 'Banco -> função buscar-leads (carga da base de lojas)');
  end if;
end $$;
create or replace function leads_segredo_interno() returns text
language sql stable security definer set search_path = public, pg_temp as $$
  select decrypted_secret from vault.decrypted_secrets where name = 'leads_segredo_interno' order by created_at desc limit 1
$$;

revoke all on function prospects_dados_lead(), por_vendedora_da_loja(), separar_lojas_por_regiao() from public, anon, authenticated;
revoke all on function leads_conferir(uuid, text, text), leads_saldo(uuid), leads_iniciar(uuid, text, text, text[]), leads_encontradas(uuid, int), leads_repetidas(jsonb), leads_importar(uuid, uuid, jsonb), leads_segredo_interno(), leads_nome(uuid) from public, anon, authenticated;
grant execute on function leads_conferir(uuid, text, text), leads_saldo(uuid), leads_iniciar(uuid, text, text, text[]), leads_encontradas(uuid, int), leads_repetidas(jsonb), leads_importar(uuid, uuid, jsonb), leads_segredo_interno() to service_role;
revoke all on function leads_quem(), leads_meu_saldo() from public, anon;
grant execute on function leads_quem(), leads_meu_saldo() to authenticated;

-- 6. CONFERÊNCIA: nenhuma loja antiga ganhou origem (deve mostrar 0 antes da primeira importação)
select count(*) as lojas_importadas from prospects where origem is not null;
