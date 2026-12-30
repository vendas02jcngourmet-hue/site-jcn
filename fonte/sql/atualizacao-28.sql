-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 28 DO BANCO: TABELA DE PREÇOS E-COMMERCE NO ORÇAMENTO
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 1 a 27
-- (se a 15, a 23 ou a 26 for rodada de novo, rode esta em seguida).
--  * Preço fechado por produto (tabela ecommerce_precos): não usa a % das regiões nem o preço 0% do cadastro.
--  * Só os produtos da lista entram num orçamento E-commerce, sempre pelo preço da lista (o banco confere e corrige).
--  * Meta semanal: assinalada à mão no item; entra o preço de meta e fica gravado quem assinalou e quando. Sem controle de volume.
--  * Pagamento só no PIX, sem parcelar e sem os 5% de desconto.
--  * Permissão por usuário (perfis.pode_ecommerce), que só a administração muda. Começa ligada só para David e Katia.
--  * Só acrescenta: não apaga nem altera nenhum produto, preço, região, orçamento ou pedido que já existe.
-- =====================================================================

-- 1. PERMISSÃO POR USUÁRIO (ligada para David e Katia só na primeira vez; depois quem manda é a tela Usuários)
do $$ begin
  if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'perfis' and column_name = 'pode_ecommerce') then
    alter table perfis add column pode_ecommerce boolean not null default false;
    update perfis set pode_ecommerce = true where papel = 'admin' and nome in ('ADMIN DAVID ROSA', 'ADMIN KATIA');
  end if;
end $$;

create or replace function guardar_pode_ecommerce() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() is null or sou_admin() then return new; end if;
  if tg_op = 'INSERT' then new.pode_ecommerce := false;
  elsif new.pode_ecommerce is distinct from old.pode_ecommerce then raise exception 'Só a administração libera a tabela E-commerce.' using errcode = '42501'; end if;
  return new;
end $$;
revoke all on function guardar_pode_ecommerce() from public, anon, authenticated;
create or replace trigger perfis_pode_ecommerce before insert or update on perfis for each row execute function guardar_pode_ecommerce();

create or replace function pode_usar_ecommerce() returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from perfis where id = auth.uid() and ativo and pode_ecommerce and papel::text in ('admin', 'vendedor'))
$$;
revoke all on function pode_usar_ecommerce() from public, anon;
grant execute on function pode_usar_ecommerce() to authenticated;

-- 2. A TABELA E-COMMERCE: produto, preço fechado e, na campanha Programa de Metas, a meta da semana e o preço de meta
create table if not exists ecommerce_precos (
  produto_id     uuid primary key references produtos (id) on delete cascade,
  preco          numeric(12, 2) not null check (preco > 0),
  meta_qtd       int check (meta_qtd > 0),
  meta_preco     numeric(12, 2) check (meta_preco > 0),
  ordem          int not null default 0,
  atualizado_em  timestamptz not null default now(),
  constraint ecommerce_precos_meta check ((meta_qtd is null) = (meta_preco is null))
);
alter table ecommerce_precos enable row level security;
revoke all on ecommerce_precos from public, anon, authenticated;
grant select on ecommerce_precos to authenticated;                    -- só leitura, e só para quem tem a permissão
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'ecommerce_precos' and policyname = 'ecommerce_precos_ver') then
    create policy ecommerce_precos_ver on ecommerce_precos for select to authenticated using (pode_usar_ecommerce());
  end if;
end $$;

-- os 10 produtos. Se faltar algum código no cadastro (ou houver dois iguais), para tudo e avisa.
do $$
declare faltam text; lista jsonb := '[
  {"ordem": 1,  "codigo": "FF955",      "preco": 255.00, "meta_qtd": 30,  "meta_preco": 230.00},
  {"ordem": 2,  "codigo": "FF953",      "preco": 425.00, "meta_qtd": 70,  "meta_preco": 398.00},
  {"ordem": 3,  "codigo": "F01BCAN",    "preco": 60.00},
  {"ordem": 4,  "codigo": "P-30",       "preco": 180.50},
  {"ordem": 5,  "codigo": "P-60",       "preco": 260.00, "meta_qtd": 200, "meta_preco": 230.00},
  {"ordem": 6,  "codigo": "BQA33CE-BR", "preco": 54.00},
  {"ordem": 7,  "codigo": "BQA33CE-PT", "preco": 54.00},
  {"ordem": 8,  "codigo": "CAB-02",     "preco": 60.00},
  {"ordem": 9,  "codigo": "PRAT-3",     "preco": 54.00},
  {"ordem": 10, "codigo": "FD004",      "preco": 55.00}]';
