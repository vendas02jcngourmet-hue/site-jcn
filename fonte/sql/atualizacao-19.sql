-- =====================================================================
-- JCN GOURMET — ATUALIZAÇÃO 19 DO BANCO: WHATSAPP NO NÚMERO OFICIAL (17) 3522-3666
-- Rode no Supabase: SQL Editor, cole tudo, botão Run. Pode rodar mais de uma vez. Precisa das atualizações 17 e 18.
--  * Não apaga nada. Ajusta só a configuração do WhatsApp:
--    - os números de teste da Meta (+1 555...) ficam marcados como teste e desativados quando já existe o número oficial;
--    - o módulo passa a mostrar e usar o número oficial (wpp_config.conta_id);
--    - daqui para frente, um aviso que chega no número oficial também faz essa troca sozinho.
--  * As conversas feitas no número de teste continuam guardadas, com o histórico.
-- =====================================================================

-- 1. AVISOS DO WEBHOOK: marca número de teste e troca o módulo para o número oficial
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
        insert into wpp_contas (phone_number_id, waba_id, numero_exibicao, teste)
        values (v->'metadata'->>'phone_number_id', en->>'id', v->'metadata'->>'display_phone_number', coalesce(v->'metadata'->>'display_phone_number', '') ~ '^\+?1[ -]*555')
        on conflict (phone_number_id) do update set numero_exibicao = coalesce(wpp_contas.numero_exibicao, excluded.numero_exibicao)
        returning id into ct;
        -- o módulo mostra e usa o número oficial: chegou mensagem num número oficial e o módulo ainda aponta para o de teste
        update wpp_config set conta_id = ct where id = 1
           and (conta_id is null or (exists (select 1 from wpp_contas where id = wpp_config.conta_id and teste) and exists (select 1 from wpp_contas where id = ct and not teste)));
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

-- 2. AJUSTE DA CONFIGURAÇÃO ATUAL
update wpp_contas set teste = coalesce(numero_exibicao, '') ~ '^\+?1[ -]*555' where teste is distinct from (coalesce(numero_exibicao, '') ~ '^\+?1[ -]*555');
update wpp_config set conta_id = (select id from wpp_contas where not teste order by criado_em desc limit 1)
 where id = 1 and exists (select 1 from wpp_contas where not teste)
   and (conta_id is null or exists (select 1 from wpp_contas where id = wpp_config.conta_id and teste));
update wpp_contas set ativo = false where teste and ativo and exists (select 1 from wpp_contas where not teste);

-- 3. DADOS DA EMPRESA NO PDF DO ORÇAMENTO: troca o WhatsApp antigo (17) 99151-9932 pelo fixo, só se ainda estiver o antigo
update conteudo_site set valor = jsonb_set(valor, '{empresa,whatsapp}', '"(17) 3522-3666"'), atualizado_em = now()
 where chave = 'site' and valor->'empresa'->>'whatsapp' = '(17) 99151-9932';

-- 4. CONFERÊNCIA: deve mostrar o número oficial
select (select numero_exibicao from wpp_contas where id = conta_id) as numero_do_modulo,
       (select teste from wpp_contas where id = conta_id) as e_teste from wpp_config;
