-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 17 DO BANCO: CLIENTE DO ORÇAMENTO E DO PEDIDO EM MAIÚSCULAS
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa da atualização 16.
--  * Orçamento: nome, contato e cidade do cliente em maiúsculas; e-mail em minúsculas.
--  * Pedido: nome e cidade do cliente em maiúsculas; e-mail em minúsculas.
--  * Não mexe em CPF/CNPJ, telefone, itens, valores nem vínculos. Só vale ao gravar.
--  * Os orçamentos que já existiam foram convertidos em 17/12/2026, com cópia em copias.orcamentos_antes_maiusculas_2026_12_17.
-- =====================================================================
create or replace function maiusculas_cliente_orcamento() returns trigger
language plpgsql set search_path = public, pg_temp as $$
begin
  new.cliente_nome := upper(new.cliente_nome); new.cliente_contato := upper(new.cliente_contato);
  new.cliente_cidade := upper(new.cliente_cidade); new.cliente_email := lower(new.cliente_email);
  return new;
end $$;
create or replace function maiusculas_cliente_pedido() returns trigger
language plpgsql set search_path = public, pg_temp as $$
begin
  new.cliente_nome := upper(new.cliente_nome); new.cliente_cidade := upper(new.cliente_cidade); new.cliente_email := lower(new.cliente_email);
  return new;
end $$;
do $$ begin
  if not exists (select 1 from pg_trigger where tgname = 'orcamentos_maiusculas' and tgrelid = 'orcamentos'::regclass) then
    create trigger orcamentos_maiusculas before insert or update on orcamentos for each row execute function maiusculas_cliente_orcamento(); end if;
  if not exists (select 1 from pg_trigger where tgname = 'pedidos_maiusculas' and tgrelid = 'pedidos'::regclass) then
    create trigger pedidos_maiusculas before insert or update on pedidos for each row execute function maiusculas_cliente_pedido(); end if;
end $$;
select count(*) as gatilhos from pg_trigger where tgname in ('orcamentos_maiusculas', 'pedidos_maiusculas');
