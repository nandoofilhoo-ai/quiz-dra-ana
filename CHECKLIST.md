# Checklist do Projeto — Standalone Vercel

Arquivo de acompanhamento vivo. Um item só é marcado como concluído quando existe evidência correspondente.

**Legenda:** `[ ]` pendente · `[-]` em andamento · `[x]` concluído · `[!]` bloqueado · `[~]` adiado/fora do escopo atual

## Fonte de verdade da primeira fase

- [x] Visual aprovado: `Sculpted Bordeaux`.
- [x] Laudo fora da V1: sem oferta, preço, caminho de contratação ou coleta associada.
- [x] CRM atual definido como Pipezy.app; integração Pipezy e mapeamento de triagem publicados e validados com lead sintético. GoHighLevel foi descontinuado após o cancelamento da conta.
- [~] GA4/GTM em standby até que acessos e definições estejam disponíveis.
- [x] Nomenclaturas consolidadas no fluxo: `Financiamento imobiliário`, `Golpe PIX de falsa central`, `Residente no exterior` e `Quero investir no Brasil`.
- [x] Ordem das categorias atualizada conforme alinhamento de 06/11; ramo `Crédito Rural` adicionado conforme as sete perguntas de 12/11, sem corte comercial não confirmado.
- [x] Ramo de processo reduzido a meio de comunicação, valor cobrado e bens em risco; bens permitem seleção múltipla.
- [x] Todo caso de `Banco me processou` é sinalizado como urgente; valor não produz dispensa automática.
- [x] Origem fiscal ou trabalhista em `Conta bloqueada` recebe orientação fora do bancário, sem captura de contato.
- [x] “Não sei” segue para análise quando não houver regra específica.

## Contratos e documentação

- [x] Contrato canônico de eventos documentado em `docs/event-contract.md`.
  - [x] `analytics` sem PII.
  - [x] `lead_submission` com os campos canônicos, consentimento e dados de contato após a devolutiva.
  - [x] Endpoint n8n remoto configurado e validado com chave mantida fora do repositório.
- [x] Roteiro de automações sociais documentado em `docs/social-automation-spec.md`.
  - [x] Palavras-chave, acolhimento, fallback, comentário público, DM, follow-up condicionado à janela do canal e CTA de TikTok.
  - [x] Mensagens sem consultoria, promessa ou URL fictícia.

## Auditoria e integrações externas

