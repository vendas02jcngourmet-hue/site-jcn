-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 29 DO BANCO: CADA LOJA UMA ÚNICA VEZ
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 1 a 28
-- (se a 25 ou a 27 for rodada de novo, rode esta em seguida).
--  * Mesmo telefone (com ou sem o 9, com ou sem zero na frente) ou mesmo nome + cidade da mesma vendedora: não cria outra loja.
--  * Uma ligação nova de uma loja que já existe entra no histórico dela. O segundo telefone da loja fica guardado no mesmo cadastro.
--  * Só acrescenta: um campo vazio e as regras. Não apaga, não junta e não altera nenhuma loja, ligação, região ou meta que já existe.
-- =====================================================================
alter table prospects add column if not exists outros_telefones text[] not null default '{}';

-- 1. ACHAR A LOJA QUE JÁ EXISTE
create or replace function loja_do_telefone(p_tel text) returns uuid
language sql stable security definer set search_path = public, pg_temp as $$
  select id from prospects where leads_tel(telefone) = leads_tel(p_tel) or leads_tel(p_tel) = any (outros_telefones)
   order by (telefone = regexp_replace(p_tel, '\D', '', 'g')) desc, ultima_ligacao desc nulls last, criado_em limit 1
$$;
create or replace function loja_do_nome(p_loja text, p_cidade text, p_uf text, p_vendedora uuid, p_menos uuid default null) returns uuid
language sql stable security definer set search_path = public, pg_temp as $$
  select id from prospects where leads_chave(p_loja) <> '' and leads_chave(loja) = leads_chave(p_loja) and leads_chave(cidade) = leads_chave(p_cidade) and uf = upper(p_uf)
     and vendedora_id is not distinct from p_vendedora and id is distinct from p_menos
   order by ultima_ligacao desc nulls last, criado_em limit 1
$$;
create or replace function loja_ja_existe(l prospects) returns text language sql immutable set search_path = public, pg_temp as $$
  select 'Esta loja já existe na lista: ' || l.loja || ', ' || l.cidade || '/' || l.uf || '. Abra o cliente e registre nele.'
$$;

-- 2. A TRAVA: vale para qualquer caminho (ligação, ficha, WhatsApp, importação). Loja antiga só é conferida se mudar telefone, nome ou cidade
create or replace function prospects_uma_vez() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare o prospects; muda_tel boolean := true; muda_nome boolean := true;
begin
  if tg_op = 'UPDATE' then
    muda_tel := leads_tel(new.telefone) is distinct from leads_tel(old.telefone);
    muda_nome := (leads_chave(new.loja), leads_chave(new.cidade), new.uf) is distinct from (leads_chave(old.loja), leads_chave(old.cidade), old.uf);
  end if;
  if not (muda_tel or muda_nome) then return new; end if;
  perform pg_advisory_xact_lock(hashtext('prospects:unico'));      -- dois cadastros ao mesmo tempo não furam a trava
  if muda_tel then
    select * into o from prospects where id <> new.id and (leads_tel(telefone) = leads_tel(new.telefone) or leads_tel(new.telefone) = any (outros_telefones)) limit 1;
    if o.id is not null then raise exception '%', loja_ja_existe(o); end if;
    new.outros_telefones := array_remove(new.outros_telefones, leads_tel(new.telefone));
  end if;
  if muda_nome then
    select * into o from prospects where id = loja_do_nome(new.loja, new.cidade, new.uf, new.vendedora_id, new.id);
    if o.id is not null then raise exception '%', loja_ja_existe(o); end if;
  end if;
  return new;
end $$;
do $$ begin
  if not exists (select 1 from pg_trigger where tgname = 'prospects_z_uma_vez' and tgrelid = 'prospects'::regclass) then      -- "z": roda depois do gatilho que define a vendedora
    create trigger prospects_z_uma_vez before insert or update of loja, telefone, cidade, uf on prospects for each row execute function prospects_uma_vez(); end if;
end $$;

