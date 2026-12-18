-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 17 DO BANCO: ATENDIMENTO PELO WHATSAPP (FASE 1)
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 1 a 16.
--  * Só ACRESCENTA: tabelas novas com o prefixo wpp_, três colunas novas em orcamentos, uma pasta privada
--    "whatsapp" e uma tarefa no relógio (jcn-whatsapp). Não apaga nem altera nenhum dado que já existe.
--  * Não mexe no "radar" (tabelas wa_*, funções wa-webhook e wa-dispatch): é outra coisa e continua como está.
--  * Usa somente a API oficial da Meta (WhatsApp Cloud API). O token e o segredo do aplicativo ficam nas
--    variáveis das funções do Supabase (Edge Functions > Secrets), nunca no banco aberto nem no navegador.
--  * O módulo nasce DESLIGADO (wpp_config.ativo = false): as vendedoras não veem o menu até a administração ligar.
--
-- Quem vê o quê (as mesmas regras na tela e aqui no banco):
--  * Administradores: todas as conversas, Recepção, transferências, configurações e relatório.
--  * Vendedoras: só as conversas atribuídas a elas, ou liberadas para o departamento delas sem responsável.
--  * RH, financeiro, representantes e lojas de e-commerce: nada.
-- =====================================================================

-- 1. QUEM PODE O QUÊ
create or replace function wpp_admin() returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce(meu_papel()::text = 'admin', false)
$$;

-- 2. CONFIGURAÇÃO E NÚMERO
create table if not exists wpp_contas (
  id               uuid primary key default gen_random_uuid(),
  nome             text not null default 'JCN Gourmet' check (length(nome) <= 80),
  phone_number_id  text unique check (phone_number_id ~ '^[0-9]{5,30}$'),     -- identificador do número na Meta (não é segredo)
  waba_id          text check (waba_id ~ '^[0-9]{5,30}$'),                    -- conta do WhatsApp Business na Meta
  numero_exibicao  text check (length(numero_exibicao) <= 30),               -- ex.: +55 17 3522-3666
  teste            boolean not null default true,                             -- número de teste da Meta
  ativo            boolean not null default true,
  criado_em        timestamptz not null default now()
);

create table if not exists wpp_departamentos (
  id      uuid primary key default gen_random_uuid(),
  chave   text not null unique check (chave ~ '^[a-z_]{2,30}$'),
  nome    text not null check (length(trim(nome)) between 2 and 60),
  ordem   int not null default 0,
  ativo   boolean not null default true
);
create table if not exists wpp_departamento_membros (
  departamento_id  uuid not null references wpp_departamentos (id) on delete cascade,
  perfil_id        uuid not null references perfis (id) on delete cascade,
  primary key (departamento_id, perfil_id)
);

create table if not exists wpp_config (
  id                     int primary key default 1 check (id = 1),
  ativo                  boolean not null default false,                       -- chave geral do módulo
  conta_id               uuid references wpp_contas (id) on delete set null,
  recepcao_perfil_id     uuid references perfis (id) on delete set null,       -- quem recebe as conversas novas (David)
  alerta_perfil_id       uuid references perfis (id) on delete set null,       -- quem é avisada se ninguém assumir (Katia)
  alerta_minutos         int not null default 10 check (alerta_minutos between 1 and 1440),
  horario                jsonb not null default '{"1":["08:00","18:00"],"2":["08:00","18:00"],"3":["08:00","18:00"],"4":["08:00","18:00"],"5":["08:00","18:00"]}',
  msg_boas_vindas        text not null default 'Olá! Aqui é a JCN Gourmet, fábrica de fogões em Catanduva/SP. Obrigado por chamar! 😊

Para agilizar, mande por favor:
• seu nome
• empresa
• cidade/UF
• o que você procura' check (length(msg_boas_vindas) <= 1000),
  msg_menu               text not null default 'Ou escolha uma opção abaixo:' check (length(msg_menu) <= 1000),
  msg_fora_horario       text not null default 'Nosso horário de atendimento é de segunda a sexta, das 8h às 18h. Sua mensagem ficou registrada e respondemos assim que abrirmos.' check (length(msg_fora_horario) <= 1000),
  auto_resposta          boolean not null default true,                         -- boas-vindas, opções e aviso de horário
  atualizado_em          timestamptz not null default now(),
  atualizado_por         uuid references perfis (id) on delete set null,
  check (jsonb_typeof(horario) = 'object')
);
insert into wpp_config (id) values (1) on conflict do nothing;

-- departamentos de saída (a administração ajusta os membros na tela de Configurações)
insert into wpp_departamentos (chave, nome, ordem) values
  ('recepcao', 'Recepção', 0), ('vendas', 'Vendas', 1), ('pedidos', 'Pedido e entrega', 2), ('financeiro', 'Financeiro', 3), ('assistencia', 'Assistência', 4)
on conflict (chave) do nothing;
-- primeira instalação: Recepção = administradores; Vendas = vendedoras; recepção com o David e alerta para a Katia
insert into wpp_departamento_membros (departamento_id, perfil_id)
select d.id, p.id from wpp_departamentos d join perfis p on p.ativo and ((d.chave = 'recepcao' and p.papel::text = 'admin') or (d.chave = 'vendas' and p.papel::text = 'vendedor'))
 where not exists (select 1 from wpp_departamento_membros)
on conflict do nothing;
update wpp_config set recepcao_perfil_id = (select id from perfis where papel::text = 'admin' and ativo and nome ilike '%DAVID%' order by criado_em limit 1)
 where id = 1 and recepcao_perfil_id is null;
update wpp_config set alerta_perfil_id = (select id from perfis where papel::text = 'admin' and ativo and nome ilike '%KATIA%' order by criado_em limit 1)
 where id = 1 and alerta_perfil_id is null;

create or replace function wpp_ligado() returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce((select ativo from wpp_config where id = 1), false)
$$;
-- quem entra no menu WhatsApp: administradores sempre (para configurar), vendedoras com o módulo ligado
create or replace function wpp_acesso() returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select wpp_admin() or (coalesce(meu_papel()::text = 'vendedor', false) and wpp_ligado())
$$;

-- 3. CONTATOS (ligados aos possíveis clientes pelo telefone)
create table if not exists wpp_contatos (
  id              uuid primary key default gen_random_uuid(),
  wa_id           text not null unique check (wa_id ~ '^[0-9]{8,15}$'),     -- como a Meta identifica o cliente
  telefone        text not null check (telefone ~ '^[0-9]{10,15}$'),        -- normalizado com DDI 55 (celular com o 9)
  nome_perfil     text check (length(nome_perfil) <= 120),                  -- nome que o cliente usa no WhatsApp
  nome            text check (length(nome) <= 160),
  empresa         text check (length(empresa) <= 160),
  cidade          text check (length(cidade) <= 80),
  uf              text check (uf ~ '^[A-Z]{2}$'),
  email           text check (length(email) <= 160),
  prospect_id     uuid references prospects (id) on delete set null,
  criado_em       timestamptz not null default now(),
  atualizado_em   timestamptz not null default now()
);
create index if not exists wpp_contatos_tel on wpp_contatos (telefone);
create index if not exists wpp_contatos_prospect on wpp_contatos (prospect_id);
-- cadastro em maiúsculas (e-mail em minúsculas), como os possíveis clientes e os usuários
create or replace function wpp_maiusculas_contato() returns trigger
language plpgsql set search_path = public, pg_temp as $$
begin
  new.nome := upper(new.nome); new.empresa := upper(new.empresa); new.cidade := upper(new.cidade); new.uf := upper(new.uf);
  new.email := lower(new.email); new.atualizado_em := now();
  return new;
end $$;
drop trigger if exists wpp_contatos_maiusculas on wpp_contatos;
create trigger wpp_contatos_maiusculas before insert or update on wpp_contatos for each row execute function wpp_maiusculas_contato();

-- 4. CONVERSAS
create table if not exists wpp_conversas (
  id                    uuid primary key default gen_random_uuid(),
  conta_id              uuid not null references wpp_contas (id) on delete cascade,
  contato_id            uuid not null references wpp_contatos (id) on delete cascade,
  status                text not null default 'nova' check (status in ('nova', 'em_atendimento', 'aguardando_cliente', 'resolvida')),
  etapa                 text not null default 'novo' check (etapa in ('novo', 'em_atendimento', 'aguardando_cliente', 'orcamento_enviado', 'negociacao', 'fechado', 'perdido')),
  departamento_id       uuid references wpp_departamentos (id) on delete set null,
  responsavel_id        uuid references perfis (id) on delete set null,
  responsavel_anterior  uuid references perfis (id) on delete set null,
  sugestao_perfil_id    uuid references perfis (id) on delete set null,    -- vendedora que já atendia o cliente (só sugestão)
  assunto               text check (length(assunto) <= 80),                 -- opção escolhida no menu
  nao_lidas             int not null default 0,
  ultima_msg_em         timestamptz,
  ultima_msg_texto      text,
  ultima_msg_direcao    text check (ultima_msg_direcao in ('entrada', 'saida')),
  ultima_entrada_em     timestamptz,                                         -- abre a janela de 24 horas
  aberta_em             timestamptz not null default now(),                 -- criada ou reaberta
  assumida_em           timestamptz,
  resolvida_em          timestamptz,
  alerta_enviado_em     timestamptz,
  fora_horario_em       timestamptz,
  criado_em             timestamptz not null default now(),
  atualizado_em         timestamptz not null default now(),
  unique (conta_id, contato_id)
);
create index if not exists wpp_conversas_resp on wpp_conversas (responsavel_id, status);
create index if not exists wpp_conversas_dep on wpp_conversas (departamento_id, status);
create index if not exists wpp_conversas_atual on wpp_conversas (atualizado_em desc);

create or replace function wpp_meus_departamentos() returns setof uuid
language sql stable security definer set search_path = public, pg_temp as $$
  select departamento_id from wpp_departamento_membros where perfil_id = auth.uid()
$$;
-- a regra de ouro: quem enxerga uma conversa
create or replace function wpp_posso_ver(p_conversa uuid) returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select wpp_admin() or (wpp_acesso() and exists (
    select 1 from wpp_conversas c where c.id = p_conversa
       and (c.responsavel_id = auth.uid()
            or (c.responsavel_id is null and c.departamento_id in (select wpp_meus_departamentos())))))
