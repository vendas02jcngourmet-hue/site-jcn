-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 25 DO BANCO: "NÃO ATENDEU" EXIGE NOVA DATA DE RETORNO
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa da atualização 23
-- (se a 23 for rodada de novo, rode esta em seguida).
--  * Ligação com resultado "Não atendeu" só grava com o dia do retorno, para a loja não sair da lista e ficar esquecida.
--  * Vale para as ligações novas. Não muda nenhuma loja nem ligação que já existe.
-- =====================================================================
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
  if p->>'resultado' = 'nao_atendeu' and nullif(p->>'retornar_em', '') is null then raise exception 'Não atendeu: informe o dia e a hora para ligar de novo.'; end if;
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
revoke all on function registrar_ligacao(jsonb) from public, anon;
grant execute on function registrar_ligacao(jsonb) to authenticated;