-- 3. REGISTRAR LIGAÇÃO: igual à atualização 25, achando a loja que já existe
create or replace function registrar_ligacao(p jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare tel text := regexp_replace(coalesce(p->>'telefone', ''), '\D', '', 'g'); tn text; pr prospects; lg ligacoes;
begin
  if not sou_vendas() then raise exception 'Você não tem permissão para registrar ligações.' using errcode = '42501'; end if;
  if tel ~ '^55[0-9]{10,11}$' then tel := substr(tel, 3); end if;
  if length(tel) not between 10 and 11 then raise exception 'Informe o telefone com DDD (10 ou 11 números).'; end if;
  if length(trim(coalesce(p->>'loja', ''))) < 2 then raise exception 'Informe o nome da loja.'; end if;
  if length(trim(coalesce(p->>'cidade', ''))) < 2 or coalesce(p->>'uf', '') !~ '^[A-Za-z]{2}$' then raise exception 'Informe a cidade e o estado.'; end if;
  if length(trim(coalesce(p->>'tratativa', ''))) < 1 then raise exception 'Escreva a tratativa da ligação.'; end if;
  if p->>'resultado' = 'nao_atendeu' and nullif(p->>'retornar_em', '') is null then raise exception 'Não atendeu: informe o dia e a hora para ligar de novo.'; end if;
  tel := regexp_replace(tel, '^0+', '');
  if length(tel) not between 10 and 11 then raise exception 'Informe o telefone com DDD (10 ou 11 números).'; end if;
  tn := leads_tel(tel);
  if nullif(p->>'prospect_id', '') is not null then      -- a vendedora abriu o cliente que já existe: a ligação é dele, mesmo com outro telefone
    select * into pr from prospects where id = (p->>'prospect_id')::uuid;
    if pr.id is null or not pode_ver_loja(pr.id) then raise exception 'Você não tem permissão para alterar este cadastro.' using errcode = '42501'; end if;
  else
    select * into pr from prospects where id = loja_do_telefone(tel);
    if pr.id is null then      -- loja de outra vendedora achada pelo nome e cidade: a ligação entra no cadastro que já existe
      select * into pr from prospects where id = loja_do_nome(p->>'loja', p->>'cidade', p->>'uf', vendedora_da_loja(trim(p->>'loja'), upper(p->>'uf'), tel));
      if pr.id is not null and pode_ver_loja(pr.id) then raise exception '%', loja_ja_existe(pr); end if;
    end if;
  end if;
  if pr.id is not null and tn <> leads_tel(pr.telefone) and not tn = any (pr.outros_telefones) then
    if exists (select 1 from prospects x where x.id <> pr.id and x.id = loja_do_telefone(tel)) then raise exception 'Este telefone já é de outra loja da lista.'; end if;
    update prospects set outros_telefones = outros_telefones || tn where id = pr.id returning * into pr;
  end if;
  if pr.id is null then
    insert into prospects (loja, telefone, comprador, cidade, uf, email)
    values (trim(p->>'loja'), tel, nullif(trim(coalesce(p->>'comprador', '')), ''), trim(p->>'cidade'), upper(p->>'uf'), nullif(trim(coalesce(p->>'email', '')), ''))
    returning * into pr;
  elsif pode_ver_loja(pr.id) then
    update prospects set loja = trim(p->>'loja'), comprador = coalesce(nullif(trim(coalesce(p->>'comprador', '')), ''), comprador),
      cidade = trim(p->>'cidade'), uf = upper(p->>'uf'), email = coalesce(nullif(trim(coalesce(p->>'email', '')), ''), email)
     where id = pr.id returning * into pr;
  else      -- loja da região de outra vendedora: o cadastro dela não muda, só completa o que falta
    update prospects set comprador = coalesce(comprador, nullif(trim(coalesce(p->>'comprador', '')), '')), email = coalesce(email, nullif(trim(coalesce(p->>'email', '')), ''))
     where id = pr.id returning * into pr;
  end if;
  insert into ligacoes (prospect_id, vendedor_id, resultado, tratativa, retornar_em, retornar_hora)
  values (pr.id, auth.uid(), p->>'resultado', trim(p->>'tratativa'), nullif(p->>'retornar_em', '')::date, nullif(p->>'retornar_hora', '')::time)
  returning * into lg;
  return jsonb_build_object('prospect_id', pr.id, 'ligacao_id', lg.id, 'vendedora_id', pr.vendedora_id);
end $$;

-- 4. BUSCA DE LEADS: igual à atualização 27, com a trava por nome e cidade
create or replace function leads_repetidas(p_lojas jsonb) returns text[]
language sql stable security definer set search_path = public, pg_temp as $$
  with l as (select x->>'id' as id, leads_tel(x->>'telefone') as tel from jsonb_array_elements(p_lojas) x),
       t as (select leads_tel(telefone) as tel from prospects union select unnest(outros_telefones) from prospects union select leads_tel(cliente_telefone) from orcamentos where cliente_telefone is not null
             union select leads_tel(cliente_telefone) from pedidos where cliente_telefone is not null)
  select coalesce(array_agg(l.id), '{}') from l where l.tel in (select tel from t) or l.id in (select lugar_id from prospects where lugar_id is not null)
$$;

create or replace function leads_importar(p_uid uuid, p_busca uuid, p_lojas jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare b leads_buscas; c jsonb; s jsonb; rep text[]; x jsonb; novas int := 0; pedidas int := jsonb_array_length(p_lojas);
begin
  perform pg_advisory_xact_lock(hashtext('leads:' || p_uid));
  select * into b from leads_buscas where id = p_busca and usuario_id = p_uid;
  if b.id is null then raise exception 'Faça a busca de novo antes de importar.'; end if;
  c := leads_conferir(p_uid, b.cidade, b.uf);
  if pedidas < 1 then raise exception 'Marque pelo menos uma loja.'; end if;
  perform pg_advisory_xact_lock(hashtext('prospects:unico'));
  rep := leads_repetidas(p_lojas);
  rep := rep || array(select l->>'id' from jsonb_array_elements(p_lojas) l where not l->>'id' = any (rep)
    and loja_do_nome(l->>'nome', c->>'cidade', c->>'uf', vendedora_da_loja(left(trim(l->>'nome'), 160), c->>'uf', c->>'ddd')) is not null);
  s := leads_saldo(p_uid);
  if not (c->>'admin')::boolean and pedidas - cardinality(rep) > (s->>'importacoes')::int then
    raise exception 'Você marcou % lojas e hoje ainda pode importar % (limite de % por dia).', pedidas - cardinality(rep), s->>'importacoes', s->>'importacoes_dia';
  end if;
  perform set_config('request.jwt.claim.sub', p_uid::text, true); perform set_config('jcn.importando', '1', true);
  for x in select value from jsonb_array_elements(p_lojas) loop      -- uma por uma: a segunda loja igual da mesma lista também não entra
    continue when x->>'id' = any (rep) or loja_do_telefone(x->>'telefone') is not null
      or loja_do_nome(left(trim(x->>'nome'), 160), c->>'cidade', c->>'uf', vendedora_da_loja(left(trim(x->>'nome'), 160), c->>'uf', c->>'ddd')) is not null;
    insert into prospects (loja, telefone, cidade, uf, criado_por, origem, nichos, endereco, lugar_id, importado_em, importado_por, ddd_cidade)
    values (left(trim(x->>'nome'), 160), leads_tel(x->>'telefone'), c->>'cidade', c->>'uf', p_uid, 'busca_leads', array(select jsonb_array_elements_text(x->'nichos')),
            nullif(left(trim(coalesce(x->>'endereco', '')), 300), ''), x->>'id', now(), p_uid, c->>'ddd')
    on conflict do nothing;
    if found then novas := novas + 1; end if;
  end loop;
  perform set_config('jcn.importando', '', true);
  update leads_buscas set importadas = importadas + novas where id = b.id;
  return jsonb_build_object('importadas', novas, 'repetidas', pedidas - novas, 'dona', c->>'dona');
end $$;


-- 5. WHATSAPP: acha a loja também pelo segundo telefone
create or replace function wpp_achar_prospect(p_tel text) returns uuid
language sql stable security definer set search_path = public, pg_temp as $$
  select id from prospects where telefone = any (wpp_formas_telefone(p_tel)) or outros_telefones && wpp_formas_telefone(p_tel) order by atualizado_em desc limit 1
$$;

revoke all on function loja_do_telefone(text), loja_do_nome(text, text, text, uuid, uuid), loja_ja_existe(prospects), prospects_uma_vez(), wpp_achar_prospect(text) from public, anon, authenticated;
revoke all on function registrar_ligacao(jsonb) from public, anon;
grant execute on function registrar_ligacao(jsonb) to authenticated;
revoke all on function leads_repetidas(jsonb), leads_importar(uuid, uuid, jsonb) from public, anon, authenticated;
grant execute on function leads_repetidas(jsonb), leads_importar(uuid, uuid, jsonb), wpp_achar_prospect(text) to service_role;

-- 6. CONFERÊNCIA: total de lojas e de ligações (deve ser igual ao de antes)
select (select count(*) from prospects) as lojas, (select count(*) from ligacoes) as ligacoes;
