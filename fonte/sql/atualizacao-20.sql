-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 20 DO BANCO: WHATSAPP, NOVO FLUXO DA PRIMEIRA MENSAGEM
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 17 a 19.
--  * Não apaga conversas, etiquetas nem configurações. Acrescenta a coluna wpp_config.opcoes (as opções rápidas, editáveis
--    em WhatsApp > Configurações) e as etiquetas "Já é cliente" e "Outra área".
--  * Boas-vindas e texto das opções: trocados pelos novos SÓ se ainda estiverem com o texto original de fábrica.
--  * Fluxo: boas-vindas -> (fora do horário: aviso de horário) -> lista com as 4 opções. Ao escolher: resposta da opção,
--    etiqueta e departamento. Não repete saudação/opções se a pessoa já escolheu ou se um atendente já assumiu.
-- =====================================================================

-- 1. OPÇÕES RÁPIDAS EDITÁVEIS
alter table wpp_config add column if not exists opcoes jsonb not null default '[]';
alter table wpp_config drop constraint if exists wpp_config_opcoes_lista;
alter table wpp_config add constraint wpp_config_opcoes_lista check (jsonb_typeof(opcoes) = 'array');
update wpp_config set opcoes = '[{"id": "revenda", "titulo": "Revenda / lojista", "descricao": "Quero catálogo e orçamento", "departamento": "vendas", "etiqueta": "Revenda", "resposta": "Perfeito! Nosso atendimento de revenda é por região:\n• Elaine — (17) 99151-9932 — SP: Capital e Grande SP, Vale do Paraíba, Campinas, Ribeirão Preto e São José do Rio Preto; PR e RJ\n• Cidinha — (17) 99659-1604 — SP: Baixada Santista, Bauru/Marília, Sorocaba e Presidente Prudente/Araçatuba; MG e ES\n• Mariana — (17) 99716-4377 — Norte, Nordeste, RS, SC, MT, MS, GO e DF\nMe passa por favor seu nome, empresa e CNPJ, cidade/UF, produto ou linha que procura e quantidade aproximada, que já direcionamos para a responsável pela sua região. Se preferir, pode chamar direto a responsável no número acima."}, {"id": "cliente", "titulo": "Já sou cliente", "descricao": "Pedido, entrega ou assistência", "departamento": "pedidos", "etiqueta": "Já é cliente", "resposta": "Certo! Me passa por favor seu nome, empresa, número do pedido ou da nota (se tiver) e o assunto: entrega, assistência, financeiro ou outro."}, {"id": "consumidor", "titulo": "Consumidor final", "descricao": "Quero saber onde comprar", "departamento": "recepcao", "etiqueta": "Consumidor final", "resposta": "Obrigado pelo interesse! Nossa venda é para lojistas. Me fala sua cidade/UF e o produto que procura que indicamos onde encontrar."}, {"id": "outra", "titulo": "Outra área", "descricao": "RH, fornecedor ou outros assuntos", "departamento": "recepcao", "etiqueta": "Outra área", "resposta": "Certo! Me passa seu nome, empresa (se tiver) e o assunto, que direcionamos para a área responsável."}]'::jsonb where id = 1 and opcoes = '[]'::jsonb;

-- 2. TEXTOS NOVOS (só onde ainda está o texto de fábrica) e novos padrões
update wpp_config set msg_boas_vindas = 'Olá! Bem-vindo à JCN Gourmet 👋
Somos fabricantes de fogões industriais e gourmet, fornos, chapeiras e equipamentos em inox, com venda para lojistas e envio para todo o Brasil.' where id = 1 and msg_boas_vindas = 'Olá! Aqui é a JCN Gourmet, fábrica de fogões em Catanduva/SP. Obrigado por chamar! 😊