$$;

-- 5. MÍDIAS, MENSAGENS E STATUS
create table if not exists wpp_midias (
  id            uuid primary key default gen_random_uuid(),
  conversa_id   uuid not null references wpp_conversas (id) on delete cascade,
  origem        text not null check (origem in ('entrada', 'saida')),
  meta_id       text,                                                       -- id da mídia na Meta
  caminho       text,                                                       -- pasta privada "whatsapp"
  nome_arquivo  text check (length(nome_arquivo) <= 200),
  mime          text check (length(mime) <= 120),
  tamanho       bigint,
  status        text not null default 'pendente' check (status in ('pendente', 'ok', 'erro')),
  tentativas    int not null default 0,
  reservado_em  timestamptz,
  erro          text,
  criado_em     timestamptz not null default now()
);
create index if not exists wpp_midias_pendentes on wpp_midias (criado_em) where status = 'pendente';
create index if not exists wpp_midias_conversa on wpp_midias (conversa_id);

create table if not exists wpp_mensagens (
  id                  uuid primary key default gen_random_uuid(),
  conversa_id         uuid not null references wpp_conversas (id) on delete cascade,
  wamid               text unique,                                          -- ID oficial da Meta: impede duplicidade
  direcao             text not null check (direcao in ('entrada', 'saida')),
  tipo                text not null check (tipo in ('texto', 'imagem', 'audio', 'video', 'documento', 'figurinha', 'localizacao', 'contato', 'interativo', 'modelo', 'reacao', 'outro')),
  texto               text check (length(texto) <= 4096),
  midia_id            uuid references wpp_midias (id) on delete set null,
  status              text not null default 'recebida' check (status in ('recebida', 'enviando', 'enviada', 'entregue', 'lida', 'erro')),
  erro_codigo         text,
  erro_texto          text,
  automatica          boolean not null default false,
  enviado_por         uuid references perfis (id) on delete set null,
  modelo_nome         text,
  modelo_idioma       text,
  conteudo            jsonb,                                                -- botões/lista enviados, variáveis do modelo, ou o recebido original
  orcamento_id        uuid references orcamentos (id) on delete set null,
  responde_wamid      text,
  tentativas          int not null default 0,
  proxima_tentativa   timestamptz,
  reservado_em        timestamptz,
  enviada_em          timestamptz,
  entregue_em         timestamptz,
  lida_em             timestamptz,
  criado_em           timestamptz not null default now()                    -- na entrada: hora em que o cliente mandou
);
create index if not exists wpp_mensagens_conversa on wpp_mensagens (conversa_id, criado_em);
create index if not exists wpp_mensagens_fila on wpp_mensagens (criado_em) where status = 'enviando';

create table if not exists wpp_status_mensagem (
  id          bigint generated always as identity primary key,
  wamid       text not null,
  status      text not null,
  em          timestamptz not null,
  erro_codigo text,
  erro_texto  text,
  bruto       jsonb,
  criado_em   timestamptz not null default now(),
  unique (wamid, status, em)
);
create index if not exists wpp_status_wamid on wpp_status_mensagem (wamid);

-- 6. EQUIPE: TRANSFERÊNCIAS, ETIQUETAS, ANOTAÇÕES, RESPOSTAS RÁPIDAS, MODELOS
create table if not exists wpp_transferencias (
  id               uuid primary key default gen_random_uuid(),
  conversa_id      uuid not null references wpp_conversas (id) on delete cascade,
  de_perfil_id     uuid references perfis (id) on delete set null,
  para_perfil_id   uuid references perfis (id) on delete set null,
  de_departamento  uuid references wpp_departamentos (id) on delete set null,
  para_departamento uuid references wpp_departamentos (id) on delete set null,
  motivo           text check (length(motivo) <= 500),
  feita_por        uuid references perfis (id) on delete set null default auth.uid(),
  feita_em         timestamptz not null default now()
);
create index if not exists wpp_transf_conversa on wpp_transferencias (conversa_id, feita_em);

create table if not exists wpp_etiquetas (
  id     uuid primary key default gen_random_uuid(),
  nome   text not null unique check (length(trim(nome)) between 1 and 40),
  cor    text not null default '#233B72' check (cor ~ '^#[0-9A-Fa-f]{6}$'),
  ativo  boolean not null default true
);
create table if not exists wpp_conversa_etiquetas (
  conversa_id  uuid not null references wpp_conversas (id) on delete cascade,
  etiqueta_id  uuid not null references wpp_etiquetas (id) on delete cascade,
  primary key (conversa_id, etiqueta_id)
);
insert into wpp_etiquetas (nome, cor) select * from (values ('Lojista', '#1E7A46'), ('Consumidor final', '#9A6200'), ('Urgente', '#B3261E'), ('Revenda', '#233B72')) v(n, c)
 where not exists (select 1 from wpp_etiquetas);

create table if not exists wpp_notas (
  id           uuid primary key default gen_random_uuid(),
  conversa_id  uuid not null references wpp_conversas (id) on delete cascade,
  autor_id     uuid references perfis (id) on delete set null default auth.uid(),
  texto        text not null check (length(trim(texto)) between 1 and 2000),
  criado_em    timestamptz not null default now()
);
create index if not exists wpp_notas_conversa on wpp_notas (conversa_id, criado_em);

create table if not exists wpp_respostas_rapidas (
  id         uuid primary key default gen_random_uuid(),
  atalho     text not null unique check (atalho ~ '^[a-z0-9_-]{2,30}$'),
  titulo     text not null check (length(trim(titulo)) between 2 and 60),
  texto      text not null check (length(trim(texto)) between 1 and 2000),     -- variáveis: {cliente} {atendente} {empresa} {saudacao}
  ativo      boolean not null default true,
  criado_em  timestamptz not null default now()
);
insert into wpp_respostas_rapidas (atalho, titulo, texto) select * from (values
  ('oi', 'Saudação', '{saudacao}, {cliente}! Aqui é {atendente}, da JCN Gourmet. Como posso ajudar?'),
  ('transf', 'Aviso de transferência', '{cliente}, vou passar seu atendimento para a nossa vendedora, que continua por aqui mesmo, neste número. Um instante!'),
  ('orc', 'Orçamento enviado', '{cliente}, segue o orçamento. Qualquer dúvida, é só chamar. 😊'),
  ('obrigado', 'Encerramento', 'Obrigado pelo contato, {cliente}! A JCN Gourmet fica à disposição.')) v(a, t, x)
 where not exists (select 1 from wpp_respostas_rapidas);

create table if not exists wpp_modelos (
  id            uuid primary key default gen_random_uuid(),
  meta_id       text,
  nome          text not null,
  idioma        text not null,
  categoria     text,
  status        text not null,                                              -- APPROVED, PENDING, REJECTED, PAUSED...
  componentes   jsonb not null default '[]',
  variaveis     int not null default 0,                                     -- quantas {{n}} o corpo pede
  sincronizado_em timestamptz not null default now(),
  unique (nome, idioma)
);

-- 7. WEBHOOK, AUDITORIA E PRESENÇA
create table if not exists wpp_webhook_eventos (
  id            bigint generated always as identity primary key,
  hash          text not null unique,                                       -- o mesmo aviso chegando de novo não entra duas vezes
  payload       jsonb not null,
  recebido_em   timestamptz not null default now(),
  processado_em timestamptz,
  tentativas    int not null default 0,
  erro          text
);
create index if not exists wpp_eventos_pendentes on wpp_webhook_eventos (id) where processado_em is null;

create table if not exists wpp_auditoria (
  id           bigint generated always as identity primary key,
  conversa_id  uuid references wpp_conversas (id) on delete set null,
  perfil_id    uuid references perfis (id) on delete set null,
  acao         text not null,
  detalhe      jsonb,
  em           timestamptz not null default now()
);
create index if not exists wpp_auditoria_conversa on wpp_auditoria (conversa_id, em);
create index if not exists wpp_auditoria_em on wpp_auditoria (em desc);

create table if not exists wpp_presenca (
  conversa_id  uuid not null references wpp_conversas (id) on delete cascade,
  perfil_id    uuid not null references perfis (id) on delete cascade,
  visto_em     timestamptz not null default now(),
  primary key (conversa_id, perfil_id)
);

-- 8. ORÇAMENTO ENVIADO PELO WHATSAPP (só colunas novas)
alter table orcamentos add column if not exists wpp_enviado_em  timestamptz;
alter table orcamentos add column if not exists wpp_enviado_por uuid references perfis (id) on delete set null;
alter table orcamentos add column if not exists wpp_conversa_id uuid references wpp_conversas (id) on delete set null;

-- 9. REGRAS DE ACESSO (RLS). O navegador só LÊ estas tabelas; tudo que muda passa pelas funções abaixo.
do $$ declare t text; begin
  foreach t in array array['wpp_contas', 'wpp_departamentos', 'wpp_departamento_membros', 'wpp_config', 'wpp_contatos', 'wpp_conversas', 'wpp_midias', 'wpp_mensagens',
    'wpp_status_mensagem', 'wpp_transferencias', 'wpp_etiquetas', 'wpp_conversa_etiquetas', 'wpp_notas', 'wpp_respostas_rapidas', 'wpp_modelos', 'wpp_webhook_eventos', 'wpp_auditoria', 'wpp_presenca'] loop
    execute format('alter table %I enable row level security', t);
    execute format('revoke all on %I from anon', t);
    execute format('revoke insert, update, delete, truncate on %I from authenticated', t);
    execute format('grant select on %I to authenticated', t);
  end loop;
end $$;
revoke all on wpp_webhook_eventos, wpp_status_mensagem from authenticated;
grant select on wpp_webhook_eventos, wpp_status_mensagem to authenticated;          -- só a administração (regra abaixo)

