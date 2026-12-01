# Escopo do beta — OPERAÇÃO RM2

Versão 0.2 · 30/11/2026 · proposta para decisão de Nathan e Nathália.
Meta: ter um beta **fechado** no ar a tempo de ser usado por candidatos do Oficial antes da prova de **21/02/2027**. Inscrições até 11/01/2027 (datas confirmadas pela Agência Marinha de Notícias em 19/09 e 10/11/2026).

## O que mudou da v0.1

- **Anexo IV recebido** (DOC-0003, Lote 02). O risco "falta o programa oficial" saiu.
- **Taxonomia v0.2** no lugar da v0.1: 17 categorias, 34 subcategorias, 85 habilidades (códigos POR-cc.ss.hh), conferida com os 27 itens do Anexo IV. A subcategoria POR-16.02 (Funções da linguagem) ficou fora do programa e não recebe questões novas. As metas de conteúdo foram recalculadas por **categoria** (nível 1).
- **Piloto já existe:** 10 questões de crase (Q-IA-000001 a 000010) + bizuário BZ-POR-12-01, aguardando revisão. Ele passa a ser o lote L-01 e substitui o "lote piloto de 16 questões". A produção segue **um assunto por lote**.
- **BANCO_MESTRE v0.2** já tem as colunas BIZU, REFERENCIA_BIBLIOGRAFICA e ID_BIZUARIO. A pendência do bizu está resolvida.
- **Bibliografia do edital** entra no método: toda questão tem a regra conferida num livro do Anexo IV e a referência registrada (obra, edição, página). Sem reprodução de texto dos livros.
- A meta "15 por assunto, como propõe a Bíblia" foi corrigida: a bíblia não fixa esse número. A nova meta está abaixo e precisa ser registrada na bíblia se aprovada.

## Princípio

O beta prova uma coisa: o candidato treina todo dia, erra, revisa e volta. Tudo que não serve a isso fica para depois.

## O que entra

| Área | Entra no beta |
|---|---|
| Acesso | Cadastro, login e recuperação de senha reais (Supabase Auth). Onboarding curto (modalidade, Distrito Naval, meta diária) |
| Treino | Por assunto e misto. Correção na hora com gabarito, explicação, comentário das alternativas e bizu |
| Revisão | Erro entra no mesmo dia; caixas 1·3·7·15 dias (com o bug do protótipo corrigido), no servidor |
| Caderno de erros | Automático, com filtro por assunto |
| Simulado | Formato prova (40 questões, 3 h) e curto (10 questões). Cronômetro, marcação, encerramento automático, resultado por assunto |
| Desempenho | Acerto geral e por assunto (mapa por cores) |
| Acesso ao conteúdo | Todos os beta testers com acesso liberado manualmente. **Sem cobrança** |
| Segurança | Gabarito só volta depois de responder; RLS em todas as tabelas do candidato |

## O que fica de fora (por enquanto)

- Painel admin completo. As questões entram pela planilha BANCO_MESTRE v0.2, carregada por Nathan direto no banco.
- Gamificação elaborada: níveis, desafios, conquistas. No máximo pontos e sequência simples, se sobrar tempo.
- Favoritas, Radar, Editais, relatórios, geração de questões por IA dentro do app.
- Pagamento e assinatura. O beta é gratuito.
- Módulo "Aprender" (microaulas e cartões). Os bizuários por assunto continuam sendo produzidos como base das explicações, mas não viram tela no beta.

## Por que gratuito

Cobrar exige três coisas ainda em aberto: confirmar se Nathália pode exercer essa atividade comercial como militar da ativa, CNPJ e gateway, e parecer jurídico sobre o uso das provas. Um beta fechado e gratuito, com poucas dezenas de convidados do Instagram, valida o produto sem depender disso. O custo é adiar a receita.

Isso não muda os preços decididos na bíblia (teste de 48 h; mensal R$ 29,99; pacotes de 2 e 3 meses R$ 54,99 e R$ 74,99). Eles valem para o lançamento pago, que entra assim que as três coisas estiverem resolvidas. O desenho do banco já prevê isso (`plan`, `subscription`, `entitlement`). Se aprovado, registrar na bíblia: "beta fechado e gratuito; cobrança só depois da parte legal".

## Conteúdo mínimo

