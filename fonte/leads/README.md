# Base de lojas do "Buscar leads"

Fonte: Overture Maps Foundation, overturemaps.org (licenças abertas: CDLA Permissive 2.0, Apache 2.0 e CC0). Municípios e DDD: pacote npm `municipios-br` (MIT).
Só entram lojas dos seis nichos, com telefone com DDD e confiança de 60% ou mais.

Para atualizar a base (edição nova todo mês):

1. `python3 fonte/leads/baixar.py <pasta de trabalho>`: baixa os lugares do Brasil.
2. `python3 fonte/leads/gerar.py <pasta de trabalho> <municipios-br.sqlite>`: grava os pacotes em `fonte/leads/base/` (fora do repositório principal; o teste `t40_leads.py` usa esta pasta).
3. Suba os pacotes num commit de um ramo temporário e, no banco, chame a função `buscar-leads` com `{"acao":"carregar","versao":"<commit>","pacote":"cidades"}` e depois cada `lojas-NNN`, com o cabeçalho `x-leads-segredo` tirado do Vault (`leads_segredo_interno`).
   Os arquivos ficam na área privada `leads` do Supabase, um por cidade.
