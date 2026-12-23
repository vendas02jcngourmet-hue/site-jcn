# WhatsApp da JCN: ativação passo a passo (fase 1)

Atendimento pelo número oficial da JCN dentro do sistema, usando **somente a API oficial da Meta (WhatsApp Cloud API)**.
Nada de QR Code, Baileys, Evolution ou outra conexão não oficial.

## 1. O que já está pronto

- **Banco** (`fonte/sql/atualizacao-17.sql`): só acrescenta. São 18 tabelas `wpp_*`, três colunas novas em `orcamentos`, a pasta privada `whatsapp` e a tarefa `jcn-whatsapp` no relógio. Não apaga nem altera nada que já existe. O módulo nasce **desligado**.
- **Funções do Supabase**:
  - `wpp-webhook`: o endereço que a Meta chama. Confere a assinatura, guarda o aviso uma vez só e responde na hora.
  - `wpp-api`: a única parte que tem o token. Envia as mensagens, baixa as mídias, sincroniza os modelos e testa a conexão.
- **Tela "WhatsApp"** no portal da equipe, com quatro abas: Conversas, Kanban, Configurações e Relatório. As duas últimas são só da administração.
- **Permissões, na tela e no banco**:

  | Perfil | O que vê |
  |---|---|
  | Administradores (David, Katia) | Tudo |
  | Vendedoras (Elaine, Cidinha, Mariana) | Só as conversas delas ou liberadas para o departamento delas |
  | RH, financeiro, representantes e lojas | Não veem o menu |

- O "radar" que já existia no Supabase (tabelas `wa_*`, funções `wa-webhook` e `wa-dispatch`) **não foi tocado**.

## 2. Ordem para publicar

1. **Banco**: no Supabase, abra SQL Editor, cole o `atualizacao-17.sql` e clique em Run. A conferência no fim deve mostrar 18 tabelas, relógio 1, pasta 1 e módulo desligado.
2. **Funções**: em Edge Functions, crie `wpp-webhook` e `wpp-api` com o código de `fonte/supabase/wpp-webhook/index.ts` e `fonte/supabase/wpp-api/index.ts`. Nas duas, **desligue "Verify JWT"**. O webhook é protegido pela assinatura da Meta; a wpp-api confere o login sozinha.
3. **Segredos**: em Edge Functions, abra Secrets e cadastre as variáveis da seção 4.
4. **Site**: mesclar o pull request publica a tela. Com o módulo desligado, as vendedoras não veem nada; os administradores veem o menu para configurar.
5. **Ligar**: em WhatsApp > Configurações, use "Testar conexão com a Meta", depois "Sincronizar modelos" e por fim "Ligar o módulo".

## 3. Meta: configurar com o número de teste

1. **Conta empresarial (Business Portfolio)**: entre em business.facebook.com com o Facebook do David e crie o portfólio "JCN Gourmet", se ainda não existir.
2. **Aplicativo**: em developers.facebook.com, abra Meus apps e crie um app.
   - Caso de uso: "Conectar-se com clientes pelo WhatsApp" (tipo Empresa).
   - Ligue o app ao portfólio da JCN.
3. **WhatsApp > Configuração da API (API Setup)**: a Meta cria uma conta do WhatsApp Business e um **número de teste**. Anote:
   - **Phone number ID** (identificação do número de teste) → `WPP_PHONE_NUMBER_ID`
   - **WhatsApp Business Account ID** → `WPP_WABA_ID`
   - Em "Para", cadastre até 5 celulares que vão receber os testes (o seu e o de uma vendedora). Cada um confirma por código. O número de teste **só conversa com esses celulares**: para os outros, o erro 131030 aparece na tela.
4. **Token permanente** (o token da tela de API Setup vence em 24 horas):
   1. Abra Configurações do negócio > Usuários > Usuários do sistema > Adicionar, como Administrador.
   2. Em "Atribuir ativos", marque o app e a conta do WhatsApp, com controle total.
   3. Clique em "Gerar token": escolha o app, validade **Nunca** e as permissões `whatsapp_business_messaging` e `whatsapp_business_management`.
   4. Copie o token → `WPP_TOKEN`. Ele aparece uma vez só. Não mande por e-mail nem por chat: cole direto no Supabase.
5. **App Secret**: no app, abra Configurações do app > Básico > Chave secreta do aplicativo (Mostrar) → `WPP_APP_SECRET`.
6. **Webhook**: no app, abra WhatsApp > Configuração > Webhook > Editar.
   - URL de retorno: `https://kazrmgbqrfanhbtdxidi.supabase.co/functions/v1/wpp-webhook`. A mesma URL aparece em WhatsApp > Configurações, com botão Copiar.
   - Token de verificação: uma frase sua, sem espaços, por exemplo `jcn-` seguido de letras e números aleatórios. Use a mesma em `WPP_VERIFY_TOKEN`.
   - Clique em "Verificar e salvar". Em "Campos do webhook", **assine `messages`**.
   - Depois, no sistema, use "Ligar os avisos da conta ao webhook". Isso liga o app à conta do WhatsApp, e sem esse passo as mensagens não chegam.
