-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 23 DO BANCO: LIGAÇÕES E POSSÍVEIS CLIENTES POR REGIÃO DA VENDEDORA
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 1 a 22.
--  * Cada loja tem a vendedora da região (prospects.vendedora_id), pela UF e, em SP, pelo DDD do telefone.
--    Elaine: SP 11, 12, 16, 17 e 19, PR e RJ. Cidinha: SP 13, 14, 15 e 18, MG e ES. Mariana: os outros estados e a Tambasa.
--  * A vendedora vê só as lojas e os retornos da região dela, com o histórico inteiro dessas lojas (quem ligou e o que foi dito).
--    A administração vê tudo. Vendedor que não tem região nesta lista continua vendo como antes.
--  * Ligação para loja de outra região: fica no nome de quem registrou e o retorno vai para a vendedora da região.
--  * SP com DDD que não é de SP fica sem região (vendedora_id nulo): só a administração e quem registrou veem.
--  * Não apaga nada. As regras ficam em vendas_regioes e vendas_clientes_fixos; mudou a regra, as lojas são separadas de novo.
-- =====================================================================

-- 1. AS REGRAS
create table if not exists vendas_regioes (
  uf          text not null check (uf ~ '^[A-Z]{2}$'),
  ddd         text not null default '' check (ddd ~ '^([1-9][0-9])?$'),      -- vazio = o estado inteiro
  vendedor_id uuid not null references perfis (id) on delete cascade,
  primary key (uf, ddd)
);
create table if not exists vendas_clientes_fixos (                           -- cliente que fica com uma vendedora em qualquer estado
  trecho      text primary key check (length(trim(trecho)) >= 4),            -- parte do nome da loja
  vendedor_id uuid not null references perfis (id) on delete cascade
);
alter table vendas_regioes enable row level security;
alter table vendas_clientes_fixos enable row level security;
drop policy if exists vendas_regioes_ver on vendas_regioes;     create policy vendas_regioes_ver on vendas_regioes for select to authenticated using (sou_vendas());
drop policy if exists vendas_regioes_admin on vendas_regioes;   create policy vendas_regioes_admin on vendas_regioes for all to authenticated using (sou_admin()) with check (sou_admin());
drop policy if exists vendas_fixos_ver on vendas_clientes_fixos;   create policy vendas_fixos_ver on vendas_clientes_fixos for select to authenticated using (sou_vendas());
drop policy if exists vendas_fixos_admin on vendas_clientes_fixos; create policy vendas_fixos_admin on vendas_clientes_fixos for all to authenticated using (sou_admin()) with check (sou_admin());
revoke all on vendas_regioes, vendas_clientes_fixos from anon;
grant select, insert, update, delete on vendas_regioes, vendas_clientes_fixos to authenticated;

drop trigger if exists vendas_regioes_separar on vendas_regioes;             -- voltam no passo 2, depois de separar as lojas que já existem
drop trigger if exists vendas_fixos_separar on vendas_clientes_fixos;
insert into vendas_regioes (uf, ddd, vendedor_id)
select r.uf, r.ddd, v.id
  from (values ('ELAINE', 'SP', '11'), ('ELAINE', 'SP', '12'), ('ELAINE', 'SP', '16'), ('ELAINE', 'SP', '17'), ('ELAINE', 'SP', '19'), ('ELAINE', 'PR', ''), ('ELAINE', 'RJ', ''),
               ('CIDINHA', 'SP', '13'), ('CIDINHA', 'SP', '14'), ('CIDINHA', 'SP', '15'), ('CIDINHA', 'SP', '18'), ('CIDINHA', 'MG', ''), ('CIDINHA', 'ES', ''),
               ('MARIANA', 'AC', ''), ('MARIANA', 'AM', ''), ('MARIANA', 'AP', ''), ('MARIANA', 'PA', ''), ('MARIANA', 'RO', ''), ('MARIANA', 'RR', ''), ('MARIANA', 'TO', ''),
               ('MARIANA', 'AL', ''), ('MARIANA', 'BA', ''), ('MARIANA', 'CE', ''), ('MARIANA', 'MA', ''), ('MARIANA', 'PB', ''), ('MARIANA', 'PE', ''), ('MARIANA', 'PI', ''), ('MARIANA', 'RN', ''), ('MARIANA', 'SE', ''),
               ('MARIANA', 'RS', ''), ('MARIANA', 'SC', ''), ('MARIANA', 'MT', ''), ('MARIANA', 'MS', ''), ('MARIANA', 'GO', ''), ('MARIANA', 'DF', '')) r (nome, uf, ddd)
  join lateral (select id from perfis where ativo and papel::text = 'vendedor' and upper(nome) like r.nome || '%' order by criado_em limit 1) v on true