begin
  if exists (select 1 from ecommerce_precos) then return; end if;
  select string_agg(x->>'codigo', ', ') into faltam from jsonb_array_elements(lista) x where (select count(*) from produtos p where p.codigo = x->>'codigo') <> 1;
  if faltam is not null then raise exception 'Código que não está no cadastro (ou está repetido): %', faltam; end if;
  insert into ecommerce_precos (produto_id, preco, meta_qtd, meta_preco, ordem)
  select p.id, l.preco, l.meta_qtd, l.meta_preco, l.ordem
    from jsonb_to_recordset(lista) l(codigo text, preco numeric, meta_qtd int, meta_preco numeric, ordem int) join produtos p on p.codigo = l.codigo;
end $$;

-- 3. O ORÇAMENTO E OS ITENS
alter table orcamentos      add column if not exists tabela        text;
alter table orcamento_itens add column if not exists meta_semanal  boolean not null default false;
alter table orcamento_itens add column if not exists meta_por      uuid;                    -- sem vínculo: o nome gravado ao lado continua se o usuário sair
alter table orcamento_itens add column if not exists meta_por_nome text;
alter table orcamento_itens add column if not exists meta_em       timestamptz;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'orcamentos_tabela_valida') then
    alter table orcamentos add constraint orcamentos_tabela_valida check (tabela in ('ecommerce')); end if;
  -- só PIX, sem os 5% e sem região
  if not exists (select 1 from pg_constraint where conname = 'orcamentos_ecommerce_so_pix') then
    alter table orcamentos add constraint orcamentos_ecommerce_so_pix
      check (tabela is distinct from 'ecommerce' or (forma_pagamento is not distinct from 'pix' and desconto_pct = 0 and regiao_id is null)); end if;
end $$;

-- entrar ou sair da tabela E-commerce: com permissão e sem itens (a função salvar_orcamento tira e regrava os itens)
create or replace function conferir_tabela_orcamento() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if tg_op = 'UPDATE' and new.tabela is not distinct from old.tabela then return new; end if;
  if new.tabela = 'ecommerce' and auth.uid() is not null and not pode_usar_ecommerce() then
    raise exception 'Você não tem permissão para usar a tabela E-commerce.' using errcode = '42501'; end if;
  if tg_op = 'UPDATE' and exists (select 1 from orcamento_itens where orcamento_id = new.id) then
    raise exception 'Para trocar a Tabela de Preço, salve o orçamento pela tela.'; end if;
  return new;
end $$;
revoke all on function conferir_tabela_orcamento() from public, anon, authenticated;
create or replace trigger orcamentos_tabela before insert or update on orcamentos for each row execute function conferir_tabela_orcamento();

-- item de orçamento E-commerce: só produto da lista, pelo preço da lista. A meta grava quem assinalou.
create or replace function conferir_item_ecommerce() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare e ecommerce_precos; ant jsonb;
begin
  if not exists (select 1 from orcamentos where id = new.orcamento_id and tabela = 'ecommerce') then
    new.meta_semanal := false; new.meta_por := null; new.meta_por_nome := null; new.meta_em := null;
    return new;
  end if;
  -- produto apagado do cadastro: o item fica como está, só perde a ligação com ele
  if tg_op = 'UPDATE' and new.produto_id is null and (to_jsonb(new) - 'produto_id') = (to_jsonb(old) - 'produto_id') then return new; end if;
  if auth.uid() is not null and not pode_usar_ecommerce() then raise exception 'Você não tem permissão para usar a tabela E-commerce.' using errcode = '42501'; end if;
  select * into e from ecommerce_precos where produto_id = new.produto_id;
  if e.produto_id is null then raise exception '"%" não faz parte da tabela E-commerce.', new.descricao; end if;
  new.meta_semanal := coalesce(new.meta_semanal, false);
  if new.meta_semanal and e.meta_preco is null then raise exception '"%" não tem preço de meta.', new.descricao; end if;
  new.codigo := (select codigo from produtos where id = new.produto_id);
  new.preco_unit := case when new.meta_semanal then e.meta_preco else e.preco end;
  if not new.meta_semanal then new.meta_por := null; new.meta_por_nome := null; new.meta_em := null;
  elsif tg_op = 'UPDATE' and old.meta_semanal and old.produto_id = new.produto_id then new.meta_por := old.meta_por; new.meta_por_nome := old.meta_por_nome; new.meta_em := old.meta_em;
  else
    ant := nullif(current_setting('jcn.metas_do_orcamento', true), '')::jsonb -> new.produto_id::text;
    if ant is not null then new.meta_por := (ant->>'por')::uuid; new.meta_por_nome := ant->>'nome'; new.meta_em := (ant->>'em')::timestamptz;
    else new.meta_por := auth.uid(); new.meta_por_nome := (select nome from perfis where id = auth.uid()); new.meta_em := now(); end if;
  end if;
  return new;
