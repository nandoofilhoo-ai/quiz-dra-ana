# Documentação do projeto

Esta pasta reúne o contexto operacional do funil de triagem da Dra. Ana Maria de Magalhães em Direito Bancário.

## Estado comprovado da primeira fase

- O formulário web usa o visual aprovado `Sculpted Bordeaux`; o seletor de variações foi removido.
- O frontend cobre e testa as regras consolidadas de triagem, incluindo as opções completas de processo e financiamento, devolutiva antes da captura de contato e dispensas confirmadas sem coleta.
- A tela de devolutiva exibe um score visual de urgência entre 75,3% e 98,6%, sobre uma barra semafórica de 0% a 100%, com o marcador na posição correspondente ao score e animação sincronizada; esse número é apenas apresentação da triagem, não é probabilidade, promessa de resultado ou critério automático de dispensa.
- A tela final informa que as respostas serão repassadas ao especialista e orienta deixar os documentos relacionados separados para o contato, sem sugerir que uma nova análise ainda será realizada nessa etapa.
- `n8n_workflow.json` permanece como template local inativo. O workflow remoto `Quiz Bancário - Analytics, Leads e Pipezy` foi publicado com o Pipezy.app como CRM e validado com lead sintético e campos de triagem.
- Pipezy.app é o CRM atual. A integração `Quiz Web - Triagem Bancária (auto)` está ativa; o segredo de autenticação fica em credencial do n8n e não é versionado. Nome, telefone, cidade, ramo, rótulo do ramo, urgência, faixa de valor e estado foram conferidos no contato sintético. A integração antiga foi desativada.
- O webhook cria o contato no Pipezy e mapeia a triagem; a criação de negócio/oportunidade não faz parte do fluxo validado e precisa de decisão separada se for necessária.
- Laudo e GA4/GTM permanecem adiados.
- O formulário oficial está publicado na Vercel em [forms.anamariaadvocaciabancaria.com.br](https://forms.anamariaadvocaciabancaria.com.br/). As automações sociais continuam pendentes.
- Os marcadores visuais `PF/PJ` foram removidos da abertura; a entrada de aposentado/pensionista e a rota confirmada de advogado parceiro estão documentadas e cobertas por testes.
- A abertura segue a ordem aprovada em 06/11; o ramo `Crédito Rural` segue as sete perguntas recebidas em 12/11, sem corte por faturamento/valor e com retorno neutro às categorias para quem não atua no rural.

## Documentos

- `event-contract.md`: contrato canônico de eventos, consentimento e limites de PII.
- `social-automation-spec.md`: roteiro de automações sociais e mensagens documentadas/propostas para configuração futura.
- `manychat-context.md`: resumo executivo, arquitetura, integrações, estado e pendências.
- `manychat-flow-spec.md`: especificação operacional da triagem e regras de qualificação.

Para trabalho no ManyChat, leia primeiro o contexto, a especificação do fluxo e a automação social. Para o formulário ou n8n, consulte também `CHECKLIST.md`, o código e os testes.

## Pendências para publicação e integrações

Nada desta lista deve ser tratado como configurado sem evidência na conta correspondente.

- ManyChat/Instagram: acesso administrativo válido à conta ManyChat, canal Instagram profissional conectado e permissões para configurar gatilhos, palavras-chave, comentários, novo seguidor quando disponível e fluxos visuais. A tentativa de auditoria com o token disponibilizado retornou HTTP 401; além disso, a API pública não cria esses gatilhos ou fluxos visuais.
- TikTok: acesso à conta e confirmação das permissões/capacidades disponíveis no canal antes de qualquer automação ou publicação de CTA.
- n8n: endpoint remoto e credencial administrativa foram validados; os eventos sintéticos chegaram às abas `Analytics_Funil` e `Leads_Qualificados`. A chave permanece fora do repositório.
- Publicação: o domínio oficial é o endereço de produção a usar na validação após cada deploy. Horários de contato e dados institucionais continuam pendentes.
- CRM: Pipezy.app ativo e validado com envio dinâmico sintético pelo workflow n8n publicado. O destino exige nome e telefone; o n8n mapeia o WhatsApp do formulário para telefone e envia os campos de triagem. Credencial e identificador do webhook permanecem fora do repositório. A necessidade de criar negócio/oportunidade automaticamente ainda depende de decisão operacional.

## Regra de precedência

Decisões confirmadas pela cliente prevalecem sobre hipóteses do código, rascunhos ou sugestões. Quando uma decisão ainda estiver aberta, o item deve permanecer marcado como `PENDENTE DE CONFIRMAÇÃO`.

## Fontes usadas

- briefing Word `Fluxo de triagem ManyChat – Direito Bancário`;
- `chat.md`;
- orientações finais da cliente sobre a ordem das categorias e o ramo rural (06/11 e 12/11/2026);
- `quiz-flow.js`;
- `n8n_workflow.json`;
- `CHECKLIST.md`.
- Auditoria da integração Pipezy.app e histórico de versões do workflow remoto no n8n.