drop policy if exists wpp_contas_ver on wpp_contas;              create policy wpp_contas_ver on wpp_contas for select to authenticated using (wpp_acesso());
drop policy if exists wpp_dep_ver on wpp_departamentos;          create policy wpp_dep_ver on wpp_departamentos for select to authenticated using (wpp_acesso());
drop policy if exists wpp_depm_ver on wpp_departamento_membros;  create policy wpp_depm_ver on wpp_departamento_membros for select to authenticated using (wpp_admin() or (wpp_acesso() and perfil_id = auth.uid()));
drop policy if exists wpp_config_ver on wpp_config;              create policy wpp_config_ver on wpp_config for select to authenticated using (wpp_acesso());
drop policy if exists wpp_conversas_ver on wpp_conversas;        create policy wpp_conversas_ver on wpp_conversas for select to authenticated using (wpp_posso_ver(id));
drop policy if exists wpp_contatos_ver on wpp_contatos;          create policy wpp_contatos_ver on wpp_contatos for select to authenticated
  using (wpp_admin() or exists (select 1 from wpp_conversas c where c.contato_id = wpp_contatos.id and wpp_posso_ver(c.id)));
drop policy if exists wpp_midias_ver on wpp_midias;              create policy wpp_midias_ver on wpp_midias for select to authenticated using (wpp_posso_ver(conversa_id));
drop policy if exists wpp_mensagens_ver on wpp_mensagens;        create policy wpp_mensagens_ver on wpp_mensagens for select to authenticated using (wpp_posso_ver(conversa_id));
drop policy if exists wpp_status_ver on wpp_status_mensagem;     create policy wpp_status_ver on wpp_status_mensagem for select to authenticated using (wpp_admin());
drop policy if exists wpp_transf_ver on wpp_transferencias;      create policy wpp_transf_ver on wpp_transferencias for select to authenticated using (wpp_posso_ver(conversa_id));
drop policy if exists wpp_etq_ver on wpp_etiquetas;              create policy wpp_etq_ver on wpp_etiquetas for select to authenticated using (wpp_acesso());
drop policy if exists wpp_cetq_ver on wpp_conversa_etiquetas;    create policy wpp_cetq_ver on wpp_conversa_etiquetas for select to authenticated using (wpp_posso_ver(conversa_id));
drop policy if exists wpp_notas_ver on wpp_notas;                create policy wpp_notas_ver on wpp_notas for select to authenticated using (wpp_posso_ver(conversa_id));
drop policy if exists wpp_rr_ver on wpp_respostas_rapidas;       create policy wpp_rr_ver on wpp_respostas_rapidas for select to authenticated using (wpp_acesso());
drop policy if exists wpp_modelos_ver on wpp_modelos;            create policy wpp_modelos_ver on wpp_modelos for select to authenticated using (wpp_acesso());
drop policy if exists wpp_eventos_ver on wpp_webhook_eventos;    create policy wpp_eventos_ver on wpp_webhook_eventos for select to authenticated using (wpp_admin());
drop policy if exists wpp_aud_ver on wpp_auditoria;              create policy wpp_aud_ver on wpp_auditoria for select to authenticated using (wpp_admin());
drop policy if exists wpp_pres_ver on wpp_presenca;              create policy wpp_pres_ver on wpp_presenca for select to authenticated using (wpp_posso_ver(conversa_id));

-- 10. FUNÇÕES DE APOIO
-- telefone como a Meta manda (wa_id) -> com DDI 55 e o 9 do celular; e as formas de achar o possível cliente (sem o 55)
create or replace function wpp_normalizar(p text) returns text
language plpgsql immutable set search_path = public, pg_temp as $$
declare d text := regexp_replace(coalesce(p, ''), '\D', '', 'g');
begin
  if d ~ '^0' then d := ltrim(d, '0'); end if;
  if length(d) in (10, 11) then d := '55' || d; end if;
  if d ~ '^55[1-9][0-9][6-9][0-9]{7}$' then d := substr(d, 1, 4) || '9' || substr(d, 5); end if;    -- celular sem o 9 (contas antigas do WhatsApp)
  return d;
end $$;
create or replace function wpp_formas_telefone(p text) returns text[]
language plpgsql immutable set search_path = public, pg_temp as $$
declare n text := wpp_normalizar(p); l text;
begin
  if n !~ '^55' then return array[n]; end if;
  l := substr(n, 3);
  if length(l) = 11 and substr(l, 3, 1) = '9' then return array[l, substr(l, 1, 2) || substr(l, 4)]; end if;
  return array[l];
end $$;
create or replace function wpp_achar_prospect(p_tel text) returns uuid
language sql stable security definer set search_path = public, pg_temp as $$
  select id from prospects where telefone = any (wpp_formas_telefone(p_tel)) order by atualizado_em desc limit 1
$$;

create or replace function wpp_no_horario(p_em timestamptz default now()) returns boolean
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare h jsonb := (select horario from wpp_config where id = 1); l timestamp := p_em at time zone 'America/Sao_Paulo'; f jsonb;
begin
  f := h -> extract(isodow from l)::int::text;
  if f is null or jsonb_typeof(f) <> 'array' or jsonb_array_length(f) < 2 then return false; end if;
  return l::time >= (f->>0)::time and l::time < (f->>1)::time;
end $$;

create or replace function wpp_auditar(p_conversa uuid, p_acao text, p_detalhe jsonb default null) returns void
language sql security definer set search_path = public, pg_temp as $$
  insert into wpp_auditoria (conversa_id, perfil_id, acao, detalhe) values (p_conversa, auth.uid(), p_acao, p_detalhe)
$$;
create or replace function wpp_nome(p uuid) returns text
language sql stable security definer set search_path = public, pg_temp as $$ select nome from perfis where id = p $$;

-- vendedora que já atendia o cliente: a última ligação ou o último orçamento de uma vendedora para este telefone
create or replace function wpp_sugestao(p_prospect uuid, p_anterior uuid) returns uuid
language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce(
    (select x.v from (select l.vendedor_id v, l.feita_em em from ligacoes l where l.prospect_id = p_prospect
                      union all select o.vendedor_id, o.criado_em from orcamentos o where o.prospect_id = p_prospect) x
       join perfis p on p.id = x.v and p.ativo and p.papel::text = 'vendedor' order by x.em desc limit 1),
    (select id from perfis where id = p_anterior and ativo and papel::text = 'vendedor'))
$$;

-- coloca na fila uma mensagem que o sistema manda sozinho (boas-vindas, opções, horário)
create or replace function wpp_fila_auto(p_conversa uuid, p_tipo text, p_texto text, p_conteudo jsonb default null) returns uuid
language sql security definer set search_path = public, pg_temp as $$
  insert into wpp_mensagens (conversa_id, direcao, tipo, texto, status, automatica, conteudo) values (p_conversa, 'saida', p_tipo, p_texto, 'enviando', true, p_conteudo) returning id
$$;
create or replace function wpp_menu_opcoes() returns jsonb language sql immutable as $$
  select '[{"id":"menu:orcamento","title":"Orçamento"},{"id":"menu:produtos","title":"Produtos"},{"id":"menu:pedido","title":"Pedido/entrega"},
           {"id":"menu:financeiro","title":"Financeiro"},{"id":"menu:assistencia","title":"Assistência"},{"id":"menu:atendente","title":"Falar com atendente"}]'::jsonb
$$;

-- 11. ENTRADA: o que chega pelo webhook vira contato, conversa e mensagem (uma vez só)
create or replace function wpp_registrar_entrada(p_conta uuid, p_wa_id text, p_nome text, m jsonb) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare cfg wpp_config; ct wpp_contatos; cv wpp_conversas; nova boolean := false; mid uuid; md uuid; tp text; tx text; obj jsonb;
        em timestamptz := to_timestamp(coalesce(nullif(m->>'timestamp', '')::bigint, extract(epoch from now())::bigint)); rec uuid; dep uuid; aviso text;
