-- produtos cadastrados pela tela depois da instalação e que a atualização 28 (tabela E-commerce) exige
with n as (insert into produtos (categoria_id, nome, codigo, ordem) select categoria_id, 'Fogão camping aço carbono', 'F01BCAN', 999 from produtos where codigo = 'P-30' and not exists (select 1 from produtos where codigo = 'F01BCAN') returning id)
insert into precos (produto_id, valor) select id, 63.16 from n on conflict (produto_id) do update set valor = excluded.valor;
