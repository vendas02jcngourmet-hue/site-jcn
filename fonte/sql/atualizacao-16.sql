-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 16 DO BANCO: CADASTROS EM MAIÚSCULAS
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez.
--  * Clientes (possíveis clientes): nome da loja, comprador e cidade sempre em maiúsculas; e-mail em minúsculas.
--  * Usuários: nome, empresa, cidade e contato em maiúsculas; e-mail em minúsculas.
--  * Não mexe em IDs, CPF/CNPJ, telefone, login, senha nem permissões. Só vale ao gravar (cadastro novo ou alterado).
--  * Os cadastros que já existiam foram convertidos em 17/12/2026, com cópia em copias.prospects_antes_maiusculas_2026_12_17
--    e copias.perfis_antes_maiusculas_2026_12_17 (para desfazer, se precisar).
-- =====================================================================
create or replace function maiusculas_prospect() returns trigger
language plpgsql set search_path = public, pg_temp as $$
begin
  new.loja := upper(new.loja); new.comprador := upper(new.comprador); new.cidade := upper(new.cidade);
  new.uf := upper(new.uf); new.email := lower(new.email);
  return new;
end $$;
create or replace function maiusculas_perfil() returns trigger
language plpgsql set search_path = public, pg_temp as $$
begin
  new.nome := upper(new.nome); new.empresa := upper(new.empresa); new.cidade := upper(new.cidade); new.contato := upper(new.contato);
  new.email := lower(new.email);
  return new;
end $$;
do $$ begin
  if not exists (select 1 from pg_trigger where tgname = 'prospects_maiusculas' and tgrelid = 'prospects'::regclass) then
    create trigger prospects_maiusculas before insert or update on prospects for each row execute function maiusculas_prospect(); end if;
  if not exists (select 1 from pg_trigger where tgname = 'perfis_maiusculas' and tgrelid = 'perfis'::regclass) then
    create trigger perfis_maiusculas before insert or update on perfis for each row execute function maiusculas_perfil(); end if;
end $$;
select count(*) as gatilhos from pg_trigger where tgname in ('prospects_maiusculas', 'perfis_maiusculas');