Para agilizar, mande por favor:
• seu nome
• empresa
• cidade/UF
• o que você procura';
update wpp_config set msg_menu = 'Para te direcionar ao atendimento certo, escolha uma opção:' where id = 1 and msg_menu = 'Ou escolha uma opção abaixo:';
alter table wpp_config alter column msg_boas_vindas set default 'Olá! Bem-vindo à JCN Gourmet 👋
Somos fabricantes de fogões industriais e gourmet, fornos, chapeiras e equipamentos em inox, com venda para lojistas e envio para todo o Brasil.';
alter table wpp_config alter column msg_menu set default 'Para te direcionar ao atendimento certo, escolha uma opção:';

-- 3. ETIQUETAS DAS OPÇÕES (as que faltam)
insert into wpp_etiquetas (nome, cor) values ('Já é cliente', '#1E7A46'), ('Outra área', '#5F5C58'), ('Revenda', '#233B72'), ('Consumidor final', '#9A6200')
on conflict (nome) do nothing;

-- 4. MENSAGENS AUTOMÁTICAS NA ORDEM CERTA (cada uma com a hora exata, para sair na ordem em que entrou na fila)
create or replace function wpp_fila_auto(p_conversa uuid, p_tipo text, p_texto text, p_conteudo jsonb default null) returns uuid
language sql security definer set search_path = public, pg_temp as $$
  insert into wpp_mensagens (conversa_id, direcao, tipo, texto, status, automatica, conteudo, criado_em) values (p_conversa, 'saida', p_tipo, p_texto, 'enviando', true, p_conteudo, clock_timestamp()) returning id
$$;
revoke all on function wpp_fila_auto(uuid, text, text, jsonb) from public, anon, authenticated;

-- 5. A LISTA ENVIADA AO CLIENTE VEM DAS OPÇÕES DA CONFIGURAÇÃO
create or replace function wpp_menu_opcoes() returns jsonb language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', 'op:' || (o->>'id'), 'title', left(o->>'titulo', 24), 'description', left(coalesce(o->>'descricao', ''), 72)) order by n), '[]')
    from wpp_config c, jsonb_array_elements(c.opcoes) with ordinality x(o, n) where c.id = 1
$$;

-- 6. ENTRADA: saudação, aviso de horário, opções e resposta de cada opção
create or replace function wpp_registrar_entrada(p_conta uuid, p_wa_id text, p_nome text, m jsonb) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare cfg wpp_config; ct wpp_contatos; cv wpp_conversas; nova boolean := false; mid uuid; md uuid; tp text; tx text; obj jsonb;
        em timestamptz := to_timestamp(coalesce(nullif(m->>'timestamp', '')::bigint, extract(epoch from now())::bigint)); rec uuid; dep uuid; aviso text;
        ja_escolheu boolean := false; ja_assumida boolean := false; fora_enviado boolean := false; escolha text; op jsonb; dep_op uuid; etq uuid;