begin
  select * into cfg from wpp_config where id = 1;
  -- contato
  insert into wpp_contatos (wa_id, telefone, nome_perfil, prospect_id) values (p_wa_id, wpp_normalizar(p_wa_id), left(p_nome, 120), wpp_achar_prospect(p_wa_id))
  on conflict (wa_id) do update set nome_perfil = coalesce(excluded.nome_perfil, wpp_contatos.nome_perfil), prospect_id = coalesce(wpp_contatos.prospect_id, excluded.prospect_id)
  returning * into ct;
  -- mensagem repetida: não faz nada
  if exists (select 1 from wpp_mensagens where wamid = m->>'id') then return null; end if;
  rec := cfg.recepcao_perfil_id; select id into dep from wpp_departamentos where chave = 'recepcao';
  select * into cv from wpp_conversas where conta_id = p_conta and contato_id = ct.id for update;
  if cv.id is null then
    insert into wpp_conversas (conta_id, contato_id, departamento_id, responsavel_id, sugestao_perfil_id)
    values (p_conta, ct.id, dep, rec, wpp_sugestao(ct.prospect_id, null)) returning * into cv;
    nova := true;
  elsif cv.status = 'resolvida' then                   -- cliente voltou: entra de novo na Recepção, com o histórico
    update wpp_conversas set status = 'nova', etapa = case when etapa in ('fechado', 'perdido') then 'novo' else etapa end, departamento_id = dep,
      responsavel_anterior = coalesce(responsavel_id, responsavel_anterior), responsavel_id = rec, sugestao_perfil_id = wpp_sugestao(ct.prospect_id, coalesce(responsavel_id, responsavel_anterior)),
      aberta_em = now(), assumida_em = null, resolvida_em = null, alerta_enviado_em = null
     where id = cv.id returning * into cv;
    nova := true;
  end if;
  -- tipo e texto
  tp := m->>'type';
  tx := case tp when 'text' then m->'text'->>'body'
                when 'image' then m->'image'->>'caption' when 'video' then m->'video'->>'caption' when 'document' then coalesce(m->'document'->>'caption', m->'document'->>'filename')
                when 'interactive' then coalesce(m->'interactive'->'list_reply'->>'title', m->'interactive'->'button_reply'->>'title')
                when 'button' then m->'button'->>'text'
                when 'reaction' then m->'reaction'->>'emoji'
                when 'location' then concat_ws(' ', m->'location'->>'name', m->'location'->>'address', '(' || (m->'location'->>'latitude') || ', ' || (m->'location'->>'longitude') || ')')
                when 'contacts' then (select string_agg(c->'name'->>'formatted_name', ', ') from jsonb_array_elements(m->'contacts') c)
                else null end;
  if tp in ('image', 'audio', 'video', 'document', 'sticker') then
    obj := m->tp;
    insert into wpp_midias (conversa_id, origem, meta_id, mime, nome_arquivo) values (cv.id, 'entrada', obj->>'id', obj->>'mime_type', left(obj->>'filename', 200)) returning id into md;
  end if;
  insert into wpp_mensagens (conversa_id, wamid, direcao, tipo, texto, midia_id, status, conteudo, responde_wamid, criado_em)
  values (cv.id, m->>'id', 'entrada',
          case tp when 'text' then 'texto' when 'image' then 'imagem' when 'audio' then 'audio' when 'video' then 'video' when 'document' then 'documento' when 'sticker' then 'figurinha'
                  when 'location' then 'localizacao' when 'contacts' then 'contato' when 'interactive' then 'interativo' when 'button' then 'interativo' when 'reaction' then 'reacao' else 'outro' end,
          left(tx, 4096), md, 'recebida', m, m->'context'->>'id', em)
  on conflict (wamid) do nothing returning id into mid;
  if mid is null then return null; end if;
  update wpp_conversas set ultima_msg_em = greatest(coalesce(ultima_msg_em, em), em),
      ultima_msg_texto = left(coalesce(tx, case tp when 'image' then '📷 Foto' when 'audio' then '🎤 Áudio' when 'video' then '🎬 Vídeo' when 'document' then '📄 Documento' when 'sticker' then 'Figurinha' else 'Mensagem' end), 200),
      ultima_msg_direcao = 'entrada', ultima_entrada_em = greatest(coalesce(ultima_entrada_em, em), em), nao_lidas = nao_lidas + case when tp = 'reaction' then 0 else 1 end,
      status = case when status = 'aguardando_cliente' then 'em_atendimento' else status end,
      etapa = case when etapa = 'aguardando_cliente' then 'em_atendimento' else etapa end,
      assunto = case when tp = 'interactive' and m->'interactive'->'list_reply'->>'id' like 'menu:%' then left(m->'interactive'->'list_reply'->>'title', 80) else assunto end,
      atualizado_em = now()
   where id = cv.id returning * into cv;
  -- respostas automáticas e avisos (só com o módulo ligado e para mensagem recente: evento velho reprocessado não dispara nada)
  if cfg.ativo and em > now() - interval '1 hour' then
    if nova then
      if cfg.auto_resposta then
        perform wpp_fila_auto(cv.id, 'texto', cfg.msg_boas_vindas);
        perform wpp_fila_auto(cv.id, 'interativo', cfg.msg_menu, jsonb_build_object('lista', wpp_menu_opcoes()));
      end if;
      aviso := '💬 <b>Conversa nova no WhatsApp</b>' || E'\n' || tg_esc(coalesce(ct.nome, ct.nome_perfil, 'Cliente')) || ' · ' || tg_tel(substr(ct.telefone, 3))
        || coalesce(E'\nPossível cliente: <b>' || tg_esc((select loja || ' (' || cidade || '/' || uf || ')' from prospects where id = ct.prospect_id)) || '</b>', '')
        || coalesce(E'\nJá atendido por: ' || tg_esc(wpp_nome(cv.sugestao_perfil_id)) || ' (sugestão de transferência)', '')
        || E'\n' || tg_esc(left(coalesce(tx, ''), 200));
      if rec is not null then perform tg_avisar_pessoa(rec, 'vendas', aviso, 'wpp:' || cv.id); end if;
    end if;
    if cfg.auto_resposta and not wpp_no_horario(em) and (cv.fora_horario_em is null or cv.fora_horario_em < now() - interval '12 hours') then
      perform wpp_fila_auto(cv.id, 'texto', cfg.msg_fora_horario);
      update wpp_conversas set fora_horario_em = now() where id = cv.id;
    end if;
  end if;
  insert into wpp_auditoria (conversa_id, acao, detalhe) select cv.id, 'conversa_aberta', jsonb_build_object('reaberta', cv.criado_em < now() - interval '5 seconds') where nova;
  return mid;
end $$;

-- status de entrega (enviada, entregue, lida, erro): só avança, nunca volta
create or replace function wpp_ordem_status(s text) returns int language sql immutable as $$
  select case s when 'enviando' then 0 when 'enviada' then 1 when 'entregue' then 2 when 'lida' then 3 else -1 end
$$;
create or replace function wpp_aplicar_status(p_wamid text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare s record; m wpp_mensagens;
begin
  select * into m from wpp_mensagens where wamid = p_wamid for update;
  if m.id is null then return; end if;
  for s in select * from wpp_status_mensagem where wamid = p_wamid order by em, id loop
    if s.status = 'failed' then
      if m.status not in ('entregue', 'lida') then
        update wpp_mensagens set status = 'erro', erro_codigo = s.erro_codigo, erro_texto = s.erro_texto where id = m.id returning * into m;
      end if;
    elsif wpp_ordem_status(case s.status when 'sent' then 'enviada' when 'delivered' then 'entregue' when 'read' then 'lida' end) > wpp_ordem_status(m.status) or m.status = 'erro' and s.status in ('delivered', 'read') then
      update wpp_mensagens set status = case s.status when 'sent' then 'enviada' when 'delivered' then 'entregue' when 'read' then 'lida' end,
        enviada_em = coalesce(enviada_em, s.em), entregue_em = case when s.status in ('delivered', 'read') then coalesce(entregue_em, s.em) else entregue_em end,
        lida_em = case when s.status = 'read' then s.em else lida_em end
       where id = m.id returning * into m;
    end if;
  end loop;
  update wpp_conversas set atualizado_em = now() where id = m.conversa_id;
end $$;
create or replace function wpp_registrar_status(st jsonb) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare e jsonb := st->'errors'->0;
begin
  insert into wpp_status_mensagem (wamid, status, em, erro_codigo, erro_texto, bruto)
  values (st->>'id', st->>'status', to_timestamp(coalesce(nullif(st->>'timestamp', '')::bigint, extract(epoch from now())::bigint)),
          e->>'code', left(concat_ws(' · ', e->>'title', nullif(e->>'message', e->>'title'), e->'error_data'->>'details'), 500), st)
  on conflict do nothing;
  perform wpp_aplicar_status(st->>'id');
end $$;

-- processa um aviso guardado; se falhar, fica para a próxima volta do relógio
create or replace function wpp_processar_evento(p_id bigint) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare ev wpp_webhook_eventos; en jsonb; ch jsonb; v jsonb; ct uuid; m jsonb; st jsonb; nomes jsonb;
begin
  select * into ev from wpp_webhook_eventos where id = p_id and processado_em is null for update skip locked;
  if ev.id is null then return; end if;
  begin
    for en in select * from jsonb_array_elements(coalesce(ev.payload->'entry', '[]')) loop
      for ch in select * from jsonb_array_elements(coalesce(en->'changes', '[]')) loop
        continue when ch->>'field' is distinct from 'messages';
        v := ch->'value';
        continue when v->'metadata'->>'phone_number_id' is null;
        insert into wpp_contas (phone_number_id, waba_id, numero_exibicao) values (v->'metadata'->>'phone_number_id', en->>'id', v->'metadata'->>'display_phone_number')
        on conflict (phone_number_id) do update set numero_exibicao = coalesce(wpp_contas.numero_exibicao, excluded.numero_exibicao)
        returning id into ct;
        update wpp_config set conta_id = ct where id = 1 and conta_id is null;
        nomes := coalesce((select jsonb_object_agg(c->>'wa_id', c->'profile'->>'name') from jsonb_array_elements(coalesce(v->'contacts', '[]')) c), '{}');
        for m in select * from jsonb_array_elements(coalesce(v->'messages', '[]')) loop
          perform wpp_registrar_entrada(ct, m->>'from', nomes->>(m->>'from'), m);
        end loop;
        for st in select * from jsonb_array_elements(coalesce(v->'statuses', '[]')) loop
          perform wpp_registrar_status(st);
        end loop;
      end loop;
    end loop;
    update wpp_webhook_eventos set processado_em = now(), tentativas = tentativas + 1, erro = null where id = ev.id;
  exception when others then
    update wpp_webhook_eventos set tentativas = tentativas + 1, erro = left(sqlerrm, 500) where id = ev.id;
  end;
end $$;
create or replace function wpp_processar_eventos(p_limite int default 50) returns int
language plpgsql security definer set search_path = public, pg_temp as $$
declare i bigint; n int := 0;
begin
  for i in select id from wpp_webhook_eventos where processado_em is null and tentativas < 8 order by id limit p_limite loop
    perform wpp_processar_evento(i); n := n + 1;
  end loop;
  return n;
end $$;
-- a função do webhook guarda o aviso assim que chega (antes de responder à Meta)
create or replace function wpp_receber_evento(p_payload jsonb, p_hash text) returns bigint
language sql security definer set search_path = public, pg_temp as $$
  insert into wpp_webhook_eventos (hash, payload) values (p_hash, p_payload) on conflict (hash) do nothing returning id
$$;

-- 12. SAÍDA: a função "wpp-api" reserva o que está na fila, manda para a Meta e devolve o resultado
create or replace function wpp_reservar_envios(p_limite int default 20) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare r jsonb;
begin
  with x as (
    select m.id from wpp_mensagens m
     where m.status = 'enviando' and (m.proxima_tentativa is null or m.proxima_tentativa <= now()) and (m.reservado_em is null or m.reservado_em < now() - interval '2 minutes')
     order by m.criado_em limit p_limite for update skip locked),
  u as (update wpp_mensagens m set reservado_em = now(), tentativas = m.tentativas + 1 from x where m.id = x.id returning m.*)
  select coalesce(jsonb_agg(jsonb_build_object('id', u.id, 'tipo', u.tipo, 'texto', u.texto, 'conteudo', u.conteudo, 'modelo_nome', u.modelo_nome, 'modelo_idioma', u.modelo_idioma,
           'responde_wamid', u.responde_wamid, 'tentativas', u.tentativas, 'para', ct.wa_id, 'phone_number_id', a.phone_number_id,
           'midia', case when md.id is null then null else jsonb_build_object('id', md.id, 'meta_id', md.meta_id, 'caminho', md.caminho, 'mime', md.mime, 'nome_arquivo', md.nome_arquivo) end)), '[]')
    into r
    from u join wpp_conversas c on c.id = u.conversa_id join wpp_contatos ct on ct.id = c.contato_id join wpp_contas a on a.id = c.conta_id left join wpp_midias md on md.id = u.midia_id;
  return r;
end $$;
-- p_repetir: erro passageiro (rede, limite da Meta): tenta de novo mais tarde, até 5 vezes
create or replace function wpp_resultado_envio(p_id uuid, p_wamid text, p_erro_codigo text default null, p_erro_texto text default null, p_repetir boolean default false, p_meta_midia text default null) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare m wpp_mensagens;
begin
  select * into m from wpp_mensagens where id = p_id for update;
  if m.id is null or m.status <> 'enviando' then return; end if;
  if p_meta_midia is not null and m.midia_id is not null then update wpp_midias set meta_id = p_meta_midia where id = m.midia_id; end if;
  if p_wamid is not null then
    update wpp_mensagens set wamid = p_wamid, status = 'enviada', enviada_em = now(), reservado_em = null, erro_codigo = null, erro_texto = null where id = p_id returning * into m;
    update wpp_conversas set ultima_msg_em = now(), ultima_msg_texto = left(coalesce(m.texto, case m.tipo when 'documento' then '📄 Documento' when 'imagem' then '📷 Foto' when 'audio' then '🎤 Áudio' when 'video' then '🎬 Vídeo' when 'modelo' then 'Modelo: ' || m.modelo_nome else 'Mensagem' end), 200),
      ultima_msg_direcao = 'saida', atualizado_em = now() where id = m.conversa_id;
    if m.orcamento_id is not null then
      update orcamentos set wpp_enviado_em = now(), wpp_enviado_por = m.enviado_por, wpp_conversa_id = m.conversa_id where id = m.orcamento_id;
      update wpp_conversas set etapa = 'orcamento_enviado' where id = m.conversa_id and etapa in ('novo', 'em_atendimento', 'aguardando_cliente');
      insert into wpp_auditoria (conversa_id, perfil_id, acao, detalhe) values (m.conversa_id, m.enviado_por, 'orcamento_enviado', jsonb_build_object('orcamento_id', m.orcamento_id));
    end if;
    perform wpp_aplicar_status(p_wamid);                -- o status pode ter chegado antes da resposta
  elsif p_repetir and m.tentativas < 5 then
    update wpp_mensagens set reservado_em = null, proxima_tentativa = now() + make_interval(secs => 30 * power(2, m.tentativas)::int), erro_codigo = p_erro_codigo, erro_texto = left(p_erro_texto, 500) where id = p_id;
  else
    update wpp_mensagens set status = 'erro', reservado_em = null, erro_codigo = p_erro_codigo, erro_texto = left(coalesce(p_erro_texto, 'Falha no envio'), 500) where id = p_id;
    update wpp_conversas set atualizado_em = now() where id = m.conversa_id;
  end if;
end $$;
create or replace function wpp_reservar_midias(p_limite int default 10) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare r jsonb;
begin
  with x as (select id from wpp_midias where status = 'pendente' and origem = 'entrada' and meta_id is not null and tentativas < 6
               and (reservado_em is null or reservado_em < now() - interval '3 minutes') order by criado_em limit p_limite for update skip locked),
  u as (update wpp_midias m set reservado_em = now(), tentativas = m.tentativas + 1 from x where m.id = x.id returning m.*)
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'conversa_id', conversa_id, 'meta_id', meta_id, 'mime', mime, 'nome_arquivo', nome_arquivo)), '[]') into r from u;
  return r;
