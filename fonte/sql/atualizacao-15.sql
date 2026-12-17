-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 15 DO BANCO: DESCONTO DE 5% NO PIX DO ORÇAMENTO
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 1 a 14.
--  * Só acrescenta colunas e troca duas funções. Não apaga nem altera orçamentos ou pedidos que já existem.
--  * O orçamento guarda o subtotal, o percentual e o valor do desconto e o total final.
--  * Com PIX, 5% de desconto sobre o subtotal dos itens (o frete não entra). Outras condições: sem desconto.
--  * Ao fechar o orçamento com PIX, o pedido leva o mesmo desconto. Fechado com boleto, sem desconto.
-- =====================================================================

-- 1. COLUNAS NOVAS (os orçamentos antigos ficam com desconto 0 e o total igual ao de antes)
alter table orcamentos add column if not exists desconto_pct   numeric(5,2) not null default 0;
alter table orcamentos add column if not exists desconto_valor numeric(12,2) not null default 0;
alter table orcamentos add column if not exists subtotal       numeric(12,2);
alter table orcamentos add column if not exists total          numeric(12,2);
alter table pedidos    add column if not exists desconto_pct   numeric(5,2) not null default 0;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'orcamentos_desconto_pct_faixa') then
    alter table orcamentos add constraint orcamentos_desconto_pct_faixa check (desconto_pct between 0 and 5); end if;
  if not exists (select 1 from pg_constraint where conname = 'pedidos_desconto_pct_faixa') then
    alter table pedidos add constraint pedidos_desconto_pct_faixa check (desconto_pct between 0 and 5); end if;
end $$;

-- 2. O DESCONTO DO PEDIDO SÓ VEM DO FECHAMENTO DO ORÇAMENTO (ou da administração)
create or replace function guardar_desconto_pedido() returns trigger
language plpgsql set search_path = public, pg_temp as $$
begin
  if sou_admin() or coalesce(current_setting('jcn.desconto_orcamento', true), '') = 'sim' then return new; end if;
  if tg_op = 'INSERT' then new.desconto_pct := 0; else new.desconto_pct := old.desconto_pct; end if;
  return new;
end $$;
do $$ begin
  if not exists (select 1 from pg_trigger where tgname = 'pedidos_desconto' and tgrelid = 'pedidos'::regclass) then
    create trigger pedidos_desconto before insert or update on pedidos for each row execute function guardar_desconto_pedido(); end if;
end $$;

-- 3. GRAVAR O ORÇAMENTO: calcula subtotal, desconto do PIX e total
create or replace function salvar_orcamento(p jsonb) returns jsonb
language plpgsql set search_path = public, pg_temp as $$
declare o orcamentos; it jsonb; n int := 0; sit text := coalesce(nullif(p->>'situacao', ''), 'aberto'); mot text := nullif(p->>'motivo', '');
  pr prospects; forma text := coalesce(nullif(p->>'forma_pagamento', ''), 'a_combinar'); dias int[];
  t text := ''; pct numeric := 0; sub numeric := 0;
begin
  if not sou_orcamentista() then raise exception 'Você não tem permissão para fazer orçamentos.' using errcode = '42501'; end if;
  if jsonb_typeof(p->'itens') is distinct from 'array' or jsonb_array_length(p->'itens') = 0 then raise exception 'Coloque pelo menos um item no orçamento.'; end if;
  if sit = 'nao_concluido' and mot is null then raise exception 'Escolha o motivo de o orçamento não ter sido fechado.'; end if;
  if sit = 'concluido' and nullif(p->>'id', '') is null then sit := 'aberto'; end if;
  if forma not in ('a_combinar', 'pix', 'boleto') then forma := 'a_combinar'; end if;
  if forma = 'boleto' then
    dias := (select array_agg(distinct x::int order by x::int) from jsonb_array_elements_text(coalesce(p->'boleto_dias', '[]')) x);
    if dias is null then raise exception 'Escolha os dias das parcelas do boleto.'; end if;
  end if;
  if nullif(p->>'prospect_id', '') is not null then select * into pr from prospects where id = (p->>'prospect_id')::uuid; end if;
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
    vendedor_contato = nullif(left(trim(coalesce(p->>'vendedor_contato', '')), 120), '')
   where id = o.id returning * into o;
  for it in select * from jsonb_array_elements(p->'itens') loop
    n := n + 1;
    if length(trim(coalesce(it->>'descricao', ''))) < 1 then raise exception 'Escolha o produto do item %.', n; end if;
    if coalesce((it->>'quantidade')::int, 0) < 1 then raise exception 'Informe a quantidade do item %.', n; end if;
    insert into orcamento_itens (orcamento_id, ordem, produto_id, descricao, codigo, quantidade, preco_unit)
    values (o.id, n, case when coalesce(it->>'produto_id', '') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' and exists (select 1 from produtos where id = (it->>'produto_id')::uuid) then (it->>'produto_id')::uuid end,
            trim(it->>'descricao'), nullif(trim(coalesce(it->>'codigo', '')), ''), (it->>'quantidade')::int, round(coalesce((it->>'preco_unit')::numeric, 0), 2));
  end loop;
  -- desconto do PIX: 5% sobre o subtotal dos itens (o frete não entra). Só com PIX. O app manda desconto_pct;
  -- orçamento antigo com PIX e sem desconto continua sem desconto até a condição ser trocada e salva de novo.
  if forma = 'pix' and coalesce(nullif(p->>'desconto_pct', '')::numeric, 0) > 0 then pct := 5; end if;
  select coalesce(sum(quantidade * preco_unit), 0) into sub from orcamento_itens where orcamento_id = o.id;
  update orcamentos set subtotal = round(sub, 2), desconto_pct = pct, desconto_valor = round(sub * pct / 100, 2),
         total = round(sub, 2) - round(sub * pct / 100, 2)
   where id = o.id;
  return jsonb_build_object('id', o.id, 'numero', o.numero);