on conflict (uf, ddd) do nothing;
insert into vendas_clientes_fixos (trecho, vendedor_id)
select 'TAMBASA', id from perfis where ativo and papel::text = 'vendedor' and upper(nome) like 'MARIANA%' order by criado_em limit 1
on conflict (trecho) do nothing;

-- 2. DE QUEM É A LOJA
create or replace function vendedora_da_loja(p_loja text, p_uf text, p_telefone text) returns uuid
language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce(
    (select f.vendedor_id from vendas_clientes_fixos f join perfis v on v.id = f.vendedor_id where position(upper(trim(f.trecho)) in upper(p_loja)) > 0 order by length(f.trecho) desc limit 1),
    (select r.vendedor_id from vendas_regioes r join perfis v on v.id = r.vendedor_id where r.uf = upper(p_uf) and r.ddd in ('', left(p_telefone, 2)) order by r.ddd desc limit 1))
$$;
alter table prospects add column if not exists vendedora_id uuid references perfis (id) on delete set null;
create index if not exists prospects_vendedora_idx on prospects (vendedora_id);

create or replace function por_vendedora_da_loja() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin new.vendedora_id := vendedora_da_loja(new.loja, new.uf, new.telefone); return new; end $$;

-- separa as lojas que já existem, sem mexer em mais nada delas (nem na data de atualização)
alter table prospects disable trigger user;
update prospects set vendedora_id = vendedora_da_loja(loja, uf, telefone) where vendedora_id is distinct from vendedora_da_loja(loja, uf, telefone);
alter table prospects enable trigger user;
drop trigger if exists prospects_vendedora on prospects;
create trigger prospects_vendedora before insert or update on prospects for each row execute function por_vendedora_da_loja();

create or replace function separar_lojas_por_regiao() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  update prospects set vendedora_id = null where vendedora_id is distinct from vendedora_da_loja(loja, uf, telefone);      -- o gatilho acima põe a vendedora certa
  return null;
end $$;
create trigger vendas_regioes_separar after insert or update or delete on vendas_regioes for each statement execute function separar_lojas_por_regiao();
create trigger vendas_fixos_separar after insert or update or delete on vendas_clientes_fixos for each statement execute function separar_lojas_por_regiao();

-- 3. QUEM VÊ O QUÊ
create or replace function tenho_regiao() returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from vendas_regioes where vendedor_id = auth.uid()) or exists (select 1 from vendas_clientes_fixos where vendedor_id = auth.uid())
$$;
create or replace function ja_liguei(p_loja uuid) returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from ligacoes where prospect_id = p_loja and vendedor_id = auth.uid())
$$;
create or replace function loja_da_minha_regiao(p_loja uuid) returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from prospects where id = p_loja and vendedora_id = auth.uid())
$$;
create or replace function pode_ver_loja(p_loja uuid) returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select sou_admin() or (sou_vendas() and exists (select 1 from prospects p where p.id = p_loja
    and (p.vendedora_id = auth.uid() or not tenho_regiao() or (p.vendedora_id is null and (p.criado_por = auth.uid() or ja_liguei(p.id))))))
$$;
drop policy if exists prospects_ver on prospects;
create policy prospects_ver on prospects for select to authenticated using ((select sou_admin()) or ((select sou_vendas())
  and (vendedora_id = (select auth.uid()) or not (select tenho_regiao()) or (vendedora_id is null and (criado_por = (select auth.uid()) or ja_liguei(id))))));
drop policy if exists prospects_editar on prospects;
create policy prospects_editar on prospects for update to authenticated using ((select sou_admin()) or ((select sou_vendas())
  and (vendedora_id = (select auth.uid()) or not (select tenho_regiao()) or (vendedora_id is null and (criado_por = (select auth.uid()) or ja_liguei(id)))))) with check (sou_vendas());
-- ligações: as próprias e as das lojas da região (para a dona do retorno ler o que foi conversado e quem registrou)
drop policy if exists ligacoes_ver on ligacoes;
create policy ligacoes_ver on ligacoes for select to authenticated using ((select sou_admin()) or ((select sou_vendas()) and (vendedor_id = (select auth.uid()) or loja_da_minha_regiao(prospect_id))));

-- lojas de outra região em que a pessoa já ligou ou fez orçamento: só o necessário para as listas "minhas ligações" e "meus orçamentos"
create or replace function lojas_de_outra_regiao() returns table (id uuid, loja text, comprador text, telefone text, cidade text, uf text, vendedora_id uuid)
language sql stable security definer set search_path = public, pg_temp as $$
  select p.id, p.loja, p.comprador, p.telefone, p.cidade, p.uf, p.vendedora_id from prospects p
   where sou_vendas() and not sou_admin() and not pode_ver_loja(p.id)
     and (ja_liguei(p.id) or exists (select 1 from orcamentos o where o.prospect_id = p.id and o.vendedor_id = auth.uid()))