end $$;
revoke all on function conferir_item_ecommerce() from public, anon, authenticated;
create or replace trigger orcamento_itens_ecommerce before insert or update on orcamento_itens for each row execute function conferir_item_ecommerce();

-- 4. GRAVAR O ORÇAMENTO (igual ao da atualização 23, mais a tabela E-commerce)
create or replace function salvar_orcamento(p jsonb) returns jsonb
language plpgsql set search_path = public, pg_temp as $$
declare o orcamentos; it jsonb; n int := 0; sit text := coalesce(nullif(p->>'situacao', ''), 'aberto'); mot text := nullif(p->>'motivo', '');
  pr prospects; forma text := coalesce(nullif(p->>'forma_pagamento', ''), 'a_combinar'); dias int[];
  t text := ''; pct numeric := 0; sub numeric := 0; ecom boolean; metas jsonb;
begin
  if not sou_orcamentista() then raise exception 'Você não tem permissão para fazer orçamentos.' using errcode = '42501'; end if;
  if jsonb_typeof(p->'itens') is distinct from 'array' or jsonb_array_length(p->'itens') = 0 then raise exception 'Coloque pelo menos um item no orçamento.'; end if;
  if sit = 'nao_concluido' and mot is null then raise exception 'Escolha o motivo de o orçamento não ter sido fechado.'; end if;
  if sit = 'concluido' and nullif(p->>'id', '') is null then sit := 'aberto'; end if;
  if forma not in ('a_combinar', 'pix', 'boleto') then forma := 'a_combinar'; end if;
  -- tabela E-commerce: quem manda é o campo "tabela"; sem ele (tela antiga aberta), o orçamento continua na tabela em que estava
  if p ? 'tabela' then ecom := coalesce(p->>'tabela', '') = 'ecommerce';
  else ecom := exists (select 1 from orcamentos where id = nullif(p->>'id', '')::uuid and tabela = 'ecommerce'); end if;
  if ecom then
    if not pode_usar_ecommerce() then raise exception 'Você não tem permissão para usar a tabela E-commerce.' using errcode = '42501'; end if;
    if forma <> 'pix' then raise exception 'Na tabela E-commerce o pagamento é somente PIX, sem parcelamento.'; end if;
  end if;
  if forma = 'boleto' then
    dias := (select array_agg(distinct x::int order by x::int) from jsonb_array_elements_text(coalesce(p->'boleto_dias', '[]')) x);
    if dias is null then raise exception 'Escolha os dias das parcelas do boleto.'; end if;
  end if;
  if nullif(p->>'prospect_id', '') is not null then select * into pr from loja_do_orcamento((p->>'prospect_id')::uuid); end if;
  if pr.id is null and length(trim(coalesce(p->>'cliente_nome', ''))) < 2 then raise exception 'Informe o nome do cliente.'; end if;
  if nullif(p->>'id', '') is null then
    insert into orcamentos (prospect_id, cliente_nome, ligacao_id, situacao, validade, obs, motivo, motivo_detalhe)
    values (pr.id, coalesce(nullif(left(trim(coalesce(p->>'cliente_nome', '')), 160), ''), pr.loja), nullif(p->>'ligacao_id', '')::uuid, sit, nullif(p->>'validade', '')::date,
            nullif(trim(coalesce(p->>'obs', '')), ''), mot, nullif(trim(coalesce(p->>'motivo_detalhe', '')), ''))
    returning * into o;
  else
    update orcamentos set situacao = sit, validade = nullif(p->>'validade', '')::date, obs = nullif(trim(coalesce(p->>'obs', '')), ''),
           motivo = mot, motivo_detalhe = nullif(trim(coalesce(p->>'motivo_detalhe', '')), '')
     where id = (p->>'id')::uuid returning * into o;
    if o.id is null then raise exception 'Só quem fez o orçamento ou a administração pode alterá-lo.' using errcode = '42501'; end if;
    if o.pedido_id is not null and not sou_admin() then raise exception 'Este orçamento já foi fechado e virou o pedido. Ele não muda mais.'; end if;
    -- os itens são regravados: guarda quem já tinha assinalado a meta, para não trocar o nome ao salvar de novo
    select jsonb_object_agg(produto_id, jsonb_build_object('por', meta_por, 'nome', meta_por_nome, 'em', meta_em)) into metas
      from orcamento_itens where orcamento_id = o.id and meta_semanal and produto_id is not null;
    delete from orcamento_itens where orcamento_id = o.id;
  end if;
  update orcamentos set
    cliente_nome = coalesce(nullif(left(trim(coalesce(p->>'cliente_nome', '')), 160), ''), pr.loja),
    cliente_doc = nullif(left(trim(coalesce(p->>'cliente_doc', '')), 40), ''),
    cliente_contato = coalesce(nullif(left(trim(coalesce(p->>'cliente_contato', '')), 120), ''), pr.comprador),
    cliente_telefone = coalesce(nullif(left(regexp_replace(coalesce(p->>'cliente_telefone', ''), '\D', '', 'g'), 20), ''), pr.telefone),
    cliente_email = coalesce(nullif(left(lower(trim(coalesce(p->>'cliente_email', ''))), 160), ''), pr.email),
    cliente_cidade = coalesce(nullif(left(trim(coalesce(p->>'cliente_cidade', '')), 120), ''), case when pr.id is not null then pr.cidade || '/' || pr.uf end),
    forma_pagamento = forma, boleto_dias = dias,
    frete = nullif(left(trim(coalesce(p->>'frete', '')), 120), ''),
    prazo_entrega = nullif(left(trim(coalesce(p->>'prazo_entrega', '')), 120), ''),
    vendedor_contato = nullif(left(trim(coalesce(p->>'vendedor_contato', '')), 120), ''),
    tabela = case when ecom then 'ecommerce' end,
    regiao_id = case when ecom then null else regiao_id end,
    desconto_pct = case when ecom then 0 else desconto_pct end
   where id = o.id returning * into o;
  perform set_config('jcn.metas_do_orcamento', coalesce(metas::text, ''), true);
  for it in select * from jsonb_array_elements(p->'itens') loop
    n := n + 1;
    if length(trim(coalesce(it->>'descricao', ''))) < 1 then raise exception 'Escolha o produto do item %.', n; end if;
    if coalesce((it->>'quantidade')::int, 0) < 1 then raise exception 'Informe a quantidade do item %.', n; end if;
    insert into orcamento_itens (orcamento_id, ordem, produto_id, descricao, codigo, quantidade, preco_unit, meta_semanal)
    values (o.id, n, case when coalesce(it->>'produto_id', '') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' and exists (select 1 from produtos where id = (it->>'produto_id')::uuid) then (it->>'produto_id')::uuid end,
            trim(it->>'descricao'), nullif(trim(coalesce(it->>'codigo', '')), ''), (it->>'quantidade')::int, round(coalesce((it->>'preco_unit')::numeric, 0), 2),
            ecom and coalesce((it->>'meta_semanal')::boolean, false));
  end loop;
  perform set_config('jcn.metas_do_orcamento', '', true);
  -- desconto do PIX: 5% sobre o subtotal dos itens (o frete não entra). Só com PIX. O app manda desconto_pct;
  -- orçamento antigo com PIX e sem desconto continua sem desconto até a condição ser trocada e salva de novo.
  -- Na tabela E-commerce o preço já é o final no PIX: nunca leva os 5%.
  if forma = 'pix' and not ecom and coalesce(nullif(p->>'desconto_pct', '')::numeric, 0) > 0 then pct := 5; end if;
  select coalesce(sum(quantidade * preco_unit), 0) into sub from orcamento_itens where orcamento_id = o.id;
  update orcamentos set subtotal = round(sub, 2), desconto_pct = pct, desconto_valor = round(sub * pct / 100, 2),
         total = round(sub, 2) - round(sub * pct / 100, 2)
   where id = o.id;
  return jsonb_build_object('id', o.id, 'numero', o.numero);
