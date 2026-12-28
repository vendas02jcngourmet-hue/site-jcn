-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 26 DO BANCO: FECHAR O ORÇAMENTO NÃO GERA PEDIDO
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 11, 15 e 23
-- (se a 11 ou a 15 for rodada de novo, rode esta em seguida).
--  * "Fechar orçamento" só marca como Fechado: não cria pedido e nada vai para o financeiro.
--  * Fica registrado quem fechou, quando, o valor total e a forma de pagamento (tabela orcamento_historico).
--  * A condição do fechamento passa a ser a do orçamento (e do PDF): PIX leva os 5%; boleto não tem desconto.
--    Orçamento que já estava em PIX sem o desconto gravado fecha com o total que tinha.
--  * Fechado, o orçamento e os itens não mudam mais. Só a administração reabre, e fica registrado quem reabriu e quando.
--  * Não altera nem apaga nenhum orçamento, pedido ou parcela que já existe.
-- Para voltar a gerar pedido no fechamento: a função fechar_orcamento da atualização 15.
-- =====================================================================
create table if not exists orcamento_historico (
  id              bigint generated always as identity primary key,
  orcamento_id    uuid not null references orcamentos (id) on delete cascade,
  acao            text not null check (acao in ('fechado', 'reaberto')),
  por             uuid references perfis (id) on delete set null,
  por_nome        text,
  em              timestamptz not null default now(),
  forma_pagamento text,
  boleto_dias     int[],
  desconto_pct    numeric(5, 2),
  total           numeric(12, 2)
);
create index if not exists orcamento_historico_orc on orcamento_historico (orcamento_id, em);
alter table orcamento_historico enable row level security;
-- só leitura para quem vê o orçamento; quem grava são as funções abaixo
revoke all on orcamento_historico from public, anon, authenticated;
grant select on orcamento_historico to authenticated;
drop policy if exists orcamento_historico_ver on orcamento_historico;
create policy orcamento_historico_ver on orcamento_historico for select to authenticated using (posso_mexer_orcamento(orcamento_id));

-- orçamento: fechar e reabrir só pelas funções; fechado não muda para ninguém (a administração reabre antes)
create or replace function preparar_orcamento() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare livres text[] := array['atualizado_em', 'regiao_id', 'ligacao_id', 'wpp_enviado_em', 'wpp_enviado_por', 'wpp_conversa_id'];
begin
  new.atualizado_em := now();
  if not sou_admin() then
    if tg_op = 'INSERT' then new.vendedor_id := auth.uid(); new.criado_em := now();
    else new.vendedor_id := old.vendedor_id; new.criado_em := old.criado_em; new.prospect_id := old.prospect_id; new.ligacao_id := case when new.ligacao_id is null then null else old.ligacao_id end; end if;
  end if;
  if tg_op = 'INSERT' then
    new.pedido_id := null; new.fechado_em := null;
    if new.situacao = 'concluido' then new.situacao := 'aberto'; end if;
  elsif coalesce(current_setting('jcn.fechando_orcamento', true), '') <> 'sim' then
    new.pedido_id := old.pedido_id; new.fechado_em := old.fechado_em;
    if old.situacao = 'concluido' then
      -- segue livre só o que não é do orçamento em si: a marca de PDF enviado pelo WhatsApp e o vínculo desfeito quando a ligação ou a tabela é apagada
      if (to_jsonb(new) - livres) is distinct from (to_jsonb(old) - livres)
         or (new.regiao_id is not null and new.regiao_id is distinct from old.regiao_id)
         or (new.ligacao_id is not null and new.ligacao_id is distinct from old.ligacao_id) then
        raise exception 'Este orçamento já foi fechado e não muda mais. Para corrigir, a administração precisa reabrir.';
      end if;
    elsif new.situacao = 'concluido' then
      raise exception 'Use o botão "Fechar orçamento" para fechar.';
    end if;
  end if;
  if new.situacao <> 'nao_concluido' then new.motivo := null; new.motivo_detalhe := null; end if;
  return new;
end $$;

-- itens de orçamento fechado também não mudam
create or replace function travar_itens_orcamento() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if exists (select 1 from orcamentos where situacao = 'concluido'
              and id in (case when tg_op <> 'INSERT' then old.orcamento_id end, case when tg_op <> 'DELETE' then new.orcamento_id end)) then
    -- produto apagado do cadastro: o item fica, só perde a ligação com ele
    if not (tg_op = 'UPDATE' and new.produto_id is null and (to_jsonb(new) - 'produto_id') = (to_jsonb(old) - 'produto_id')) then
      raise exception 'Este orçamento já foi fechado e não muda mais. Para corrigir, a administração precisa reabrir.';
    end if;
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end $$;
revoke all on function travar_itens_orcamento() from public, anon, authenticated;
drop trigger if exists orcamento_itens_travar on orcamento_itens;
create trigger orcamento_itens_travar before insert or update or delete on orcamento_itens for each row execute function travar_itens_orcamento();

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
  if forma = 'boleto' then
    dias := (select array_agg(distinct x::int order by x::int) from jsonb_array_elements_text(coalesce(p->'boleto_dias', '[]')) x);
    if dias is null or cardinality(dias) > 12 or not dias <@ array[1, 2, 3, 4, 5, 15, 28, 30, 45, 60, 75, 90] then raise exception 'Escolha os dias das parcelas do boleto.'; end if;
  elsif o.forma_pagamento <> 'pix' or o.desconto_pct > 0 then pct := 5;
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

create or replace function reabrir_orcamento(p_id uuid) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare o orcamentos;
begin
  if not sou_admin() then raise exception 'Só a administração pode reabrir um orçamento fechado.' using errcode = '42501'; end if;
  select * into o from orcamentos where id = p_id for update;
  if o.id is null then raise exception 'Orçamento não encontrado.'; end if;
  if o.situacao <> 'concluido' then raise exception 'Este orçamento não está fechado.'; end if;
  if o.pedido_id is not null then raise exception 'Este orçamento virou pedido. Apague o pedido para ele voltar a ficar em aberto.'; end if;
  perform set_config('jcn.fechando_orcamento', 'sim', true);
  update orcamentos set situacao = 'aberto', fechado_em = null where id = o.id;
  perform set_config('jcn.fechando_orcamento', '', true);
  insert into orcamento_historico (orcamento_id, acao, por, por_nome, forma_pagamento, boleto_dias, desconto_pct, total)
  values (o.id, 'reaberto', auth.uid(), (select nome from perfis where id = auth.uid()), o.forma_pagamento, o.boleto_dias, o.desconto_pct, o.total);
  return jsonb_build_object('id', o.id, 'numero', o.numero);
end $$;
revoke all on function reabrir_orcamento(uuid) from public, anon;
grant execute on function reabrir_orcamento(uuid) to authenticated;