- [!] Conta ManyChat não auditável/configurável enquanto o token disponibilizado retornar HTTP 401. A API pública também não cria gatilhos ou fluxos visuais do Instagram; a configuração depende da interface e de acesso administrativo válido.
- [x] `n8n_workflow.json` revisado como template local inativo: nós de escrita desabilitados, incluindo o nó Pipezy, sem endpoint nem segredo literal.
- [x] Workflow remoto n8n publicado como `Quiz Bancário - Analytics, Leads e Pipezy`; processamento sintético validado nas abas `Analytics_Funil` e `Leads_Qualificados` e criação do contato Pipezy confirmada.
- [x] Corrigido o envio de lead pela rota da Vercel. O formulário aguarda HTTP 2xx antes de abrir o WhatsApp e permite nova tentativa em caso de falha.
- [ ] Validar o envio pela Vercel até o Pipezy a partir do formulário em produção.
- [x] Mapeamento remoto das colunas do Google Sheets fixado explicitamente a partir de `body`, validado para analytics e lead sem PII real; as oito colunas operacionais de `Leads_Qualificados` são preenchidas.
- [x] Pipezy autenticado por credencial Header Auth no n8n; segredo e identificador privado do webhook não estão no repositório.
- [x] Campos de triagem mapeados no Pipezy e conferidos no contato sintético; integração antiga desativada e integração atual ativa.
- [x] Limpeza pós-validação: cinco contatos sintéticos Pipezy e as linhas `TESTE_AUTOMACAO` correspondentes na planilha removidos.
- [~] GA4/GTM adiados; a telemetria futura deve seguir o contrato local sem PII.
- [x] Domínio oficial confirmado: [forms.anamariaadvocaciabancaria.com.br](https://forms.anamariaadvocaciabancaria.com.br/), vinculado à produção na Vercel.
- [x] Formulário oficial validado após promover a correção: preenchimento sintético gerou a execução n8n `129949`, e o Pipezy confirmou a criação do contato. O redirecionamento ao WhatsApp foi verificado.
- [!] TikTok não configurado: acesso e permissões do canal ainda não foram disponibilizados.
- [ ] Confirmar o número comercial antes de tratá-lo como definitivo ou publicar alterações.
- [ ] Confirmar horários de contato antes de exibi-los.
- [x] Dados institucionais confirmados pela cliente e exibidos no rodapé: Ana Maria Magalhães Advocacia, OAB/BA nº 75.942, CNPJ 68.297.341/0001-04.

### Integração CRM — Pipezy.app (atual)

- [x] Pipezy.app confirmado como CRM atual após o cancelamento da conta GoHighLevel.
- [x] Integração `Quiz Web - Triagem Bancária (auto)` criada e ativa; integração Pipezy anterior desativada.
- [x] Autenticação por cabeçalho `X-Webhook-Secret` configurada em credencial Header Auth do n8n, sem segredo no workflow exportado ou no repositório.
- [x] Workflow remoto `Quiz Bancário - Analytics, Leads e Pipezy` publicado no n8n.
- [x] Somente `lead_submission` após consentimento segue para o CRM; eventos `analytics` ficam fora do Pipezy.
- [x] Mapeamento confirmado: `name` → Nome; `whatsapp` → Telefone; `city` → Cidade; `branch` → Ramo; `branch_label` → Rótulo do ramo; `urgent` → Urgente (boolean); `value_range` → Faixa de valor; `state` → Estado.
- [x] Teste dinâmico sintético criou o contato e preencheu os campos de triagem; os cinco contatos de teste e as linhas `TESTE_AUTOMACAO` correspondentes foram removidos.
- [ ] Confirmar se o processo comercial precisa abrir negócio/oportunidade e atribuir responsável/etapa; o fluxo atual cria o contato e seus campos de triagem.

### Histórico de CRM — GoHighLevel (substituído)

- [x] Stack GoHighLevel e preparação da subconta/pipeline registradas nas tarefas de outubro; foram supersedidas quando a conta da cliente foi cancelada.
- [x] Tokens e configurações antigas do GHL não foram transportados para o Pipezy nem adicionados ao repositório.

## Frontend e triagem executável

- [x] Camada visual `premium.css` (carregada por último) conforme referência da cliente: retrato e quiz num bloco único, rosto em destaque e título em linhas corridas; alternância de fundo vinho (padrão) / claro em `surface-toggle.js`; situações e respostas de todas as perguntas em lista de uma coluna, na ordem original, a pedido da cliente (leitura de cima para baixo); respostas A/B/C e “Pergunta X de Y”; no celular, foto no topo só na abertura e barra da marca depois. Versão publicada no domínio oficial.
- [x] Aplicação standalone em `index.html`, `style.css` e `quiz-flow.js`.
- [x] Fluxo inicial preserva `Conta bloqueada` e `Recebíveis retidos` como entradas separadas.
- [x] Visual `Sculpted Bordeaux` fixado como padrão; seletor de apresentação removido.
- [x] Variante de comparação `design/triagem-editorial-bordeaux` com fundo sem faixas claras, painéis arredondados, foto em moldura estável, lista alternada com ícones SVG e transições; respeita `prefers-reduced-motion` e foi revisada em desktop e mobile.
- [x] Opções iniciais em lista vertical, alinhadas ao cabeçalho no mobile e sem marcadores visuais de público.
- [x] Marcadores visuais `PF`/`PJ` removidos da abertura; entradas `Aposentado/pensionista`, `Crédito Rural` e `Advogado parceiro` incluídas.
- [x] A rota de advogado parceiro exige confirmação em tela própria, não inicia a triagem bancária e não coleta lead.
- [x] Ramo `Crédito Rural` contém as sete perguntas aprovadas, seleção múltipla para tipos de dívida/causas e não cria corte ou urgência automática por faixas; opção “Não atuo” retorna às categorias sem coleta.
- [x] Referências visíveis substituídas por “formulário”.
- [x] Tela “Análise concluída” com score percentual de prioridade em uma casa decimal entre 75,3% e 98,6%, barra semafórica de 0% a 100%, marcador na posição correspondente ao score e animação sincronizada implementados.
- [x] Tela final informa o repasse das respostas ao especialista e orienta deixar os documentos relacionados separados para o contato; chamadas a uma nova análise foram removidas dessa etapa.
- [x] Preferência de contato limitada a manhã ou tarde.
- [x] Regras consolidadas de triagem implementadas e cobertas por testes: processo, bloqueio, financiamento, golpe PIX, exterior, consentimento e dispensas confirmadas.
- [x] Etapas do formulário reconciliadas com `docs/manychat-flow-spec.md`, incluindo processo, financiamento, bloqueio, dispensas e contato após devolutiva.
- [x] Caminhos executáveis de laudo removidos; dispensas confirmadas não coletam contato.
- [x] Consentimento versionado e UTMs minimizadas implementados conforme `docs/event-contract.md`.

## n8n e telemetria

- [x] Workflow contém o esqueleto de webhook e roteamento para referência local.
- [x] Template local mantido inativo e sem escritas externas; workflow remoto validado separadamente.
- [x] Eventos sem PII, gravação remota nas duas abas e fallback de encaminhamento humano validados por testes.

## QA e entrega

- [x] Testes do fluxo e da apresentação registrados no repositório.
- [x] Testes atualizados para nomenclaturas, urgência, exterior, financiamento e ausência de laudo.
- [x] Suíte automatizada, validação sintática e checagem de diff executadas nesta fase.
- [x] Comportamento de casos dispensados sem captura de contato validado por testes.
- [x] Validação visual responsiva em 390 × 844 e desktop concluída; textos permanecem legíveis, sem clipping ou rolagem horizontal.
- [ ] Entregar configuração das automações sociais somente depois dos acessos e permissões da cliente.

## Nomenclaturas históricas substituídas

Os termos abaixo só podem aparecer em histórico ou auditoria; não são requisitos ativos da V1:

| Termo histórico | Estado |
|---|---|
| `oferta de laudo` | fora da V1; substituído por triagem e encaminhamento humano |
| `Quero comprar algo no Brasil` | substituído por `Quero investir no Brasil` |
| `Imóvel em atraso` | substituído por `Financiamento imobiliário` |
| `Dívidas no exterior` | substituído por `Residente no exterior` |
| `Golpe falsa central` | substituído por `Golpe PIX de falsa central` |

## Registro de andamento

| Data | Item / decisão | Status | Evidência / observação |
|---|---|---|---|
| 2026-10-06 | Checklist criado na raiz do projeto | Concluído | Estado inicial do projeto registrado. |
| 2026-10-08 | Variações visuais para aprovação | Concluído | Curadoria visual preservada; a aprovação final foi registrada abaixo. |
| 2026-10-11 | Aprovação visual da cliente | Concluído | A cliente escolheu `Sculpted Bordeaux`; o visual foi fixado no formulário e o seletor removido. |
| 2026-10-11 | Consolidação da reunião de 09/10 | Concluído | Nomenclaturas, urgência, laudo, integrações e automações sociais consolidados sem inventar pendências comerciais. |
| 2026-10-11 | Contratos da primeira fase | Concluído | `docs/event-contract.md` e `docs/social-automation-spec.md` criados; integrações externas permanecem adiadas/bloqueadas. |
| 2026-10-11 | Fechamento documental e QA automatizado | Concluído | Regras consolidadas, responsividade e template n8n validados localmente; ManyChat, TikTok, deploy e integrações remotas permanecem pendentes. |
| 2026-10-12 | Score e termômetro de urgência | Concluído | Score visual limitado a 75,3%–98,6% em barra semafórica de 0%–100%, marcador correspondente ao score, animação 0→valor sincronizada e título “Análise concluída” validados; não altera dispensa, payload ou promessa jurídica. |
| 2026-10-12 | Copy da devolutiva final | Concluído | Tela informa o que será repassado ao especialista e remove a sugestão de realização de nova análise; chamada lateral atualizada para acompanhamento do especialista. |
| 2026-10-15 | Integração n8n e Google Sheets | Concluído | Webhook remoto respondeu aos eventos sintéticos; `analytics` e `lead_submission` finalizaram com sucesso nas abas correspondentes; CRM permaneceu desabilitado. |
| 2026-10-22 | Ajustes de abertura conforme feedback da cliente | Concluído | Chips `PF/PJ` removidos; entrada de aposentado/pensionista adicionada com vínculo pré-selecionado; rota de advogado parceiro criada com confirmação antes do contato; 33 testes direcionados passaram. |
| 2026-10-20 | Definição da stack de CRM | Histórico — substituído | GoHighLevel foi escolhido inicialmente; a conta da cliente foi cancelada e a decisão foi substituída por Pipezy.app em 2026-11-29. |
| 2026-10-22 | Preparação GHL e n8n | Histórico — substituído | Subconta e pipeline foram auditados; não são configuração atual. O GoHighLevel foi substituído por Pipezy.app. |
| 2026-10-22 | Teste sintético do upsert GHL | Histórico — substituído | O teste de contato sintético foi concluído na integração antiga; credenciais e endpoints antigos não foram transportados para o repositório. |
| 2026-11-29 | Migração CRM para Pipezy.app | Concluído | Integração Pipezy ativa e autenticada no n8n; mapeamento de nome, telefone e triagem validado com payload dinâmico sintético; versão final publicada e registros de teste autorizados removidos. |
| 2026-11-14 | Ordem das categorias e ramo Crédito Rural | Concluído | Ordem e perguntas aplicadas conforme as orientações de 06/11 e 12/11; suíte completa com 45 testes aprovada antes da publicação. |
| 2026-11-30 | Carrossel automático de fotos na lateral | Concluído | Quatro fotos alternam a cada 5 segundos com crossfade de 900 ms e enquadramento ajustado por imagem; preview publicado na Vercel e protegido por autenticação. |

| 2026-12-02 | Ajuste da foto lateral conforme retorno da cliente | Em andamento | Foto do blazer branco aplicada em uma única imagem estática e centralizada, com degradê vinho; falta validar o novo preview e seu acesso público. |
| 2026-12-03 | Reposicionamento e centralização da composição lateral | Aguardando aprovação | Retrato na parte superior, textos abaixo sobre degradê vinho, sem sobrepor o rosto; conjunto lateral e formulário centralizados horizontalmente no desktop; preview da branch atualizado. |
