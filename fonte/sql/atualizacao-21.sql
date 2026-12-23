-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 21 DO BANCO: WHATSAPP, SEGUNDO NÍVEL DE OPÇÕES (REGIÕES DA REVENDA)
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 17 a 20.
--  * Não apaga conversas, etiquetas nem configurações. Acrescenta a coluna wpp_conversas.opcao (caminho escolhido,
--    ex.: "revenda" e depois "revenda/sp_capital") e o segundo nível na opção "Revenda / lojista" (só se ainda não tiver).
--  * Opção com sub-opções: em vez da resposta única, o cliente recebe uma segunda lista. Ao escolher, recebe a resposta
--    da sub-opção e a conversa é atribuída à pessoa indicada (com registro de transferência e aviso no Telegram).
--  * Não repete: uma segunda escolha (de opção ou de região) não gera nova resposta; nada é enviado se alguém já assumiu.
--  * Tudo editável em WhatsApp > Configurações > Opções rápidas.
-- =====================================================================

-- 1. CAMINHO ESCOLHIDO NA CONVERSA
alter table wpp_conversas add column if not exists opcao text;
alter table wpp_conversas drop constraint if exists wpp_conversas_opcao_tam;
alter table wpp_conversas add constraint wpp_conversas_opcao_tam check (length(opcao) <= 100);

-- 2. SEGUNDO NÍVEL DA REVENDA (só se a opção "revenda" existir e ainda não tiver sub-opções)
update wpp_config set opcoes = (
  select jsonb_agg(case when o->>'id' = 'revenda' and not (o ? 'subopcoes') then o || jsonb_build_object(
      'sub_texto', 'Perfeito! Escolha a sua região:',
      'subopcoes', jsonb_build_array(
        jsonb_build_object('id', 'sp_capital', 'titulo', 'SP Capital e Campinas', 'descricao', 'Vale do Paraíba, Ribeirão Preto, São José do Rio Preto, PR e RJ', 'responsavel', null,
          'resposta', 'Sua região é atendida pela Elaine — (17) 99151-9932 — SP: Capital e Grande SP, Vale do Paraíba, Campinas, Ribeirão Preto e São José do Rio Preto; PR e RJ. Me passa por favor seu nome, empresa e CNPJ, cidade/UF, produto ou linha que procura e quantidade aproximada, que já direcionamos para ela. Se preferir, pode chamar direto no número acima.'),
        jsonb_build_object('id', 'sp_litoral', 'titulo', 'SP Litoral e Sorocaba', 'descricao', 'Baixada Santista, Bauru/Marília, Presidente Prudente, MG e ES', 'responsavel', null,
          'resposta', 'Sua região é atendida pela Cidinha — (17) 99659-1604 — SP: Baixada Santista, Bauru/Marília, Sorocaba e Presidente Prudente/Araçatuba; MG e ES. Me passa por favor seu nome, empresa e CNPJ, cidade/UF, produto ou linha que procura e quantidade aproximada, que já direcionamos para ela. Se preferir, pode chamar direto no número acima.'),
        jsonb_build_object('id', 'outras', 'titulo', 'Outras regiões do Brasil', 'descricao', 'Norte, Nordeste, Centro-Oeste e Sul (RS e SC)', 'responsavel', null,
          'resposta', 'Sua região é atendida pela Mariana — (17) 99716-4377 — Norte, Nordeste, Centro-Oeste (MT, MS, GO, DF), RS e SC. Me passa por favor seu nome, empresa e CNPJ, cidade/UF, produto ou linha que procura e quantidade aproximada, que já direcionamos para ela. Se preferir, pode chamar direto no número acima.')))
    else o end order by n)
  from jsonb_array_elements(opcoes) with ordinality x(o, n))
 where id = 1 and exists (select 1 from jsonb_array_elements(opcoes) o where o->>'id' = 'revenda' and not (o ? 'subopcoes'));

