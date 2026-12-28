-- Cópia do que já está no banco do site e não tem arquivo em sql/: nome, contato e cidade do cliente em maiúsculas nos orçamentos e pedidos.
create or replace function maiusculas_cliente_orcamento() returns trigger language plpgsql set search_path = public, pg_temp as $$
begin
  new.cliente_nome := upper(new.cliente_nome); new.cliente_contato := upper(new.cliente_contato);
  new.cliente_cidade := upper(new.cliente_cidade); new.cliente_email := lower(new.cliente_email);
  return new;
end $$;
create or replace function maiusculas_cliente_pedido() returns trigger language plpgsql set search_path = public, pg_temp as $$
begin
  new.cliente_nome := upper(new.cliente_nome); new.cliente_cidade := upper(new.cliente_cidade); new.cliente_email := lower(new.cliente_email);
  return new;
end $$;
create or replace trigger orcamentos_maiusculas before insert or update on orcamentos for each row execute function maiusculas_cliente_orcamento();
create or replace trigger pedidos_maiusculas before insert or update on pedidos for each row execute function maiusculas_cliente_pedido();