end $$;
create or replace function wpp_midia_baixada(p_id uuid, p_caminho text, p_mime text, p_tamanho bigint, p_erro text default null) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if p_erro is not null then
    update wpp_midias set erro = left(p_erro, 500), reservado_em = null, status = case when tentativas >= 6 then 'erro' else 'pendente' end where id = p_id;
  else
    update wpp_midias set caminho = p_caminho, mime = coalesce(p_mime, mime), tamanho = p_tamanho, status = 'ok', erro = null, reservado_em = null where id = p_id;
  end if;
  update wpp_conversas set atualizado_em = now() where id = (select conversa_id from wpp_midias where id = p_id);
end $$;
create or replace function wpp_salvar_modelos(p jsonb) returns int
language plpgsql security definer set search_path = public, pg_temp as $$
declare t jsonb; n int := 0; corpo text;
begin
  for t in select * from jsonb_array_elements(coalesce(p, '[]')) loop
    select c->>'text' into corpo from jsonb_array_elements(coalesce(t->'components', '[]')) c where c->>'type' = 'BODY';
    insert into wpp_modelos (meta_id, nome, idioma, categoria, status, componentes, variaveis, sincronizado_em)
    values (t->>'id', t->>'name', t->>'language', t->>'category', t->>'status', coalesce(t->'components', '[]'),
            (select count(distinct x[1]) from regexp_matches(coalesce(corpo, ''), '\{\{\s*([0-9a-z_]+)\s*\}\}', 'g') x), now())
    on conflict (nome, idioma) do update set meta_id = excluded.meta_id, categoria = excluded.categoria, status = excluded.status, componentes = excluded.componentes, variaveis = excluded.variaveis, sincronizado_em = now();
    n := n + 1;
  end loop;
  update wpp_modelos set status = 'REMOVIDO' where sincronizado_em < now() - interval '1 minute' and status <> 'REMOVIDO';
  return n;
end $$;
revoke all on function wpp_registrar_entrada(uuid, text, text, jsonb), wpp_aplicar_status(text), wpp_registrar_status(jsonb), wpp_processar_evento(bigint), wpp_processar_eventos(int),
  wpp_receber_evento(jsonb, text), wpp_reservar_envios(int), wpp_resultado_envio(uuid, text, text, text, boolean, text), wpp_reservar_midias(int), wpp_midia_baixada(uuid, text, text, bigint, text),
  wpp_salvar_modelos(jsonb), wpp_fila_auto(uuid, text, text, jsonb), wpp_auditar(uuid, text, jsonb), wpp_sugestao(uuid, uuid) from public, anon, authenticated;
grant execute on function wpp_registrar_entrada(uuid, text, text, jsonb), wpp_aplicar_status(text), wpp_registrar_status(jsonb), wpp_processar_evento(bigint), wpp_processar_eventos(int),
  wpp_receber_evento(jsonb, text), wpp_reservar_envios(int), wpp_resultado_envio(uuid, text, text, text, boolean, text), wpp_reservar_midias(int), wpp_midia_baixada(uuid, text, text, bigint, text),
  wpp_salvar_modelos(jsonb) to service_role;

-- 13. O QUE A EQUIPE FAZ PELA TELA (cada função confere quem está pedindo)
create or replace function wpp_conferir(p_conversa uuid) returns wpp_conversas
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas;
begin
  if not wpp_posso_ver(p_conversa) then raise exception 'Você não tem acesso a esta conversa.' using errcode = '42501'; end if;
  select * into c from wpp_conversas where id = p_conversa for update;
  return c;
end $$;
revoke all on function wpp_conferir(uuid) from public, anon, authenticated;

create or replace function wpp_assumir(p_conversa uuid) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa);
begin
  update wpp_conversas set responsavel_id = auth.uid(), status = case when status in ('nova', 'resolvida') then 'em_atendimento' else status end,
    etapa = case when etapa = 'novo' then 'em_atendimento' else etapa end, assumida_em = coalesce(assumida_em, now()), resolvida_em = null, atualizado_em = now()
   where id = p_conversa;
  perform wpp_auditar(p_conversa, 'assumiu', jsonb_build_object('antes', c.responsavel_id));
end $$;

-- transferir para uma pessoa (vendedora ou administradora) e/ou para um departamento, mantendo o histórico
create or replace function wpp_transferir(p_conversa uuid, p_perfil uuid, p_departamento uuid default null, p_motivo text default null) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa); dep uuid := p_departamento; quem text;
begin
  if p_perfil is null and p_departamento is null then raise exception 'Escolha para quem transferir.'; end if;
  if not wpp_admin() and c.responsavel_id is distinct from auth.uid() then raise exception 'Assuma a conversa antes de transferir.' using errcode = '42501'; end if;
  if p_perfil is not null and not exists (select 1 from perfis where id = p_perfil and ativo and papel::text in ('admin', 'vendedor')) then raise exception 'Escolha uma pessoa da equipe de vendas.'; end if;
  if p_perfil is not null and dep is null then
    dep := coalesce((select departamento_id from wpp_departamento_membros m join wpp_departamentos d on d.id = m.departamento_id where m.perfil_id = p_perfil and d.chave = 'vendas' limit 1),
                    (select departamento_id from wpp_departamento_membros where perfil_id = p_perfil limit 1), c.departamento_id);
  end if;
  update wpp_conversas set responsavel_anterior = responsavel_id, responsavel_id = p_perfil, departamento_id = dep,
    status = case when status = 'resolvida' then 'em_atendimento' else status end, etapa = case when etapa = 'novo' then 'em_atendimento' else etapa end,
    nao_lidas = case when p_perfil is distinct from responsavel_id then nao_lidas else nao_lidas end, alerta_enviado_em = coalesce(alerta_enviado_em, now()), atualizado_em = now()
   where id = p_conversa;
  insert into wpp_transferencias (conversa_id, de_perfil_id, para_perfil_id, de_departamento, para_departamento, motivo)
  values (p_conversa, c.responsavel_id, p_perfil, c.departamento_id, dep, nullif(trim(coalesce(p_motivo, '')), ''));
  perform wpp_auditar(p_conversa, 'transferiu', jsonb_build_object('de', c.responsavel_id, 'para', p_perfil, 'departamento', dep));
  if p_perfil is not null and p_perfil <> auth.uid() then
    select coalesce(nome, nome_perfil, 'Cliente') into quem from wpp_contatos where id = c.contato_id;
    perform tg_avisar_pessoa(p_perfil, 'vendas', '💬 <b>' || tg_esc(wpp_nome(auth.uid())) || '</b> passou para você a conversa de WhatsApp com <b>' || tg_esc(quem) || '</b>.'
      || coalesce(E'\nMotivo: ' || tg_esc(nullif(trim(coalesce(p_motivo, '')), '')), ''));
  end if;
end $$;

