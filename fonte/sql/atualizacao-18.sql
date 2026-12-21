-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 18 DO BANCO: WHATSAPP, INICIAR CONVERSA COM MODELO APROVADO
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa da atualização 17.
--  * Só ACRESCENTA a função wpp_iniciar_conversa e ajusta wpp_registrar_entrada (mesma regra, mais um cuidado).
--  * Não apaga nem altera nenhum dado que já existe.
-- O que muda:
--  1. A administração pode começar uma conversa mandando um modelo aprovado pela Meta para um número informado
--     (a Meta só aceita modelo para quem não mandou mensagem nas últimas 24 horas). O token continua só na função wpp-api.
--  2. Celular brasileiro com e sem o 9: a Meta às vezes identifica o cliente sem o 9 (wa_id). Quando a resposta chega,
--     o sistema reconhece o contato já criado pelo telefone e continua na MESMA conversa (sem duplicar).
-- =====================================================================

-- 1. INICIAR CONVERSA (só administração, com o módulo ligado)
create or replace function wpp_iniciar_conversa(p_telefone text, p_modelo text, p_idioma text, p_variaveis jsonb default '[]') returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare cfg wpp_config; conta uuid; tel text := wpp_normalizar(p_telefone); ct wpp_contatos; cv wpp_conversas; mo wpp_modelos; dep uuid; mid uuid; vars jsonb := coalesce(p_variaveis, '[]');
begin
  if not wpp_admin() then raise exception 'Só a administração pode iniciar conversas.' using errcode = '42501'; end if;
  if not wpp_ligado() then raise exception 'O módulo de WhatsApp está desligado. Ligue em WhatsApp > Configurações.'; end if;
  select * into cfg from wpp_config where id = 1;
  conta := coalesce(cfg.conta_id, (select id from wpp_contas where ativo order by criado_em limit 1));
  if conta is null then raise exception 'Nenhum número da Meta ligado ainda: use "Testar conexão com a Meta" em Configurações.'; end if;
  if tel !~ '^[0-9]{10,15}$' then raise exception 'Telefone inválido: informe com DDD (ex.: 17 99999-9999) ou com o código do país.'; end if;
  if jsonb_typeof(vars) <> 'array' then raise exception 'Variáveis inválidas.'; end if;
  select * into mo from wpp_modelos where nome = p_modelo and idioma = coalesce(nullif(p_idioma, ''), idioma) and status = 'APPROVED' limit 1;
  if mo.id is null then raise exception 'Modelo não encontrado ou não aprovado pela Meta. Sincronize os modelos em Configurações.'; end if;
  if jsonb_array_length(vars) < mo.variaveis or exists (select 1 from jsonb_array_elements_text(vars) v where length(trim(v)) = 0) then
    raise exception 'Preencha todas as variáveis do modelo.';
  end if;
  -- contato: o que já existe com este telefone (com ou sem o 9), ou um novo
  select * into ct from wpp_contatos where telefone = tel or wa_id = tel order by criado_em limit 1;
  if ct.id is null then
    insert into wpp_contatos (wa_id, telefone, prospect_id) values (tel, tel, wpp_achar_prospect(tel)) returning * into ct;
  end if;
  -- conversa: a que já existe (reaberta com quem iniciou) ou uma nova, já com quem iniciou
  select id into dep from wpp_departamentos where chave = 'recepcao';
  select * into cv from wpp_conversas where conta_id = conta and contato_id = ct.id for update;
  if cv.id is null then
    insert into wpp_conversas (conta_id, contato_id, departamento_id, responsavel_id, sugestao_perfil_id, status, etapa, assumida_em)
    values (conta, ct.id, dep, auth.uid(), wpp_sugestao(ct.prospect_id, null), 'aguardando_cliente', 'aguardando_cliente', now()) returning * into cv;
    insert into wpp_auditoria (conversa_id, perfil_id, acao, detalhe) values (cv.id, auth.uid(), 'conversa_iniciada', jsonb_build_object('modelo', mo.nome));
  else
    update wpp_conversas set responsavel_anterior = case when responsavel_id is distinct from auth.uid() then responsavel_id else responsavel_anterior end,
      responsavel_id = auth.uid(), status = case when status in ('nova', 'resolvida') then 'aguardando_cliente' else status end,
      etapa = case when etapa in ('novo', 'fechado', 'perdido') then 'aguardando_cliente' else etapa end,
      assumida_em = coalesce(assumida_em, now()), resolvida_em = null, atualizado_em = now()
     where id = cv.id returning * into cv;
  end if;
  insert into wpp_mensagens (conversa_id, direcao, tipo, status, enviado_por, modelo_nome, modelo_idioma, conteudo)
  values (cv.id, 'saida', 'modelo', 'enviando', auth.uid(), mo.nome, mo.idioma, jsonb_build_object('variaveis', vars))
  returning id into mid;
  update wpp_conversas set ultima_msg_em = now(), ultima_msg_texto = 'Modelo: ' || mo.nome, ultima_msg_direcao = 'saida', atualizado_em = now() where id = cv.id;
  perform wpp_auditar(cv.id, 'enviou', jsonb_build_object('mensagem', mid, 'tipo', 'modelo', 'iniciou', true));
  return cv.id;
end $$;
revoke all on function wpp_iniciar_conversa(text, text, text, jsonb) from public, anon;
grant execute on function wpp_iniciar_conversa(text, text, text, jsonb) to authenticated;

-- 2. ENTRADA: reconhece pelo telefone o contato criado com o 9 quando a Meta manda o wa_id sem o 9 (ou o contrário)
create or replace function wpp_registrar_entrada(p_conta uuid, p_wa_id text, p_nome text, m jsonb) returns uuid
language plpgsql security definer set search_path = public, pg_temp as $$
declare cfg wpp_config; ct wpp_contatos; cv wpp_conversas; nova boolean := false; mid uuid; md uuid; tp text; tx text; obj jsonb;
        em timestamptz := to_timestamp(coalesce(nullif(m->>'timestamp', '')::bigint, extract(epoch from now())::bigint)); rec uuid; dep uuid; aviso text;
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
revoke all on function wpp_registrar_entrada(uuid, text, text, jsonb) from public, anon, authenticated;
grant execute on function wpp_registrar_entrada(uuid, text, text, jsonb) to service_role;

-- 3. CONFERÊNCIA
select exists (select 1 from pg_proc where proname = 'wpp_iniciar_conversa') as iniciar_conversa;