- Beta: pelo menos **8 questões revisadas por categoria** (17 categorias, cerca de **136 questões**). O piloto de crase já conta 10, se aprovado.
- Meta até a prova: **15 por categoria** (cerca de **255**).
- Toda questão revisada por pessoa antes de publicar. Sem revisor, não há beta.
- Todas as questões do beta serão **inéditas** (origem "Inédita IA"), porque não há prova real em mãos.
- **Ordem de produção**, conforme a bibliografia disponível:
  1. Gramática, com Cunha & Cintra (7ª ed., DOC-0004): crase (feito), concordância, regência, pontuação, colocação; depois as demais categorias de gramática.
  2. Compreensão e interpretação, com Koch & Elias (DOC-0005).
  3. Categorias que dependem de Garcia, Fiorin & Savioli ou Houaiss (PEN-018 a 020) só depois que esses livros chegarem. Se não chegarem a tempo, essas categorias entram no beta com menos questões ou ficam de fora, e o mapa de desempenho mostra só o que existe.
- Pipeline de cada lote (bíblia, seção "Questões inéditas"): produção → resolução cega 3× → checagem de duplicidade → revisão humana → carga.

## Cronograma proposto

Hipótese: Nathan dedica cerca de 10 horas por semana. **Confirmar**; se for menos, o prazo não fecha.

| Semana | Programação (Nathan) | Conteúdo e decisões (Nathália) |
|---|---|---|
| 1 · 30/11–06/12 | Projeto Supabase, tabelas e RLS a partir do dicionário | Responder a pergunta 17 (poder cobrar). Validar o protótipo. Revisar o piloto de crase (L-01) e aprovar o molde |
| 2 · 07–13/12 | Autenticação real; separar "questão para responder" de "questão corrigida" | Definir o revisor. Rodar e revisar L-02 (concordância) |
| 3 · 14–20/12 | Treino e correção contra o banco real; carga de questões pela planilha v0.2 | Lotes seguintes (regência, pontuação), cerca de 25 questões revisadas por semana |
| 4 · 21–27/12 | Revisão espaçada e caderno de erros no servidor | Lotes de gramática + revisão semanal |
| 5 · 28/12–03/01 | Simulado e desempenho | Lotes de interpretação (Koch & Elias) + revisão semanal |
| 6 · 04–10/01 | Deploy, PWA, testes, termos mínimos de uso | Convidar o grupo do beta |
| 7 · 11–17/01 | Beta fechado no ar. Correção de bugs | Acompanhar feedback |
| 8 a 12 · 18/01–21/02 | Ajustes, mais conteúdo, pagamento se a parte legal permitir | Crescer o banco até ~255 |

## Riscos que mais pesam

1. **Revisão humana.** Cerca de 126 questões novas em 5 semanas dá ~25 por semana para um único revisor. Sem revisor, o conteúdo não sai. (A bíblia prevê rubrica escrita e segundo revisor sob demanda.)
2. **Calibragem.** Sem provas reais do RM2, as questões inéditas não têm referência de estilo e dificuldade da banca. Conseguir provas anteriores e gabaritos (PEN-010 a 013) melhora muito o produto.
3. **Parte legal.** A pergunta 17 pode barrar a cobrança. O beta gratuito reduz o risco, mas não o elimina: confirmar também se divulgar e operar o beta é permitido.
4. **Tempo parcial.** A bíblia estima cerca de 12 semanas para o MVP completo com um engenheiro dedicado. Aqui o escopo foi cortado por isso.
5. **Bibliografia incompleta.** Faltam Garcia, Fiorin & Savioli e Houaiss (PEN-018 a 020); temos Cunha & Cintra na 7ª ed., e o Anexo IV cita a 8ª (PEN-021). Isso limita as categorias de interpretação e semântica.
6. **Praça.** O programa de Praça (Apêndice V do AC 8/2025) ainda não foi conferido com a taxonomia. A informação de que o Português é comum aos dois vem da responsável e vale até essa conferência.

## Ponto de decisão

Ao fim da **semana 3 (20/12)**, avaliar: banco no ar, treino funcionando e pelo menos 50 questões revisadas? Se não, a prova de 21/02 sai do alvo e o beta passa a mirar o ciclo do Praça.

## Decisões em aberto

- **Stack:** este escopo assume Supabase. A bíblia ainda deixa a stack em aberto até a análise do código do Operação Cognitiva. Confirmar na semana 1.
- **Numeração dos lotes:** o piloto de crase passa a ser L-01; os lotes seguintes continuam a numeração Q-IA a partir de 000011.
- Registrar na bíblia, se aprovados: beta fechado e gratuito, metas de conteúdo por categoria e a decisão sobre a prova de 21/02.

## O que preciso de Nathália, por data

- **Até 06/12:** resposta da pergunta 17; piloto de crase revisado; validação do protótipo.
- **Até 13/12:** nome do revisor de Português; L-02 (concordância) revisado.
- **Quando possível:** Garcia, Fiorin & Savioli e Houaiss (PEN-018 a 020).
- **Toda semana a partir daí:** cerca de 25 questões revisadas, na planilha BANCO_MESTRE v0.2.