-- 2b. VENDEDORA DE CADA REGIÃO (só onde ainda está vazio): Elaine, Cidinha e Mariana, pelo nome no cadastro
update wpp_config set opcoes = (
  select jsonb_agg(case when o->>'id' = 'revenda' and jsonb_typeof(o->'subopcoes') = 'array' then jsonb_set(o, '{subopcoes}', (
      select coalesce(jsonb_agg(case when nullif(s->>'responsavel', '') is null and s->>'id' in ('sp_capital', 'sp_litoral', 'outras') then s || jsonb_build_object('responsavel', (
          select p.id::text from perfis p where p.ativo and p.papel::text = 'vendedor'
             and upper(p.nome) like case s->>'id' when 'sp_capital' then 'ELAINE%' when 'sp_litoral' then 'CIDINHA%' else 'MARIANA%' end limit 1))
        else s end order by m), '[]') from jsonb_array_elements(o->'subopcoes') with ordinality y(s, m)))
    else o end order by n)
  from jsonb_array_elements(opcoes) with ordinality x(o, n))
 where id = 1 and jsonb_array_length(opcoes) > 0;

-- 3. ENTRADA: saudação, aviso de horário, opções, segundo nível e atribuição à vendedora da região
create or replace function wpp_registrar_entrada(p_conta uuid, p_wa_id text, p_nome text, m jsonb) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare cfg wpp_config; ct wpp_contatos; cv wpp_conversas; nova boolean := false; mid uuid; md uuid; tp text; tx text; obj jsonb;
        em timestamptz := to_timestamp(coalesce(nullif(m->>'timestamp', '')::bigint, extract(epoch from now())::bigint)); rec uuid; dep uuid; aviso text;
        ja_escolheu boolean := false; ja_assumida boolean := false; fora_enviado boolean := false; escolha text; op jsonb; dep_op uuid; etq uuid;
        opcao_antes text; op_ok boolean := false; sub jsonb; sub_ok boolean := false; resp_sub uuid; subs jsonb;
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
  opcao_antes := cv.opcao;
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
  -- escolha na lista: "op:<opção>" (primeiro nível) ou "sub:<opção>:<sub-opção>" (segundo nível)
  escolha := case when tp = 'interactive' then coalesce(m->'interactive'->'list_reply'->>'id', m->'interactive'->'button_reply'->>'id') end;
  if escolha like 'op:%' then
    select o into op from jsonb_array_elements(coalesce(cfg.opcoes, '[]')) o where o->>'id' = substr(escolha, 4) limit 1;
    op_ok := op is not null and not ja_escolheu and cv.assumida_em is null;
  elsif escolha like 'sub:%' then
    select o into op from jsonb_array_elements(coalesce(cfg.opcoes, '[]')) o where o->>'id' = split_part(escolha, ':', 2) limit 1;
    if op is not null and jsonb_typeof(op->'subopcoes') = 'array' then
      select s into sub from jsonb_array_elements(op->'subopcoes') s where s->>'id' = split_part(escolha, ':', 3) limit 1;
    end if;
    -- só vale logo depois de escolher a opção-mãe, uma vez, e sem atendente
    sub_ok := sub is not null and opcao_antes is not distinct from (op->>'id') and cv.assumida_em is null;
  end if;
  select id into dep_op from wpp_departamentos where chave = op->>'departamento' and ativo;
  if (op_ok or sub_ok) and nullif(trim(coalesce(op->>'etiqueta', '')), '') is not null then
    insert into wpp_etiquetas (nome) values (left(trim(op->>'etiqueta'), 40)) on conflict (nome) do nothing;
    select id into etq from wpp_etiquetas where nome = left(trim(op->>'etiqueta'), 40);
    insert into wpp_conversa_etiquetas values (cv.id, etq) on conflict do nothing;
  end if;
  if op_ok then
    update wpp_conversas set departamento_id = coalesce(dep_op, departamento_id), opcao = left(op->>'id', 100) where id = cv.id;
    insert into wpp_auditoria (conversa_id, acao, detalhe) values (cv.id, 'opcao_escolhida', jsonb_build_object('opcao', op->>'id', 'departamento', op->>'departamento', 'etiqueta', op->>'etiqueta'));
  end if;
  if sub_ok then
    select id into resp_sub from perfis where id = (case when coalesce(sub->>'responsavel', '') ~ '^[0-9a-f-]{36}$' then (sub->>'responsavel')::uuid end) and ativo and papel::text in ('admin', 'vendedor');
    update wpp_conversas set opcao = left((op->>'id') || '/' || (sub->>'id'), 100), assunto = left(coalesce(op->>'titulo', '') || ' · ' || coalesce(sub->>'titulo', ''), 80),
        departamento_id = coalesce(dep_op, departamento_id),
        responsavel_anterior = case when resp_sub is not null and resp_sub is distinct from responsavel_id then responsavel_id else responsavel_anterior end,
        responsavel_id = coalesce(resp_sub, responsavel_id), atualizado_em = now()
     where id = cv.id;
    if resp_sub is not null and resp_sub is distinct from cv.responsavel_id then
      insert into wpp_transferencias (conversa_id, de_perfil_id, para_perfil_id, de_departamento, para_departamento, motivo, feita_por)
      values (cv.id, cv.responsavel_id, resp_sub, cv.departamento_id, coalesce(dep_op, cv.departamento_id), left('Escolha do cliente no WhatsApp: ' || coalesce(sub->>'titulo', ''), 500), null);
    end if;
    insert into wpp_auditoria (conversa_id, acao, detalhe) values (cv.id, 'subopcao_escolhida', jsonb_build_object('opcao', op->>'id', 'subopcao', sub->>'id', 'responsavel', resp_sub));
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
    if cfg.auto_resposta and op_ok then
      subs := case when jsonb_typeof(op->'subopcoes') = 'array' then op->'subopcoes' else '[]' end;
      if jsonb_array_length(subs) > 0 then                 -- segundo nível: manda a lista de sub-opções no lugar da resposta
        perform wpp_fila_auto(cv.id, 'interativo', coalesce(nullif(trim(coalesce(op->>'sub_texto', '')), ''), 'Escolha uma opção:'), jsonb_build_object('lista',
          (select jsonb_agg(jsonb_build_object('id', 'sub:' || (op->>'id') || ':' || (s->>'id'), 'title', left(s->>'titulo', 24), 'description', left(coalesce(s->>'descricao', ''), 72)) order by k)
             from jsonb_array_elements(subs) with ordinality z(s, k))));
      elsif nullif(trim(coalesce(op->>'resposta', '')), '') is not null then
        perform wpp_fila_auto(cv.id, 'texto', left(op->>'resposta', 4096));
      end if;
    end if;
    if cfg.auto_resposta and sub_ok and nullif(trim(coalesce(sub->>'resposta', '')), '') is not null then
      perform wpp_fila_auto(cv.id, 'texto', left(sub->>'resposta', 4096));
    end if;
    if sub_ok and resp_sub is not null and resp_sub is distinct from cv.responsavel_id then
      perform tg_avisar_pessoa(resp_sub, 'vendas', '💬 <b>Conversa de WhatsApp para você</b>' || E'\n' || tg_esc(coalesce(ct.nome, ct.nome_perfil, 'Cliente')) || ' · ' || tg_tel(substr(ct.telefone, 3))
        || E'\nO cliente escolheu: ' || tg_esc(coalesce(op->>'titulo', '') || ' · ' || coalesce(sub->>'titulo', '')), 'wpp:' || cv.id);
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