begin
  select * into cfg from wpp_config where id = 1;
  -- contato já criado com outro wa_id para o mesmo telefone: passa a usar o wa_id que a Meta mandou
  if not exists (select 1 from wpp_contatos where wa_id = p_wa_id) then
    update wpp_contatos set wa_id = p_wa_id
     where id = (select id from wpp_contatos where telefone = wpp_normalizar(p_wa_id) order by criado_em limit 1);
  end if;
  -- contato
  insert into wpp_contatos (wa_id, telefone, nome_perfil, prospect_id) values (p_wa_id, wpp_normalizar(p_wa_id), left(p_nome, 120), wpp_achar_prospect(p_wa_id))
  on conflict (wa_id) do update set nome_perfil = coalesce(excluded.nome_perfil, wpp_contatos.nome_perfil), prospect_id = coalesce(wpp_contatos.prospect_id, excluded.prospect_id)
  returning * into ct;
  -- mensagem repetida: não faz nada
  if exists (select 1 from wpp_mensagens where wamid = m->>'id') then return null; end if;
  rec := cfg.recepcao_perfil_id; select id into dep from wpp_departamentos where chave = 'recepcao';
  select * into cv from wpp_conversas where conta_id = p_conta and contato_id = ct.id for update;
  -- antes de reabrir: a pessoa já escolheu uma opção ou um atendente já assumiu? (então não repete saudação nem opções)
  ja_escolheu := cv.id is not null and cv.assunto is not null;
  ja_assumida := cv.id is not null and cv.assumida_em is not null;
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
      assunto = case when tp = 'interactive' and coalesce(m->'interactive'->'list_reply'->>'id', '') ~ '^(menu|op):' then left(m->'interactive'->'list_reply'->>'title', 80) else assunto end,
      atualizado_em = now()
   where id = cv.id returning * into cv;
  -- respostas automáticas e avisos (só com o módulo ligado e para mensagem recente: evento velho reprocessado não dispara nada)
  -- opção escolhida na lista (op:<id>): etiqueta, departamento e resposta da opção, só na primeira escolha e sem atendente
  escolha := case when tp = 'interactive' then coalesce(m->'interactive'->'list_reply'->>'id', m->'interactive'->'button_reply'->>'id') end;
  if escolha like 'op:%' then
    select o into op from jsonb_array_elements(coalesce(cfg.opcoes, '[]')) o where o->>'id' = substr(escolha, 4) limit 1;
  end if;
  if op is not null and not ja_escolheu and cv.assumida_em is null then
    select id into dep_op from wpp_departamentos where chave = op->>'departamento' and ativo;
    if dep_op is not null then update wpp_conversas set departamento_id = dep_op where id = cv.id; end if;
    if nullif(trim(coalesce(op->>'etiqueta', '')), '') is not null then
      insert into wpp_etiquetas (nome) values (left(trim(op->>'etiqueta'), 40)) on conflict (nome) do nothing;
      select id into etq from wpp_etiquetas where nome = left(trim(op->>'etiqueta'), 40);
      insert into wpp_conversa_etiquetas values (cv.id, etq) on conflict do nothing;
    end if;
    insert into wpp_auditoria (conversa_id, acao, detalhe) values (cv.id, 'opcao_escolhida', jsonb_build_object('opcao', op->>'id', 'departamento', op->>'departamento', 'etiqueta', op->>'etiqueta'));
  end if;
  -- respostas automáticas e avisos (só com o módulo ligado e para mensagem recente: evento velho reprocessado não dispara nada)
  if cfg.ativo and em > now() - interval '1 hour' then
    if nova then
      -- saudação e opções: só se a pessoa ainda não escolheu uma opção e nenhum atendente assumiu
      if cfg.auto_resposta and not ja_escolheu and not ja_assumida then
        perform wpp_fila_auto(cv.id, 'texto', cfg.msg_boas_vindas);
        if not wpp_no_horario(em) and (cv.fora_horario_em is null or cv.fora_horario_em < now() - interval '12 hours') then
          perform wpp_fila_auto(cv.id, 'texto', cfg.msg_fora_horario);           -- fora do horário: antes das opções
          update wpp_conversas set fora_horario_em = now() where id = cv.id;
          fora_enviado := true;
        end if;
        if jsonb_array_length(wpp_menu_opcoes()) > 0 then
          perform wpp_fila_auto(cv.id, 'interativo', cfg.msg_menu, jsonb_build_object('lista', wpp_menu_opcoes()));
        end if;
      end if;
      aviso := '💬 <b>Conversa nova no WhatsApp</b>' || E'\n' || tg_esc(coalesce(ct.nome, ct.nome_perfil, 'Cliente')) || ' · ' || tg_tel(substr(ct.telefone, 3))
        || coalesce(E'\nPossível cliente: <b>' || tg_esc((select loja || ' (' || cidade || '/' || uf || ')' from prospects where id = ct.prospect_id)) || '</b>', '')
        || coalesce(E'\nJá atendido por: ' || tg_esc(wpp_nome(cv.sugestao_perfil_id)) || ' (sugestão de transferência)', '')
        || E'\n' || tg_esc(left(coalesce(tx, ''), 200));
      if rec is not null then perform tg_avisar_pessoa(rec, 'vendas', aviso, 'wpp:' || cv.id); end if;
    end if;
    if cfg.auto_resposta and op is not null and not ja_escolheu and cv.assumida_em is null and nullif(trim(coalesce(op->>'resposta', '')), '') is not null then
      perform wpp_fila_auto(cv.id, 'texto', left(op->>'resposta', 4096));
    end if;
    if cfg.auto_resposta and not fora_enviado and not wpp_no_horario(em) and (cv.fora_horario_em is null or cv.fora_horario_em < now() - interval '12 hours') then
      perform wpp_fila_auto(cv.id, 'texto', cfg.msg_fora_horario);
      update wpp_conversas set fora_horario_em = now() where id = cv.id;
    end if;
  end if;
  insert into wpp_auditoria (conversa_id, acao, detalhe) select cv.id, 'conversa_aberta', jsonb_build_object('reaberta', cv.criado_em < now() - interval '5 seconds') where nova;
  return mid;
