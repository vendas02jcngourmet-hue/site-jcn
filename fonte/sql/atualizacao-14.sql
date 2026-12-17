-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 14 DO BANCO: REGIÃO DO PREÇO GUARDADA NO ORÇAMENTO
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa da atualização 13.
--  * O orçamento guarda a região escolhida para os preços (ao abrir de novo, ela volta escolhida).
--  * Se a região for apagada, o orçamento fica sem região (os preços gravados não mudam).
-- =====================================================================
alter table orcamentos add column if not exists regiao_id uuid references regioes_preco (id) on delete set null;