end $$;
revoke all on function salvar_orcamento(jsonb) from public, anon;
grant execute on function salvar_orcamento(jsonb) to authenticated;

-- 4. FECHAR O ORÇAMENTO: o pedido leva o desconto do PIX
create or replace function fechar_orcamento(p_id uuid, p jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare o orcamentos; pr prospects; ped pedidos; forma text := coalesce(nullif(p->>'forma_pagamento', ''), ''); dias int[];
begin
  select * into o from orcamentos where id = p_id for update;
  if o.id is null then raise exception 'Orçamento não encontrado.'; end if;
  if not (sou_admin() or (sou_orcamentista() and o.vendedor_id = auth.uid())) then raise exception 'Só quem fez o orçamento ou a administração pode fechá-lo.' using errcode = '42501'; end if;
  if o.pedido_id is not null then raise exception 'Este orçamento já foi fechado (pedido nº %).', (select numero from pedidos where id = o.pedido_id); end if;
  if not exists (select 1 from orcamento_itens where orcamento_id = o.id) then raise exception 'O orçamento não tem itens.'; end if;
  if exists (select 1 from orcamento_itens where orcamento_id = o.id and preco_unit <= 0) then raise exception 'Há item sem preço no orçamento. Coloque o preço antes de fechar.'; end if;
  if forma not in ('pix', 'boleto') then raise exception 'Escolha a forma de pagamento: PIX ou boleto parcelado.'; end if;
  if forma = 'boleto' then
    dias := (select array_agg(distinct x::int order by x::int) from jsonb_array_elements_text(coalesce(p->'boleto_dias', '[]')) x);
    if dias is null or cardinality(dias) > 12 or not dias <@ array[1, 2, 3, 4, 5, 15, 28, 30, 45, 60, 75, 90] then raise exception 'Escolha os dias das parcelas do boleto.'; end if;
  end if;
  if o.prospect_id is not null then select * into pr from prospects where id = o.prospect_id; end if;
  perform set_config('jcn.desconto_orcamento', 'sim', true);
  insert into pedidos (origem, vendedor_id, cliente_nome, cliente_doc, cliente_cidade, cliente_telefone, cliente_email, observacoes, forma_pagamento, boleto_dias, orcamento_id, desconto_pct)
  values ('interno', o.vendedor_id, coalesce(o.cliente_nome, pr.loja), o.cliente_doc, coalesce(o.cliente_cidade, case when pr.id is not null then pr.cidade || '/' || pr.uf end),
          coalesce(o.cliente_telefone, pr.telefone), coalesce(o.cliente_email, pr.email),
          left('Orçamento nº ' || o.numero || case when o.prazo_entrega is not null then E'\nPrazo de entrega: ' || o.prazo_entrega else '' end
               || case when o.frete is not null then E'\nFrete: ' || o.frete else '' end || case when o.obs is not null then E'\n' || o.obs else '' end, 2000),
          forma::forma_pagamento, dias, o.id,
          case when forma = 'pix' and o.forma_pagamento = 'pix' and o.desconto_pct > 0 then 5 else 0 end)
  returning * into ped;
  perform set_config('jcn.desconto_orcamento', '', true);
  perform set_config('jcn.orcamento_preco', 'sim', true);
  insert into itens_pedido (pedido_id, produto_id, codigo, descricao, quantidade, preco_unit)
  select ped.id, i.produto_id, i.codigo, i.descricao, i.quantidade, i.preco_unit from orcamento_itens i where i.orcamento_id = o.id order by i.ordem;
  perform set_config('jcn.orcamento_preco', '', true);
  perform set_config('jcn.fechando_orcamento', 'sim', true);
  update orcamentos set situacao = 'concluido', pedido_id = ped.id, fechado_em = now(), forma_pagamento = forma, boleto_dias = dias where id = o.id;
  perform set_config('jcn.fechando_orcamento', '', true);
  return jsonb_build_object('pedido_id', ped.id, 'numero', ped.numero);
end $$;
revoke all on function fechar_orcamento(uuid, jsonb) from public, anon;
grant execute on function fechar_orcamento(uuid, jsonb) to authenticated;

-- 5. CONFERÊNCIA: deve mostrar 5 colunas
select count(*) as colunas from information_schema.columns
 where (table_name = 'orcamentos' and column_name in ('desconto_pct', 'desconto_valor', 'subtotal', 'total')) or (table_name = 'pedidos' and column_name = 'desconto_pct');