$$;
create or replace function loja_do_orcamento(p_loja uuid) returns setof prospects
language sql stable security definer set search_path = public, pg_temp as $$
  select p.* from prospects p where p.id = p_loja and sou_vendas()
     and (pode_ver_loja(p.id) or ja_liguei(p.id) or exists (select 1 from orcamentos o where o.prospect_id = p.id and o.vendedor_id = auth.uid()))
$$;

-- 4. REGISTRAR A LIGAÇÃO: acha a loja pelo telefone mesmo que ela seja de outra região
create or replace function registrar_ligacao(p jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare tel text := regexp_replace(coalesce(p->>'telefone', ''), '\D', '', 'g'); pr prospects; lg ligacoes;
begin
  if not sou_vendas() then raise exception 'Você não tem permissão para registrar ligações.' using errcode = '42501'; end if;
  if tel ~ '^55[0-9]{10,11}$' then tel := substr(tel, 3); end if;
  if length(tel) not between 10 and 11 then raise exception 'Informe o telefone com DDD (10 ou 11 números).'; end if;
  if length(trim(coalesce(p->>'loja', ''))) < 2 then raise exception 'Informe o nome da loja.'; end if;
  if length(trim(coalesce(p->>'cidade', ''))) < 2 or coalesce(p->>'uf', '') !~ '^[A-Za-z]{2}$' then raise exception 'Informe a cidade e o estado.'; end if;
  if length(trim(coalesce(p->>'tratativa', ''))) < 1 then raise exception 'Escreva a tratativa da ligação.'; end if;
  select * into pr from prospects where telefone = tel;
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

-- a última ligação define a situação e o retorno; ligação de quem não é da região, sem retorno marcado, não apaga o retorno que a dona já tinha
create or replace function ao_registrar_ligacao() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare adm boolean := sou_admin();
begin
  update prospects p set situacao = new.resultado, ultima_ligacao = new.feita_em, atualizado_em = now(),
         proximo_contato = case when m.manter then p.proximo_contato else new.retornar_em end,
         proximo_hora = case when m.manter then p.proximo_hora when new.retornar_em is null then null else new.retornar_hora end
    from (select x.id, not adm and new.retornar_em is null and x.vendedora_id is not null and x.vendedora_id <> new.vendedor_id
                 and new.resultado not in ('cliente', 'sem_interesse', 'numero_errado') as manter from prospects x where x.id = new.prospect_id) m
   where p.id = m.id and (p.ultima_ligacao is null or p.ultima_ligacao <= new.feita_em);
  return null;
end $$;

-- 5. SALVAR A FICHA DA LOJA: se a cidade ou o telefone mudar de região, a loja passa para a outra vendedora
create or replace function salvar_prospect(p_id uuid, p jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare pr prospects;
begin
  if not pode_ver_loja(p_id) then raise exception 'Você não tem permissão para alterar este cadastro.' using errcode = '42501'; end if;
  update prospects set loja = trim(p->>'loja'), comprador = nullif(trim(coalesce(p->>'comprador', '')), ''), telefone = p->>'telefone', cidade = trim(p->>'cidade'), uf = upper(p->>'uf'),
         email = nullif(trim(coalesce(p->>'email', '')), ''), observacoes = nullif(trim(coalesce(p->>'observacoes', '')), ''),
         proximo_contato = nullif(p->>'proximo_contato', '')::date, proximo_hora = nullif(p->>'proximo_hora', '')::time
   where id = p_id returning * into pr;
  return jsonb_build_object('vendedora_id', pr.vendedora_id, 'vejo', pode_ver_loja(p_id));
end $$;

-- 6. ORÇAMENTO: igual ao da atualização 15, só acha a loja também quando ela é de outra região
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

revoke all on function vendedora_da_loja(text, text, text), por_vendedora_da_loja(), separar_lojas_por_regiao(), ao_registrar_ligacao() from public, anon, authenticated;
revoke all on function tenho_regiao(), ja_liguei(uuid), loja_da_minha_regiao(uuid), pode_ver_loja(uuid), lojas_de_outra_regiao(), loja_do_orcamento(uuid), registrar_ligacao(jsonb), salvar_prospect(uuid, jsonb), salvar_orcamento(jsonb) from public, anon;
grant execute on function tenho_regiao(), ja_liguei(uuid), loja_da_minha_regiao(uuid), pode_ver_loja(uuid), lojas_de_outra_regiao(), loja_do_orcamento(uuid), registrar_ligacao(jsonb), salvar_prospect(uuid, jsonb), salvar_orcamento(jsonb) to authenticated;

-- 7. CONFERÊNCIA: lojas por vendedora (vazio = sem região)
select coalesce(v.nome, 'SEM REGIÃO') as vendedora, count(*) as lojas from prospects p left join perfis v on v.id = p.vendedora_id group by 1 order by 1;