end $$;
revoke all on function salvar_orcamento(jsonb) from public, anon;
grant execute on function salvar_orcamento(jsonb) to authenticated;

-- 5. FECHAR O ORÇAMENTO (igual ao da atualização 26, mais a tabela E-commerce: só PIX, sem os 5%)
create or replace function fechar_orcamento(p_id uuid, p jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare o orcamentos; forma text := coalesce(p->>'forma_pagamento', ''); dias int[]; sub numeric; pct numeric := 0; descv numeric;
begin
  select * into o from orcamentos where id = p_id for update;
  if o.id is null then raise exception 'Orçamento não encontrado.'; end if;
  if not (sou_admin() or (sou_orcamentista() and o.vendedor_id = auth.uid())) then raise exception 'Só quem fez o orçamento ou a administração pode fechá-lo.' using errcode = '42501'; end if;
  if o.situacao = 'concluido' or o.pedido_id is not null then raise exception 'Este orçamento já foi fechado.'; end if;
  if not exists (select 1 from orcamento_itens where orcamento_id = o.id) then raise exception 'O orçamento não tem itens.'; end if;
  if exists (select 1 from orcamento_itens where orcamento_id = o.id and preco_unit <= 0) then raise exception 'Há item sem preço no orçamento. Coloque o preço antes de fechar.'; end if;
  if forma not in ('pix', 'boleto') then raise exception 'Escolha a forma de pagamento: PIX ou boleto parcelado.'; end if;
  if o.tabela = 'ecommerce' then
    if not pode_usar_ecommerce() then raise exception 'Você não tem permissão para usar a tabela E-commerce.' using errcode = '42501'; end if;
    if forma <> 'pix' then raise exception 'Na tabela E-commerce o pagamento é somente PIX, sem parcelamento.'; end if;
  end if;
  if forma = 'boleto' then
    dias := (select array_agg(distinct x::int order by x::int) from jsonb_array_elements_text(coalesce(p->'boleto_dias', '[]')) x);
    if dias is null or cardinality(dias) > 12 or not dias <@ array[1, 2, 3, 4, 5, 15, 28, 30, 45, 60, 75, 90] then raise exception 'Escolha os dias das parcelas do boleto.'; end if;
  elsif o.tabela is distinct from 'ecommerce' and (o.forma_pagamento <> 'pix' or o.desconto_pct > 0) then pct := 5;
  end if;
  select round(sum(quantidade * preco_unit), 2) into sub from orcamento_itens where orcamento_id = o.id;
  descv := round(sub * pct / 100, 2);
  perform set_config('jcn.fechando_orcamento', 'sim', true);
  update orcamentos set situacao = 'concluido', fechado_em = now(), forma_pagamento = forma, boleto_dias = dias,
         subtotal = sub, desconto_pct = pct, desconto_valor = descv, total = sub - descv
   where id = o.id returning * into o;
  perform set_config('jcn.fechando_orcamento', '', true);
  insert into orcamento_historico (orcamento_id, acao, por, por_nome, forma_pagamento, boleto_dias, desconto_pct, total)
  values (o.id, 'fechado', auth.uid(), (select nome from perfis where id = auth.uid()), forma, dias, pct, o.total);
  return jsonb_build_object('id', o.id, 'numero', o.numero, 'total', o.total);
end $$;
revoke all on function fechar_orcamento(uuid, jsonb) from public, anon;
grant execute on function fechar_orcamento(uuid, jsonb) to authenticated;

-- 6. CONFERÊNCIA: os 10 produtos com os preços
select p.codigo, p.nome, e.preco, e.meta_qtd, e.meta_preco from ecommerce_precos e join produtos p on p.id = e.produto_id order by e.ordem;