create or replace function wpp_mudar_status(p_conversa uuid, p_status text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa);
begin
  if p_status not in ('em_atendimento', 'aguardando_cliente', 'resolvida') then raise exception 'Situação inválida.'; end if;
  if not wpp_admin() and c.responsavel_id is distinct from auth.uid() then raise exception 'Assuma a conversa primeiro.' using errcode = '42501'; end if;
  update wpp_conversas set status = p_status, resolvida_em = case when p_status = 'resolvida' then now() end, nao_lidas = case when p_status = 'resolvida' then 0 else nao_lidas end,
    etapa = case when p_status = 'aguardando_cliente' and etapa in ('novo', 'em_atendimento') then 'aguardando_cliente'
                 when p_status = 'em_atendimento' and etapa in ('novo', 'aguardando_cliente') then 'em_atendimento' else etapa end,
    assumida_em = coalesce(assumida_em, case when p_status <> 'resolvida' then now() end),
    responsavel_id = case when p_status = 'em_atendimento' and responsavel_id is null then auth.uid() else responsavel_id end, atualizado_em = now()
   where id = p_conversa;
  perform wpp_auditar(p_conversa, case p_status when 'resolvida' then 'resolveu' when 'em_atendimento' then case when c.status = 'resolvida' then 'reabriu' else 'em_atendimento' end else 'aguardando_cliente' end, null);
end $$;

-- kanban: muda a etapa e, se houver possível cliente ligado, a situação dele
create or replace function wpp_mover_etapa(p_conversa uuid, p_etapa text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa); pid uuid; sit text;
begin
  if p_etapa not in ('novo', 'em_atendimento', 'aguardando_cliente', 'orcamento_enviado', 'negociacao', 'fechado', 'perdido') then raise exception 'Etapa inválida.'; end if;
  if not wpp_admin() and c.responsavel_id is distinct from auth.uid() then raise exception 'Assuma a conversa primeiro.' using errcode = '42501'; end if;
  update wpp_conversas set etapa = p_etapa,
    status = case when p_etapa in ('fechado', 'perdido') then status when p_etapa = 'aguardando_cliente' then 'aguardando_cliente' when p_etapa = 'novo' then status else case when status in ('nova', 'aguardando_cliente') then 'em_atendimento' else status end end,
    atualizado_em = now() where id = p_conversa;
  select prospect_id into pid from wpp_contatos where id = c.contato_id;
  sit := case p_etapa when 'fechado' then 'cliente' when 'perdido' then 'sem_interesse' when 'orcamento_enviado' then 'interessado' when 'negociacao' then 'interessado' when 'em_atendimento' then 'interessado' end;
  if pid is not null and sit is not null then
    update prospects set situacao = sit where id = pid and situacao is distinct from sit and not (situacao = 'cliente' and sit = 'interessado');
  end if;
  perform wpp_auditar(p_conversa, 'etapa', jsonb_build_object('de', c.etapa, 'para', p_etapa));
end $$;

create or replace function wpp_marcar_lida(p_conversa uuid) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa);
begin
  if c.responsavel_id = auth.uid() or (c.responsavel_id is null) then
    update wpp_conversas set nao_lidas = 0 where id = p_conversa and nao_lidas <> 0;
  end if;
end $$;

create or replace function wpp_anotar(p_conversa uuid, p_texto text) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa); i uuid;
begin
  insert into wpp_notas (conversa_id, autor_id, texto) values (p_conversa, auth.uid(), trim(p_texto)) returning id into i;
  update wpp_conversas set atualizado_em = now() where id = p_conversa;
  perform wpp_auditar(p_conversa, 'anotou', null);
  return i;
end $$;

create or replace function wpp_etiquetar(p_conversa uuid, p_etiqueta uuid, p_marcar boolean) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa);
begin
  if p_marcar then insert into wpp_conversa_etiquetas values (p_conversa, p_etiqueta) on conflict do nothing;
  else delete from wpp_conversa_etiquetas where conversa_id = p_conversa and etiqueta_id = p_etiqueta; end if;
  update wpp_conversas set atualizado_em = now() where id = p_conversa;
  perform wpp_auditar(p_conversa, case when p_marcar then 'etiqueta+' else 'etiqueta-' end, jsonb_build_object('etiqueta', p_etiqueta));
end $$;

-- quem mais está com a conversa aberta agora
create or replace function wpp_estou_vendo(p_conversa uuid) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa);
begin
  insert into wpp_presenca (conversa_id, perfil_id, visto_em) values (p_conversa, auth.uid(), now())
  on conflict (conversa_id, perfil_id) do update set visto_em = now();
  return coalesce((select jsonb_agg(wpp_nome(perfil_id)) from wpp_presenca where conversa_id = p_conversa and perfil_id <> auth.uid() and visto_em > now() - interval '45 seconds'), '[]');
end $$;
create or replace function wpp_sai_da_conversa(p_conversa uuid) returns void
language sql security definer set search_path = public, pg_temp as $$
  delete from wpp_presenca where conversa_id = p_conversa and perfil_id = auth.uid()
$$;

-- cadastro do contato e ligação com os possíveis clientes (sem duplicar: um possível cliente por telefone)
create or replace function wpp_salvar_contato(p_conversa uuid, p jsonb) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa);
begin
  update wpp_contatos set nome = nullif(trim(coalesce(p->>'nome', '')), ''), empresa = nullif(trim(coalesce(p->>'empresa', '')), ''), cidade = nullif(trim(coalesce(p->>'cidade', '')), ''),
    uf = nullif(upper(trim(coalesce(p->>'uf', ''))), ''), email = nullif(trim(coalesce(p->>'email', '')), '')
   where id = c.contato_id;
  perform wpp_auditar(p_conversa, 'cadastro', p);
end $$;
create or replace function wpp_vincular_prospect(p_conversa uuid, p_prospect uuid) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa);
begin
  if p_prospect is not null and not exists (select 1 from prospects where id = p_prospect) then raise exception 'Possível cliente não encontrado.'; end if;
  update wpp_contatos set prospect_id = p_prospect where id = c.contato_id;
  update wpp_conversas set sugestao_perfil_id = coalesce(wpp_sugestao(p_prospect, responsavel_anterior), sugestao_perfil_id), atualizado_em = now() where id = p_conversa;
  perform wpp_auditar(p_conversa, 'vinculou', jsonb_build_object('prospect_id', p_prospect));
end $$;
create or replace function wpp_cadastrar_prospect(p_conversa uuid, p jsonb) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa); ct wpp_contatos; pid uuid; tel text;
begin
  select * into ct from wpp_contatos where id = c.contato_id;
  pid := wpp_achar_prospect(ct.telefone);
  if pid is null then
    tel := (wpp_formas_telefone(ct.telefone))[1];
    if tel !~ '^[0-9]{10,13}$' then raise exception 'Telefone fora do padrão brasileiro: cadastre pela tela de Ligações.'; end if;
    if length(trim(coalesce(p->>'loja', ''))) < 2 then raise exception 'Informe o nome da loja ou do cliente.'; end if;
    if length(trim(coalesce(p->>'cidade', ''))) < 2 or coalesce(p->>'uf', '') !~ '^[A-Za-z]{2}$' then raise exception 'Informe a cidade e o estado.'; end if;
    insert into prospects (loja, telefone, comprador, cidade, uf, email, observacoes, criado_por)
    values (trim(p->>'loja'), tel, nullif(trim(coalesce(p->>'comprador', '')), ''), trim(p->>'cidade'), upper(p->>'uf'), nullif(trim(coalesce(p->>'email', '')), ''), 'Cadastrado pelo atendimento do WhatsApp.', auth.uid())
    returning id into pid;
  end if;
  update wpp_contatos set prospect_id = pid where id = ct.id;
  update wpp_conversas set atualizado_em = now() where id = p_conversa;
  perform wpp_auditar(p_conversa, 'cadastrou_prospect', jsonb_build_object('prospect_id', pid));
  return pid;
end $$;

-- histórico do cliente para o painel da conversa (a vendedora que recebeu a conversa vê o histórico inteiro do cliente,
-- inclusive os orçamentos de outras pessoas, só em resumo)
create or replace function wpp_painel(p_conversa uuid) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa); ct wpp_contatos; pid uuid;
begin
  select * into ct from wpp_contatos where id = c.contato_id; pid := ct.prospect_id;
  return jsonb_build_object(
    'prospect', (select to_jsonb(p) from prospects p where p.id = pid),
    'candidatos', case when pid is null then (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'loja', loja, 'cidade', cidade, 'uf', uf, 'telefone', telefone)), '[]') from prospects where telefone = any (wpp_formas_telefone(ct.telefone))) else '[]' end,
    'ligacoes', (select coalesce(jsonb_agg(jsonb_build_object('feita_em', l.feita_em, 'resultado', l.resultado, 'tratativa', l.tratativa, 'vendedor', wpp_nome(l.vendedor_id)) order by l.feita_em desc), '[]')
                   from (select * from ligacoes where prospect_id = pid order by feita_em desc limit 20) l),
    'orcamentos', (select coalesce(jsonb_agg(jsonb_build_object('id', o.id, 'numero', o.numero, 'criado_em', o.criado_em, 'situacao', o.situacao, 'total', o.total, 'vendedor', wpp_nome(o.vendedor_id),
                     'vendedor_id', o.vendedor_id, 'wpp_enviado_em', o.wpp_enviado_em, 'wpp_enviado_por', wpp_nome(o.wpp_enviado_por)) order by o.criado_em desc), '[]')
                   from (select * from orcamentos where (pid is not null and prospect_id = pid) or wpp_conversa_id = p_conversa order by criado_em desc limit 20) o),
    'transferencias', (select coalesce(jsonb_agg(jsonb_build_object('em', t.feita_em, 'de', wpp_nome(t.de_perfil_id), 'para', wpp_nome(t.para_perfil_id), 'por', wpp_nome(t.feita_por),
                     'departamento', (select nome from wpp_departamentos where id = t.para_departamento), 'motivo', t.motivo) order by t.feita_em), '[]') from wpp_transferencias t where t.conversa_id = p_conversa),
    'sugestao', wpp_nome(c.sugestao_perfil_id), 'sugestao_id', c.sugestao_perfil_id, 'anterior', wpp_nome(c.responsavel_anterior));
end $$;

