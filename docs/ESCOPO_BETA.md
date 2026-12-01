# Escopo do beta — OPERAÇÃO RM2

Versão 0.1 · 30/11/2026 · proposta para decisão de Nathan e da esposa.
Meta: ter um beta **fechado** no ar a tempo de ser usado por candidatos do Oficial antes da prova de **21/02/2027** (inscrições até 11/01/2027, segundo o material da esposa; datas não verificadas por nós).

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

- Painel admin completo. As questões entram por planilha BANCO_MESTRE carregada por Nathan direto no banco.
- Gamificação elaborada: níveis, desafios, conquistas. No máximo pontos e sequência simples, se sobrar tempo.
- Favoritas, Radar, Editais, relatórios, geração de questões por IA dentro do app.
- Pagamento e assinatura. O beta é gratuito.
- Módulo "Aprender" (microaulas e cartões).

## Por que gratuito

Cobrar exige três coisas ainda em aberto: confirmar se a esposa pode exercer essa atividade comercial como militar da ativa, CNPJ e gateway, e parecer jurídico sobre o uso das provas. Um beta fechado e gratuito, com poucas dezenas de convidados do Instagram, valida o produto sem depender disso. O custo é adiar a receita. A cobrança entra assim que essas três coisas estiverem resolvidas, e o desenho do banco já prevê isso (`plan`, `subscription`, `entitlement`).

## Conteúdo mínimo

- Beta: pelo menos **8 questões validadas por assunto** (16 assuntos, cerca de 130 questões).
- Meta até a prova: 15 por assunto (cerca de 240), como propõe a Bíblia.
- Toda questão revisada por pessoa antes de publicar. Sem revisor, não há beta.
- Todas as questões do beta serão **inéditas** (origem "Inédita IA"), porque não há prova real em mãos.

## Cronograma proposto

Hipótese: Nathan dedica cerca de 10 horas por semana. **Confirmar**; se for menos, o prazo não fecha.

| Semana | Programação (Nathan) | Conteúdo e decisões (esposa) |
|---|---|---|
| 1 · 30/11–06/12 | Projeto Supabase, tabelas e RLS a partir do dicionário | Responder pergunta 17 (poder cobrar). Validar o protótipo. Rodar o lote piloto de 16 questões |
| 2 · 07–13/12 | Autenticação real; separar "questão para responder" de "questão corrigida" | Revisar o piloto. Definir o revisor. Lote 2 |
| 3 · 14–20/12 | Treino e correção contra o banco real; carga de questões por planilha | Lotes seguintes (ritmo semanal) |
| 4 · 21–27/12 | Revisão espaçada e caderno de erros no servidor | Revisão semanal |
| 5 · 28/12–03/01 | Simulado e desempenho | Revisão semanal |
| 6 · 04–10/01 | Deploy, PWA, testes, termos mínimos de uso | Convidar o grupo do beta |
| 7 · 11–17/01 | Beta fechado no ar. Correção de bugs | Acompanhar feedback |
| 8 a 12 · 18/01–21/02 | Ajustes, mais conteúdo, pagamento se a parte legal permitir | Crescer o banco até ~240 |

## Riscos que mais pesam

1. **Revisão humana.** Cerca de 130 questões em 4 a 5 semanas dá ~30 por semana para um único revisor. Sem revisor, o conteúdo não sai.
2. **Calibragem.** Sem provas reais do RM2, as questões inéditas não têm referência de estilo e dificuldade da banca. Conseguir provas anteriores melhora muito o produto.
3. **Parte legal.** A pergunta 17 pode barrar a cobrança. O beta gratuito reduz o risco, mas não o elimina: confirmar também se divulgar e operar o beta é permitido.
4. **Tempo parcial.** O prazo da Bíblia (12 semanas) assume um engenheiro dedicado. Aqui o escopo foi cortado por isso.
5. **Programa oficial.** Falta o Anexo IV (Oficial) para validar a taxonomia dos 16 assuntos.

## Ponto de decisão

Ao fim da **semana 3 (20/12)**, avaliar: banco no ar, treino funcionando e pelo menos 50 questões revisadas? Se não, a prova de 21/02 sai do alvo e o beta passa a mirar o ciclo do Praça.

## O que preciso da esposa, por data

- **Até 06/12:** resposta da pergunta 17; lote piloto rodado; validação do protótipo.
- **Até 13/12:** nome do revisor de Português; piloto revisado.
- **Toda semana a partir daí:** um lote de questões revisado, na planilha BANCO_MESTRE.