7. **Forma de pagamento**: no WhatsApp Manager, abra Configurações de pagamento (Central de Cobrança) e adicione um cartão em nome da JCN. Sem cartão, a Meta só entrega até o limite gratuito do mês.
8. **Modelos (templates)**: no WhatsApp Manager, abra Modelos de mensagem e crie os modelos em português (`pt_BR`). Sugestão para retomar conversa depois de 24 horas, na categoria **Utilidade**:
   *"Olá {{1}}, aqui é {{2}} da JCN Gourmet. Podemos continuar o seu atendimento?"*
   A aprovação costuma levar de minutos a algumas horas. Depois, clique em "Sincronizar modelos" no sistema.
9. **Verificação da empresa** (Configurações do negócio > Central de segurança): recomendada antes do número fixo. Libera limites maiores e o nome "JCN Gourmet" no perfil.

## 4. Variáveis (Supabase > Edge Functions > Secrets)

| Variável | O que é | Obrigatória |
|---|---|---|
| `WPP_TOKEN` | Token permanente do usuário do sistema | sim |
| `WPP_APP_SECRET` | Chave secreta do aplicativo (confere a assinatura do webhook) | sim |
| `WPP_VERIFY_TOKEN` | Frase de verificação do webhook | sim |
| `WPP_PHONE_NUMBER_ID` | ID do número na Meta (primeiro o de teste, depois o do fixo) | sim |
| `WPP_WABA_ID` | ID da conta do WhatsApp Business | sim |
| `WPP_GRAPH_VERSION` | Versão da API da Meta (padrão `v26.0`) | não |

O Supabase cria sozinho `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` e `SUPABASE_ANON_KEY`. O segredo interno entre o relógio do banco e a wpp-api (`wpp_segredo_interno`) é gerado pelo `atualizacao-17.sql` no cofre (Vault). Nenhum segredo fica no site, no repositório ou nos logs.

## 5. Testes

**Primeiro teste com o número de teste da Meta (atualização 18).** O número de teste não aparece como conta de WhatsApp para quem tenta escrever primeiro: a conversa precisa começar pela JCN, com um modelo aprovado.

1. Em **WhatsApp > Conversas**, clique em **＋ Iniciar conversa com modelo**. O botão fica no alto da lista e só aparece para a administração, com o módulo ligado.
2. Informe o celular cadastrado como destinatário de teste na Meta, escolha o modelo (por exemplo `hello_world`) e clique em **Enviar modelo e abrir conversa**. O envio usa o `WPP_TOKEN` guardado no Supabase, e nenhum token aparece na tela.
3. Responda pelo celular. A resposta cai na mesma conversa e abre a janela de 24 horas. Depois disso, mande um texto pelo sistema para testar a saída.


**Já feitos aqui**, num banco igual ao real, com as funções rodando de verdade contra uma imitação da Meta: 164 verificações, todas passando.

- **Receber**: texto, foto, áudio e PDF (guardados na pasta privada, com acesso só pelo login).
- **Respostas automáticas** (atualização 20): boas-vindas; fora do horário, o aviso de horário vem antes das opções; depois a lista com as 4 opções (Revenda / lojista, Já sou cliente, Consumidor final, Outra área). Ao escolher, chega a resposta da opção e a conversa ganha a etiqueta e o departamento da opção. Não repete se a pessoa já escolheu ou se alguém assumiu. Textos, opções, respostas, etiqueta e departamento de cada opção se editam em WhatsApp > Configurações > Opções rápidas. Revenda / lojista tem segundo nível (atualização 21): o cliente escolhe a região (SP Capital e Campinas, SP Litoral e Sorocaba, Outras regiões do Brasil), recebe a resposta só com a responsável e a conversa é atribuída à Elaine, Cidinha ou Mariana, com registro de transferência e aviso no Telegram.
- **Responder**: com Enter, com resposta rápida (`{cliente}`, `{atendente}`) e com nota interna.
- **Status**: enviando, enviada, entregue e lida (mesmo chegando fora de ordem), e erro com o motivo em português e "Tentar de novo".
- **Webhook**:
  - Duplicado: o mesmo aviso não grava duas vezes, e a mesma mensagem em outro aviso também não.
  - Assinatura errada ou ausente: recusado.
- **Transferir**: do David para a Elaine, com histórico e notas, avisando o cliente. A Cidinha e a Mariana não veem. A Elaine recebe o aviso na tela.
- **PDF de orçamento**: enviado pela conversa, e o orçamento registra data, hora e atendente. "Novo orçamento" já vem com os dados do cliente.
- **Janela de 24 horas**: fechada, o texto livre é bloqueado. O modelo aprovado sai com as variáveis.
- **Permissões por perfil**: entrando com um usuário de cada perfil (admin, vendedora, RH, representante, financeiro), na tela e direto no banco.
- **Kanban**: arrastar grava a etapa. "Fechado" vira "Virou cliente" no possível cliente.
- **Alerta**: conversa nova não assumida em 10 minutos (configurável) avisa a Katia no Telegram, uma vez, só no horário comercial.
- **Desligar o módulo**: o menu some para as vendedoras, sem derrubar o resto do sistema.

