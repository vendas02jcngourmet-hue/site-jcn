-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 22 DO BANCO: RETORNO DE LIGAÇÃO SÓ DENTRO DO SITE
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 5 e 10.
--  * O retorno de ligação não vai mais para o Telegram (nem 15 minutos antes, nem na lista das 8h).
--    Ele continua na tela Ligações, em "Retornos para hoje e atrasados".
--  * Não apaga nada: ligações, lojas, dias e horas de retorno ficam como estão. Os lembretes que já estavam na fila
--    ficam guardados, marcados como "não enviado" (status_http = -1, a mesma marca do lembrete que passou da hora).
--  * Os outros avisos do Telegram (vendas, financeiro, RH, pagamento e WhatsApp) continuam iguais.
--  * Para voltar atrás: rode de novo o trecho 3 da atualização 10 (o gatilho) e a função tg_resumo dela.
-- =====================================================================

-- 1. LEMBRETE DE 15 MINUTOS: desliga o gatilho (a função fica guardada, sem uso)
drop trigger if exists tg_prospects_retorno on prospects;

-- 2. LEMBRETES QUE JÁ ESTAVAM NA FILA: não saem mais
update tg_fila set enviado_em = now(), status_http = -1 where enviado_em is null and chave like 'retorno:%';

-- 3. RESUMO DAS 8H: sem a lista de retornos (financeiro e RH iguais)
create or replace function tg_resumo() returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare hoje date := (now() at time zone 'America/Sao_Paulo')::date; t text; n int; s numeric;
begin
  select count(*), coalesce(sum(valor), 0) into n, s from parcelas_boleto where recebida_em is null and vencimento <= hoje;
  t := '☀️ <b>Financeiro hoje</b>' || E'\nParcelas vencendo hoje ou atrasadas: ' || n || ' (' || tg_brl(s) || ')'
    || E'\nPIX para conferir: ' || (select count(*) from pedidos where forma_pagamento = 'pix' and pix_status = 'em_analise')
    || E'\nBoletos para aprovar: ' || (select count(*) from pedidos where boleto_status = 'pendente');
  perform tg_avisar('financeiro', t);
  select count(*) into n from reunioes where status = 'agendada' and (inicio at time zone 'America/Sao_Paulo')::date = hoje;
  t := '☀️ <b>RH hoje</b>' || E'\nReuniões marcadas para hoje: ' || n || E'\nCurrículos ainda não lidos: ' || (select count(*) from candidaturas where visto_em is null);
  perform tg_avisar('rh', t);
end $$;
revoke all on function tg_resumo() from public, anon, authenticated;

-- 4. CONFERÊNCIA: deve mostrar 0 gatilho e 0 lembrete pendente
select (select count(*) from pg_trigger where tgname = 'tg_prospects_retorno') as gatilho,
       (select count(*) from tg_fila where enviado_em is null and chave like 'retorno:%') as pendentes;