-- enviar (texto, mídia, PDF de orçamento ou modelo aprovado): confere a janela de 24 horas e põe na fila
create or replace function wpp_preparar_envio(p_conversa uuid, p jsonb) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare c wpp_conversas := wpp_conferir(p_conversa); tipo text := coalesce(p->>'tipo', 'texto'); md uuid; mid uuid; mo wpp_modelos; cam text := p->>'caminho';
begin
  if not wpp_ligado() then raise exception 'O módulo de WhatsApp está desligado. Ligue em WhatsApp > Configurações.'; end if;
  if tipo not in ('texto', 'imagem', 'audio', 'video', 'documento', 'modelo') then raise exception 'Tipo de mensagem inválido.'; end if;
  if not wpp_admin() and c.responsavel_id is not null and c.responsavel_id <> auth.uid() then raise exception 'Esta conversa está com outra pessoa.' using errcode = '42501'; end if;
  if tipo = 'modelo' then
    select * into mo from wpp_modelos where nome = p->>'modelo' and idioma = coalesce(p->>'idioma', idioma) and status = 'APPROVED' limit 1;
    if mo.id is null then raise exception 'Modelo não encontrado ou não aprovado pela Meta.'; end if;
    if jsonb_array_length(coalesce(p->'variaveis', '[]')) < mo.variaveis then raise exception 'Preencha todas as variáveis do modelo.'; end if;
  elsif c.ultima_entrada_em is null or c.ultima_entrada_em < now() - interval '24 hours' then
    raise exception 'A janela de 24 horas está fechada: o cliente não manda mensagem há mais de 24 horas. Envie um modelo aprovado.';
  end if;
  if tipo = 'texto' and length(trim(coalesce(p->>'texto', ''))) = 0 then raise exception 'Escreva a mensagem.'; end if;
  if tipo in ('imagem', 'audio', 'video', 'documento') then
    if cam is null or cam not like p_conversa::text || '/saida/%' then raise exception 'Arquivo inválido.'; end if;
    insert into wpp_midias (conversa_id, origem, caminho, nome_arquivo, mime, tamanho, status) values (p_conversa, 'saida', cam, left(p->>'nome_arquivo', 200), p->>'mime', nullif(p->>'tamanho', '')::bigint, 'ok') returning id into md;
  end if;
  if (p->>'orcamento_id') is not null and not exists (select 1 from orcamentos where id = (p->>'orcamento_id')::uuid and (wpp_admin() or vendedor_id = auth.uid())) then
    raise exception 'Você só pode enviar orçamentos seus.' using errcode = '42501';
  end if;
  insert into wpp_mensagens (conversa_id, direcao, tipo, texto, midia_id, status, enviado_por, modelo_nome, modelo_idioma, conteudo, orcamento_id)
  values (p_conversa, 'saida', tipo, left(nullif(trim(coalesce(p->>'texto', '')), ''), 4096), md, 'enviando', auth.uid(), mo.nome, mo.idioma,
          case when tipo = 'modelo' then jsonb_build_object('variaveis', coalesce(p->'variaveis', '[]')) end, nullif(p->>'orcamento_id', '')::uuid)
  returning id into mid;
  -- quem responde assume (vendedora em conversa do departamento sem responsável; recepção que estava "nova")
  update wpp_conversas set responsavel_id = coalesce(responsavel_id, auth.uid()), status = case when status in ('nova', 'resolvida') then 'em_atendimento' else status end,
    etapa = case when etapa = 'novo' then 'em_atendimento' else etapa end, assumida_em = coalesce(assumida_em, now()), nao_lidas = case when responsavel_id is null or responsavel_id = auth.uid() then 0 else nao_lidas end,
    atualizado_em = now()
   where id = p_conversa;
  perform wpp_auditar(p_conversa, 'enviou', jsonb_build_object('mensagem', mid, 'tipo', tipo, 'orcamento_id', p->>'orcamento_id'));
  return mid;
end $$;
-- nova tentativa manual de uma mensagem com erro (só quando ainda faz sentido)
create or replace function wpp_reenviar(p_mensagem uuid) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare m wpp_mensagens; c wpp_conversas;
begin
  select * into m from wpp_mensagens where id = p_mensagem;
  if m.id is null or m.direcao <> 'saida' or m.status <> 'erro' then raise exception 'Só dá para reenviar mensagem com erro.'; end if;
  c := wpp_conferir(m.conversa_id);
  if m.tipo <> 'modelo' and (c.ultima_entrada_em is null or c.ultima_entrada_em < now() - interval '24 hours') then raise exception 'A janela de 24 horas fechou: envie um modelo aprovado.'; end if;
  update wpp_mensagens set status = 'enviando', tentativas = 0, proxima_tentativa = null, reservado_em = null, erro_codigo = null, erro_texto = null where id = p_mensagem;
  perform wpp_auditar(m.conversa_id, 'reenviou', jsonb_build_object('mensagem', p_mensagem));
end $$;

-- novidades desde a última olhada (a tela pergunta a cada poucos segundos e também ouve o tempo real)
create or replace function wpp_novidades(p_desde timestamptz) returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if not wpp_acesso() then return jsonb_build_object('ativo', false); end if;
  return jsonb_build_object('ativo', wpp_ligado(), 'agora', now(),
    'mudou', (select coalesce(jsonb_agg(id), '[]') from wpp_conversas c where c.atualizado_em > p_desde and wpp_posso_ver(c.id)),
    'minhas_novas', (select count(*) from wpp_conversas c where c.status = 'nova' and c.responsavel_id = auth.uid()),
    'nao_lidas', (select coalesce(sum(nao_lidas), 0) from wpp_conversas c where c.status <> 'resolvida' and (c.responsavel_id = auth.uid() or (c.responsavel_id is null and wpp_posso_ver(c.id)))));
end $$;

-- relatório da administração
create or replace function wpp_relatorio(p_de date, p_ate date) returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare i timestamptz := (p_de::timestamp at time zone 'America/Sao_Paulo'); f timestamptz := ((p_ate + 1)::timestamp at time zone 'America/Sao_Paulo');
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  return jsonb_build_object(
    'conversas_abertas', (select count(*) from wpp_auditoria where acao = 'conversa_aberta' and em >= i and em < f),
    'recebidas', (select count(*) from wpp_mensagens where direcao = 'entrada' and criado_em >= i and criado_em < f),
    'enviadas', (select count(*) from wpp_mensagens where direcao = 'saida' and criado_em >= i and criado_em < f and status <> 'erro'),
    'erros', (select count(*) from wpp_mensagens where direcao = 'saida' and criado_em >= i and criado_em < f and status = 'erro'),
    'orcamentos', (select count(*) from wpp_auditoria where acao = 'orcamento_enviado' and em >= i and em < f),
    'minutos_para_assumir', (select round(avg(extract(epoch from (assumida_em - aberta_em)) / 60)::numeric, 1) from wpp_conversas where aberta_em >= i and aberta_em < f and assumida_em is not null),
    'alertas', (select count(*) from wpp_auditoria where acao = 'alerta_sem_assumir' and em >= i and em < f),
    'por_atendente', (select coalesce(jsonb_agg(x order by x->>'nome'), '[]') from (select jsonb_build_object('nome', wpp_nome(enviado_por), 'enviadas', count(*), 'conversas', count(distinct conversa_id)) x
                        from wpp_mensagens where direcao = 'saida' and not automatica and enviado_por is not null and criado_em >= i and criado_em < f group by enviado_por) s),
    'por_etapa', (select coalesce(jsonb_object_agg(etapa, n), '{}') from (select etapa, count(*) n from wpp_conversas group by etapa) s),
    'eventos_pendentes', (select count(*) from wpp_webhook_eventos where processado_em is null),
    'eventos_com_erro', (select count(*) from wpp_webhook_eventos where processado_em is null and erro is not null));
end $$;

-- configurações (só administração)
create or replace function wpp_salvar_config(p jsonb) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare antes boolean := wpp_ligado();
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  update wpp_config set
    ativo = coalesce((p->>'ativo')::boolean, ativo), auto_resposta = coalesce((p->>'auto_resposta')::boolean, auto_resposta),
    recepcao_perfil_id = case when p ? 'recepcao_perfil_id' then nullif(p->>'recepcao_perfil_id', '')::uuid else recepcao_perfil_id end,
    alerta_perfil_id = case when p ? 'alerta_perfil_id' then nullif(p->>'alerta_perfil_id', '')::uuid else alerta_perfil_id end,
    alerta_minutos = coalesce((p->>'alerta_minutos')::int, alerta_minutos), horario = coalesce(p->'horario', horario),
    msg_boas_vindas = coalesce(nullif(trim(p->>'msg_boas_vindas'), ''), msg_boas_vindas), msg_menu = coalesce(nullif(trim(p->>'msg_menu'), ''), msg_menu),
    msg_fora_horario = coalesce(nullif(trim(p->>'msg_fora_horario'), ''), msg_fora_horario), atualizado_em = now(), atualizado_por = auth.uid()
   where id = 1;
  if p ? 'conta' then
    update wpp_contas set nome = coalesce(nullif(trim(p->'conta'->>'nome'), ''), nome), numero_exibicao = coalesce(nullif(trim(p->'conta'->>'numero_exibicao'), ''), numero_exibicao),
      teste = coalesce((p->'conta'->>'teste')::boolean, teste) where id = (select conta_id from wpp_config where id = 1);
  end if;
  perform wpp_auditar(null, case when antes is distinct from wpp_ligado() then case when wpp_ligado() then 'modulo_ligado' else 'modulo_desligado' end else 'config' end, p - 'msg_boas_vindas' - 'msg_menu' - 'msg_fora_horario');
end $$;
create or replace function wpp_salvar_membros(p_departamento uuid, p_perfis uuid[]) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  if exists (select 1 from unnest(p_perfis) x left join perfis p on p.id = x where p.id is null or p.papel::text not in ('admin', 'vendedor')) then raise exception 'Só administradores e vendedoras entram nos departamentos do WhatsApp.'; end if;
  delete from wpp_departamento_membros where departamento_id = p_departamento and perfil_id <> all (p_perfis);
  insert into wpp_departamento_membros select p_departamento, x from unnest(p_perfis) x on conflict do nothing;
  perform wpp_auditar(null, 'membros', jsonb_build_object('departamento', p_departamento, 'perfis', p_perfis));
end $$;
create or replace function wpp_salvar_resposta(p_id uuid, p jsonb, p_apagar boolean default false) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare i uuid := p_id;
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  if p_apagar then update wpp_respostas_rapidas set ativo = false where id = p_id; return p_id; end if;
  if i is null then insert into wpp_respostas_rapidas (atalho, titulo, texto) values (lower(trim(p->>'atalho')), trim(p->>'titulo'), trim(p->>'texto')) returning id into i;
  else update wpp_respostas_rapidas set atalho = lower(trim(p->>'atalho')), titulo = trim(p->>'titulo'), texto = trim(p->>'texto'), ativo = true where id = i; end if;
  return i;