-- 4. CONFIGURAÇÕES: salvar as opções rápidas, com o segundo nível
create or replace function wpp_salvar_config(p jsonb) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
declare antes boolean := wpp_ligado(); o jsonb; ops jsonb; s jsonb; subs jsonb;
begin
  if not wpp_admin() then raise exception 'Só a administração.' using errcode = '42501'; end if;
  -- opções rápidas: até 10, cada uma com id, título (até 24 letras), descrição (até 72), resposta, departamento, etiqueta
  -- e, se quiser, um segundo nível (texto da lista e até 10 sub-opções, cada uma com resposta e pessoa que recebe a conversa)
  if p ? 'opcoes' then
    ops := '[]';
    if jsonb_typeof(p->'opcoes') <> 'array' or jsonb_array_length(p->'opcoes') > 10 then raise exception 'As opções rápidas vão de 0 a 10.'; end if;
    for o in select * from jsonb_array_elements(p->'opcoes') loop
      if length(trim(coalesce(o->>'titulo', ''))) not between 1 and 24 then raise exception 'O título de cada opção precisa ter de 1 a 24 letras (limite do WhatsApp): "%".', o->>'titulo'; end if;
      if length(trim(coalesce(o->>'descricao', ''))) > 72 then raise exception 'A descrição de cada opção pode ter até 72 letras: "%".', o->>'titulo'; end if;
      if length(coalesce(o->>'resposta', '')) > 2000 then raise exception 'A resposta de cada opção pode ter até 2000 letras.'; end if;
      if nullif(o->>'departamento', '') is not null and not exists (select 1 from wpp_departamentos where chave = o->>'departamento') then raise exception 'Departamento inválido na opção "%".', o->>'titulo'; end if;
      if length(trim(coalesce(o->>'etiqueta', ''))) > 40 then raise exception 'A etiqueta pode ter até 40 letras.'; end if;
      subs := '[]';
      if jsonb_typeof(o->'subopcoes') = 'array' then
        if jsonb_array_length(o->'subopcoes') > 10 then raise exception 'Cada opção pode ter até 10 sub-opções.'; end if;
        if length(coalesce(o->>'sub_texto', '')) > 1000 then raise exception 'O texto da segunda lista pode ter até 1000 letras.'; end if;
        for s in select * from jsonb_array_elements(o->'subopcoes') loop
          if length(trim(coalesce(s->>'titulo', ''))) not between 1 and 24 then raise exception 'O título de cada sub-opção precisa ter de 1 a 24 letras (limite do WhatsApp): "%".', s->>'titulo'; end if;
          if length(trim(coalesce(s->>'descricao', ''))) > 72 then raise exception 'A descrição de cada sub-opção pode ter até 72 letras: "%".', s->>'titulo'; end if;
          if length(coalesce(s->>'resposta', '')) > 2000 then raise exception 'A resposta de cada sub-opção pode ter até 2000 letras.'; end if;
          if nullif(s->>'responsavel', '') is not null and not exists (select 1 from perfis where id::text = s->>'responsavel' and ativo and papel::text in ('admin', 'vendedor')) then
            raise exception 'Quem recebe a sub-opção "%" precisa ser da equipe de vendas.', s->>'titulo'; end if;
          subs := subs || jsonb_build_array(jsonb_build_object(
            'id', coalesce(nullif(regexp_replace(lower(coalesce(s->>'id', '')), '[^a-z0-9_]', '', 'g'), ''), 's' || (jsonb_array_length(subs) + 1)),
            'titulo', trim(s->>'titulo'), 'descricao', trim(coalesce(s->>'descricao', '')), 'resposta', coalesce(s->>'resposta', ''), 'responsavel', nullif(s->>'responsavel', '')));
        end loop;
        if (select count(distinct x->>'id') from jsonb_array_elements(subs) x) <> jsonb_array_length(subs) then raise exception 'Duas sub-opções com o mesmo código em "%".', o->>'titulo'; end if;
      end if;
      ops := ops || jsonb_build_array(jsonb_build_object(
        'id', coalesce(nullif(regexp_replace(lower(coalesce(o->>'id', '')), '[^a-z0-9_]', '', 'g'), ''), 'op' || (jsonb_array_length(ops) + 1)),
        'titulo', trim(o->>'titulo'), 'descricao', trim(coalesce(o->>'descricao', '')), 'resposta', coalesce(o->>'resposta', ''),
        'departamento', nullif(o->>'departamento', ''), 'etiqueta', nullif(trim(coalesce(o->>'etiqueta', '')), ''),
        'sub_texto', trim(coalesce(o->>'sub_texto', '')), 'subopcoes', subs));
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

-- 5. CONFERÊNCIA
select o->>'titulo' opcao, jsonb_array_length(coalesce(o->'subopcoes', '[]')) sub_opcoes,
       (select string_agg(s->>'titulo' || ' → ' || coalesce((select nome from perfis where id::text = s->>'responsavel'), 'ninguém'), '; ') from jsonb_array_elements(coalesce(o->'subopcoes', '[]')) s) quem_recebe
  from wpp_config c, jsonb_array_elements(c.opcoes) o where c.id = 1;