**Roteiro com o número de teste da Meta (depois de configurar):**

1. **Receber**: do seu celular cadastrado, mande "Oi" para o número de teste. Em segundos chegam a boas-vindas e as opções. No sistema, a conversa aparece como Nova na fila do David, com som e aviso no Telegram.
2. **Responder**: responda pela tela e confira os ✓✓ ficando azuis quando você ler no celular.
3. **Mídia**: mande uma foto, um áudio e um PDF do celular, e mande um anexo pela tela.
4. **Orçamento**: abra "📄 Orçamento" e envie o PDF de um orçamento.
5. **Transferir**: passe a conversa para a vendedora, que entra pelo login dela e responde.
6. **Fora do horário**: em Configurações, tire o dia de hoje do horário e mande nova mensagem.
7. **Janela de 24 horas**: espere 24 horas sem mandar nada (ou teste no dia seguinte) e envie o modelo aprovado.
8. **Permissões**: entre com a Cidinha e confira que ela não vê a conversa da Elaine.

## 6. Para ativar o (17) 3522-3666

1. Faça o roteiro acima com o número de teste até tudo funcionar.
2. **O fixo não pode estar em uso no WhatsApp** (nem no WhatsApp Business do celular). Se estiver, apague a conta nele antes. O histórico do aplicativo não vem junto.
3. No WhatsApp Manager, abra Telefones > Adicionar número.
   - Nome de exibição: "JCN Gourmet". Ele passa pela análise da Meta.
   - Escolha a verificação por **ligação telefônica**: a Meta liga para o fixo e uma voz dita o código de 6 dígitos. Como a linha toca direto, sem URA, basta atender e anotar. A linha precisa aceitar chamadas do exterior.
4. Copie o novo **Phone number ID** e troque o `WPP_PHONE_NUMBER_ID` no Supabase.
5. No sistema, em WhatsApp > Configurações, digite um PIN de 6 números (guarde-o) e clique em "Registrar o número na Cloud API". Depois clique em "Testar conexão com a Meta" e desmarque "É o número de teste".
6. Mande uma mensagem de um celular qualquer para o (17) 3522-3666 e confira a conversa chegando.
7. Feito em 21/12/2026: os botões do site apontam para `https://wa.me/551735223666`, com mensagem inicial pronta, e o módulo usa o fixo (atualização 19).

## 7. Custos da Meta

Tabela da Meta para o Brasil, valendo desde 1º/10/2026, por mensagem **entregue**:

| Tipo | Quando acontece | Preço |
|---|---|---|
| **Serviço** | Respostas dentro da janela de 24 horas, incluindo as automáticas | **1.000 grátis por mês por número**; depois cerca de **R$ 0,035** cada |
| **Utilidade** | Modelo de retomar contato, aviso de pedido | cerca de R$ 0,035 cada (cobrada mesmo dentro da janela) |
| **Marketing** | Promoções (fora da fase 1) | cerca de R$ 0,32 cada |
| **Autenticação** | Códigos de acesso | cerca de R$ 0,035 cada |

- O cliente que chama não paga nada, e mensagem **recebida** não é cobrada.
- Conversas que começam por anúncio "Clique para o WhatsApp" ficam grátis por até 7 dias.
- Exemplo: 300 conversas por mês, com 10 respostas cada, dão 3.000 mensagens de serviço. Tirando as 1.000 grátis, ficam cerca de 2.000 × R$ 0,035 ≈ **R$ 70 por mês**, mais os modelos usados.
- Os valores mudam por trimestre e podem ser cobrados em dólar, conforme a moeda da conta. Confira na Central de Cobrança.
- Do lado do Supabase, o uso desta fase cabe no plano atual: poucas chamadas de função e mídias até 50 MB cada.

Fontes:
- [Preços da plataforma (Meta)](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/)
- [Tabela Brasil out/2026 (Calypso)](https://www.calypso.so/whatsapp-api-pricing/brazil)
- [Graph API v26](https://developers.facebook.com/blog/post/2026/07/29/introducing-graph-api-v26-and-marketing-api-v26/)

## 8. Observações

- Cada app da Meta tem **um** endereço de webhook. Se o "radar" antigo for ligado no futuro, use outro app para ele, ou junte os dois no mesmo webhook.
- Para trocar quem recebe as conversas novas (hoje o David), quem é avisada (hoje a Katia), o tempo do alerta, o horário e os textos automáticos: use WhatsApp > Configurações.
- Departamentos: Recepção (administradores), Vendas (vendedoras), Pedido e entrega, Financeiro e Assistência. A vendedora vê as conversas do departamento dela que estão sem responsável.