end $$;
create or replace function wpp_salvar_etiqueta(p_id uuid, p_nome text, p_cor text, p_ativo boolean default true) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare i uuid := p_id;
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  if i is null then insert into wpp_etiquetas (nome, cor) values (trim(p_nome), p_cor) returning id into i;
  else update wpp_etiquetas set nome = trim(p_nome), cor = p_cor, ativo = p_ativo where id = i; end if;
  return i;
end $$;
-- nova tentativa dos avisos do webhook que deram erro (administração, na tela de Configurações)
create or replace function wpp_reprocessar_eventos() returns int
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  update wpp_webhook_eventos set tentativas = 0 where processado_em is null;
  return wpp_processar_eventos(200);
end $$;
create or replace function wpp_status_tecnico() returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  return jsonb_build_object('cron', exists (select 1 from cron.job where jobname = 'jcn-whatsapp'),
    'segredo', exists (select 1 from vault.decrypted_secrets where name = 'wpp_segredo_interno'),
    'ultimo_evento', (select max(recebido_em) from wpp_webhook_eventos),
    'eventos_pendentes', (select count(*) from wpp_webhook_eventos where processado_em is null),
    'ultimo_erro_evento', (select erro from wpp_webhook_eventos where erro is not null order by id desc limit 1),
    'fila_envio', (select count(*) from wpp_mensagens where status = 'enviando'),
    'midias_pendentes', (select count(*) from wpp_midias where status = 'pendente' and origem = 'entrada'),
    'ultimo_erro_envio', (select erro_codigo || ' · ' || erro_texto from wpp_mensagens where status = 'erro' order by criado_em desc limit 1),
    'modelos', (select count(*) from wpp_modelos where status = 'APPROVED'), 'modelos_em', (select max(sincronizado_em) from wpp_modelos));
end $$;
revoke all on function wpp_assumir(uuid), wpp_transferir(uuid, uuid, uuid, text), wpp_mudar_status(uuid, text), wpp_mover_etapa(uuid, text), wpp_marcar_lida(uuid), wpp_anotar(uuid, text),
  wpp_etiquetar(uuid, uuid, boolean), wpp_estou_vendo(uuid), wpp_sai_da_conversa(uuid), wpp_salvar_contato(uuid, jsonb), wpp_vincular_prospect(uuid, uuid), wpp_cadastrar_prospect(uuid, jsonb),
  wpp_painel(uuid), wpp_preparar_envio(uuid, jsonb), wpp_reenviar(uuid), wpp_novidades(timestamptz), wpp_relatorio(date, date), wpp_salvar_config(jsonb), wpp_salvar_membros(uuid, uuid[]),
  wpp_salvar_resposta(uuid, jsonb, boolean), wpp_salvar_etiqueta(uuid, text, text, boolean), wpp_reprocessar_eventos(), wpp_status_tecnico(),
  wpp_admin(), wpp_ligado(), wpp_acesso(), wpp_posso_ver(uuid), wpp_meus_departamentos(), wpp_achar_prospect(text), wpp_no_horario(timestamptz), wpp_nome(uuid) from public, anon;
grant execute on function wpp_assumir(uuid), wpp_transferir(uuid, uuid, uuid, text), wpp_mudar_status(uuid, text), wpp_mover_etapa(uuid, text), wpp_marcar_lida(uuid), wpp_anotar(uuid, text),
  wpp_etiquetar(uuid, uuid, boolean), wpp_estou_vendo(uuid), wpp_sai_da_conversa(uuid), wpp_salvar_contato(uuid, jsonb), wpp_vincular_prospect(uuid, uuid), wpp_cadastrar_prospect(uuid, jsonb),
  wpp_painel(uuid), wpp_preparar_envio(uuid, jsonb), wpp_reenviar(uuid), wpp_novidades(timestamptz), wpp_relatorio(date, date), wpp_salvar_config(jsonb), wpp_salvar_membros(uuid, uuid[]),
  wpp_salvar_resposta(uuid, jsonb, boolean), wpp_salvar_etiqueta(uuid, text, text, boolean), wpp_reprocessar_eventos(), wpp_status_tecnico(),
  wpp_admin(), wpp_ligado(), wpp_acesso(), wpp_posso_ver(uuid), wpp_meus_departamentos(), wpp_no_horario(timestamptz) to authenticated;
revoke all on function wpp_achar_prospect(text), wpp_nome(uuid) from authenticated;

-- 14. PASTA PRIVADA DAS MÍDIAS: <conversa>/entrada/... (baixadas da Meta) e <conversa>/saida/... (enviadas pela equipe)
insert into storage.buckets (id, name, public, file_size_limit) values ('whatsapp', 'whatsapp', false, 52428800)
on conflict (id) do nothing;
drop policy if exists wpp_arquivos_ler on storage.objects;
create policy wpp_arquivos_ler on storage.objects for select to authenticated using (
  bucket_id = 'whatsapp' and (storage.foldername(name))[1] ~ '^[0-9a-f-]{36}$' and wpp_posso_ver(((storage.foldername(name))[1])::uuid));
drop policy if exists wpp_arquivos_enviar on storage.objects;
create policy wpp_arquivos_enviar on storage.objects for insert to authenticated with check (
  bucket_id = 'whatsapp' and (storage.foldername(name))[2] = 'saida' and (storage.foldername(name))[1] ~ '^[0-9a-f-]{36}$' and wpp_posso_ver(((storage.foldername(name))[1])::uuid));

-- 15. RELÓGIO (a cada minuto): reprocessa avisos com erro, avisa a Katia se ninguém assumiu, e chama a função de envio
-- se houver fila (novas tentativas). O endereço das funções do Supabase fica em wpp_config.url_funcoes.
alter table wpp_config add column if not exists url_funcoes text default 'https://kazrmgbqrfanhbtdxidi.supabase.co/functions/v1' check (url_funcoes ~ '^https?://');
create or replace function wpp_relogio() returns void
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare cfg wpp_config; c record; seg text;
begin
  select * into cfg from wpp_config where id = 1;
  perform wpp_processar_eventos(100);
  delete from wpp_presenca where visto_em < now() - interval '10 minutes';
  if not cfg.ativo then return; end if;
  -- ninguém assumiu a conversa nova a tempo (contando só o horário comercial)
  if cfg.alerta_perfil_id is not null and wpp_no_horario(now()) then
    for c in select v.*, coalesce(k.nome, k.nome_perfil, 'Cliente') as quem, k.telefone from wpp_conversas v join wpp_contatos k on k.id = v.contato_id
              where v.status = 'nova' and v.assumida_em is null and v.alerta_enviado_em is null
                and greatest(v.aberta_em, coalesce(v.ultima_entrada_em, v.aberta_em)) < now() - make_interval(mins => cfg.alerta_minutos) loop
      perform tg_avisar_pessoa(cfg.alerta_perfil_id, 'vendas', '⏰ <b>Conversa de WhatsApp esperando</b> há mais de ' || cfg.alerta_minutos || ' min sem ninguém assumir'
        || E'\nCliente: ' || tg_esc(c.quem) || ' · ' || tg_tel(substr(c.telefone, 3)) || coalesce(E'\nNa fila de: ' || tg_esc(wpp_nome(c.responsavel_id)), ''));
      update wpp_conversas set alerta_enviado_em = now(), atualizado_em = now() where id = c.id;
      insert into wpp_auditoria (conversa_id, acao, detalhe) values (c.id, 'alerta_sem_assumir', jsonb_build_object('para', cfg.alerta_perfil_id));
    end loop;
  end if;
  -- fila de envio e mídias para baixar: cutuca a função "wpp-api" (que tem o token)
  if exists (select 1 from wpp_mensagens where status = 'enviando' and (proxima_tentativa is null or proxima_tentativa <= now()))
     or exists (select 1 from wpp_midias where status = 'pendente' and origem = 'entrada' and tentativas < 6) then
    select decrypted_secret into seg from vault.decrypted_secrets where name = 'wpp_segredo_interno' order by created_at desc limit 1;
    if seg is not null and cfg.url_funcoes is not null then
      perform net.http_post(url := cfg.url_funcoes || '/wpp-api', body := '{"acao":"trabalhar"}'::jsonb,
                            headers := jsonb_build_object('Content-Type', 'application/json', 'x-wpp-segredo', seg), timeout_milliseconds := 30000);
    end if;
  end if;
end $$;
revoke all on function wpp_relogio() from public, anon, authenticated;
-- segredo interno entre o relógio do banco e a função wpp-api (gerado aqui, nunca sai do servidor)
do $$ begin
  if not exists (select 1 from vault.secrets where name = 'wpp_segredo_interno') then
    perform vault.create_secret(encode(gen_random_bytes(32), 'hex'), 'wpp_segredo_interno', 'Relógio do banco -> função wpp-api (WhatsApp)');
  end if;
end $$;
create or replace function wpp_segredo_interno() returns text
language sql stable security definer set search_path = public, pg_temp as $$
  select decrypted_secret from vault.decrypted_secrets where name = 'wpp_segredo_interno' order by created_at desc limit 1
$$;
revoke all on function wpp_segredo_interno() from public, anon, authenticated;
grant execute on function wpp_segredo_interno() to service_role;
select cron.schedule('jcn-whatsapp', '* * * * *', $$select wpp_relogio();$$);

-- 16. TEMPO REAL: a tela é avisada quando uma conversa muda (as regras acima filtram quem recebe)
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'wpp_conversas') then
    execute 'alter publication supabase_realtime add table wpp_conversas';
  end if;
end $$;

-- 17. CONFERÊNCIA: deve mostrar 18 tabelas, 1 tarefa no relógio e a pasta "whatsapp"
select (select count(*) from information_schema.tables where table_schema = 'public' and table_name like 'wpp\_%') as tabelas,
       (select count(*) from cron.job where jobname = 'jcn-whatsapp') as relogio,
       (select count(*) from storage.buckets where id = 'whatsapp') as pasta,
       (select ativo from wpp_config) as modulo_ligado;