end $$;
revoke all on function wpp_registrar_entrada(uuid, text, text, jsonb) from public, anon, authenticated;
grant execute on function wpp_registrar_entrada(uuid, text, text, jsonb) to service_role;

-- 7. CONFIGURAÇÕES: salvar as opções rápidas
create or replace function wpp_salvar_config(p jsonb) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare antes boolean := wpp_ligado(); o jsonb; ops jsonb;
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  -- opções rápidas: até 10, cada uma com id, título (até 24 letras), descrição (até 72), resposta, departamento e etiqueta
  if p ? 'opcoes' then
    ops := '[]';
    if jsonb_typeof(p->'opcoes') <> 'array' or jsonb_array_length(p->'opcoes') > 10 then raise exception 'As opções rápidas vão de 0 a 10.'; end if;
    for o in select * from jsonb_array_elements(p->'opcoes') loop
      if length(trim(coalesce(o->>'titulo', ''))) not between 1 and 24 then raise exception 'O título de cada opção precisa ter de 1 a 24 letras (limite do WhatsApp): "%".', o->>'titulo'; end if;
      if length(trim(coalesce(o->>'descricao', ''))) > 72 then raise exception 'A descrição de cada opção pode ter até 72 letras: "%".', o->>'titulo'; end if;
      if length(coalesce(o->>'resposta', '')) > 2000 then raise exception 'A resposta de cada opção pode ter até 2000 letras.'; end if;
      if nullif(o->>'departamento', '') is not null and not exists (select 1 from wpp_departamentos where chave = o->>'departamento') then raise exception 'Departamento inválido na opção "%".', o->>'titulo'; end if;
      if length(trim(coalesce(o->>'etiqueta', ''))) > 40 then raise exception 'A etiqueta pode ter até 40 letras.'; end if;
      ops := ops || jsonb_build_array(jsonb_build_object(
        'id', coalesce(nullif(regexp_replace(lower(coalesce(o->>'id', '')), '[^a-z0-9_]', '', 'g'), ''), 'op' || (jsonb_array_length(ops) + 1)),
        'titulo', trim(o->>'titulo'), 'descricao', trim(coalesce(o->>'descricao', '')), 'resposta', coalesce(o->>'resposta', ''),
        'departamento', nullif(o->>'departamento', ''), 'etiqueta', nullif(trim(coalesce(o->>'etiqueta', '')), '')));
    end loop;
    if (select count(distinct x->>'id') from jsonb_array_elements(ops) x) <> jsonb_array_length(ops) then raise exception 'Duas opções com o mesmo código.'; end if;
    update wpp_config set opcoes = ops where id = 1;
  end if;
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
  perform wpp_auditar(null, case when antes is distinct from wpp_ligado() then case when wpp_ligado() then 'modulo_ligado' else 'modulo_desligado' end else 'config' end, p - 'msg_boas_vindas' - 'msg_menu' - 'msg_fora_horario' - 'opcoes');
end $$;

-- 8. CONFERÊNCIA
select jsonb_array_length(opcoes) as opcoes, left(msg_boas_vindas, 40) as boas_vindas, msg_menu from wpp_config;
