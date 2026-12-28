-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 24 DO BANCO: SEM A EXCEÇÃO DA TAMBASA
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa da atualização 23
-- (se a 23 for rodada de novo, rode esta em seguida: a 23 recria a exceção).
--  * A Tambasa já é cliente. Sai a regra que a deixava com a Mariana em qualquer estado; vale só a região para todas as lojas.
--  * Não apaga nenhuma loja nem ligação.
-- =====================================================================
delete from vendas_clientes_fixos where trecho = 'TAMBASA';

-- CONFERÊNCIA: deve mostrar 0
select count(*) as excecoes from vendas_clientes_fixos;
