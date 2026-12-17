-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 13 DO BANCO: ACRÉSCIMO POR REGIÃO (ESTADO)
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 1 a 12.
--  * Cada produto continua com um preço só (a tabela JCN, "Padrão"). Cada região tem a sua % a mais
--    (ou a menos) e os estados que fazem parte dela.
--  * No orçamento, o preço sugerido é a tabela + a % da região do estado do cliente. Em "Catálogo e preços"
--    o vendedor escolhe a região para ver os preços dela.
--  * Região sem estado (ex.: Colaborador) aparece só para escolher no catálogo.
--  * Só a administração altera as regiões. Vendedores e representantes leem.
-- =====================================================================

create table if not exists regioes_preco (
  id             uuid primary key default gen_random_uuid(),
  nome           text not null check (length(trim(nome)) between 1 and 60),
  percentual     numeric(6,2) not null default 0 check (percentual between -90 and 500),
  ufs            text[] not null default '{}',
  ordem          int not null default 0,
  atualizado_em  timestamptz not null default now()
);

-- os estados ficam em maiúsculas, sem repetir, e cada estado só pode estar em uma região
create or replace function conferir_regiao_preco() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare u text; outra text;
begin
  new.nome := trim(new.nome);
  new.ufs := coalesce((select array_agg(distinct upper(trim(x)) order by upper(trim(x))) from unnest(new.ufs) x where trim(x) <> ''), '{}');
  foreach u in array new.ufs loop
    if u !~ '^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$' then
      raise exception '"%" não é um estado. Use a sigla, como SP ou MG.', u;
    end if;
    select r.nome into outra from regioes_preco r where r.id <> new.id and u = any (r.ufs) limit 1;
    if outra is not null then raise exception 'O estado % já está na região "%".', u, outra; end if;
  end loop;
  new.atualizado_em := now();
  return new;
end $$;
drop trigger if exists regioes_preco_conferir on regioes_preco;
create trigger regioes_preco_conferir before insert or update on regioes_preco for each row execute function conferir_regiao_preco();

alter table regioes_preco enable row level security;
drop policy if exists regioes_preco_ver on regioes_preco;
create policy regioes_preco_ver on regioes_preco for select to authenticated using (sou_interno());
drop policy if exists regioes_preco_admin on regioes_preco;
create policy regioes_preco_admin on regioes_preco for all to authenticated using (sou_admin()) with check (sou_admin());
revoke all on regioes_preco from anon;
grant select, insert, update, delete on regioes_preco to authenticated;

-- % da região de um estado (0 quando o estado não está em nenhuma região)
create or replace function acrescimo_uf(p_uf text) returns numeric
language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce((select r.percentual from regioes_preco r where upper(trim(coalesce(p_uf, ''))) = any (r.ufs) limit 1), 0)
$$;
revoke all on function acrescimo_uf(text) from public, anon;
grant execute on function acrescimo_uf(text) to authenticated;

-- regiões da Tabela de Preço JCN 2026 (só na primeira vez; depois quem manda é a tela da administração)
insert into regioes_preco (nome, percentual, ufs, ordem)
select * from (values
  ('Sudeste - SP', 6, array['SP'], 1),
  ('Sudeste - MG, RJ e ES', 12, array['MG', 'RJ', 'ES'], 2),
  ('Sul', 12, array['PR', 'SC', 'RS'], 3),
  ('Centro-Oeste', 16, array['GO', 'MT', 'MS', 'DF'], 4),
  ('Nordeste', 22, array['AL', 'BA', 'CE', 'MA', 'PB', 'PE', 'PI', 'RN', 'SE'], 5),
  ('Norte', 22, array['AC', 'AP', 'AM', 'PA', 'RO', 'RR', 'TO'], 6),
  ('Colaborador', -5, array[]::text[], 7)
) v(nome, percentual, ufs, ordem)
where not exists (select 1 from regioes_preco);
