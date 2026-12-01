# Regras do método — OPERAÇÃO RM2

Versão 1.0 · 30/11/2026. Especificação das regras de treino, revisão e gamificação. A versão para máquina está em `regras_do_metodo.json`. A fundamentação científica de cada regra está no `PORTFOLIO_GAMIFICACAO_E_APRENDIZAGEM_v1.pdf`, na mesma pasta.

Legenda: **VIGENTE** = já implementado no protótipo v0.2 (`src/data/demo/demoApi.ts` e `seed.ts`). **PROPOSTA** = recomendada no portfólio e aguardando aprovação. **CORRIGIR** = o protótipo diverge da regra decidida.

Todos os valores devem ficar configuráveis no painel administrativo. Nada fica fixo no código.

---

## 1. Formato da prova (referência para simulados)

Fonte: AC nº 05/2026 (Oficiais) e AC nº 8/2025 (Praças), Com1ºDN, itens 8.1 a 8.9.

| Parâmetro | Valor |
| --- | --- |
| Questões | 40, só Língua Portuguesa |
| Alternativas | 5 (A–E) |
| Pontos | 2,5 por questão, 100 no total |
| Duração | 3 horas |
| Eliminação | nota menor que 40 pontos (menos de 16 acertos) ou fora de 3× o número de vagas |

## 2. Caixas de revisão (revisão inteligente, sistema de Leitner)

| Caixa | Como a questão chega aqui | Próxima revisão | Se acertar | Se errar |
| --- | --- | --- | --- | --- |
| 1 | Errou em qualquer modo (treino, simulado, desafio, diagnóstico) | no mesmo dia | vai para a caixa 2 | continua na 1 |
| 2 | Acertou na caixa 1 | +1 dia | vai para a caixa 3 | volta para a 1 |
| 3 | Acertou na caixa 2 | +3 dias | vai para a caixa 4 | volta para a 1 |
| 4 | Acertou na caixa 3 | +7 dias | vai para a caixa 5 | volta para a 1 |
| 5 | Acertou na caixa 4 | +15 dias | **dominada**: sai da revisão | volta para a 1 |

Regras complementares:

- Só conta como revisão a resposta dada no modo **Revisão inteligente**. Acertar a mesma questão num treino comum não move a caixa.
- Errar em qualquer modo manda a questão para a caixa 1 com revisão no mesmo dia.
- Questões anuladas saem da revisão.
- A questão dominada continua no caderno de erros, marcada como **superada**.
- Revisões atrasadas acumulam. Não há penalidade; aparecem primeiro as mais atrasadas.

**CORRIGIR no protótipo:** hoje o protótipo usa `steps = [0, 1, 3, 7, 15]` indexado pela caixa de destino. Na prática ele dá 3, 7 e 15 dias e pula o intervalo de 1 dia. A regra certa é 1 · 3 · 7 · 15. Correção: usar `steps[novaCaixa - 1]` (ou `[0, 0, 1, 3, 7, 15]`) e tirar a questão da revisão quando ela for acertada na caixa 5.

**PROPOSTA:** se o candidato informar a data da prova, comprimir os intervalos para que toda questão em revisão tenha pelo menos 2 passagens nos últimos 15 dias antes da prova.

## 3. Pontuação

| Evento | Pontos | Situação |
| --- | ---: | --- |
| Acerto em qualquer treino | 10 | VIGENTE |
| Erro em qualquer treino | 2 | VIGENTE (o esforço conta) |
| Simulado concluído | 10 por acerto + 20 de bônus | VIGENTE |
| Desafio diário cumprido | 15 a 30 | VIGENTE (seção 5) |
| Desafio semanal cumprido | 30 a 50 | VIGENTE (seção 5) |
| Questão anulada | 0 | VIGENTE |
| Resposta confirmada em menos de 5 segundos | 0 | PROPOSTA (contra chute) |

Pontos nunca são perdidos.

## 4. Níveis ("níveis de rota")

| Nível | Nome | Pontos mínimos (VIGENTE) | Pontos mínimos (PROPOSTA) |
| ---: | --- | ---: | ---: |
| 1 | Ponto de partida | 0 | 0 |
| 2 | Rota traçada | 150 | 300 |
| 3 | Navegação costeira | 400 | 1.000 |
| 4 | Mar aberto | 800 | 2.200 |
| 5 | Travessia | 1.400 | 4.000 |
| 6 | Longo curso | 2.200 | 6.500 |
| 7 | Comando da rota | 3.200 | 10.000 |

Justificativa da proposta: com cerca de 182 pontos por dia (20 questões com 70% de acerto mais a meta diária), a curva atual chega ao nível 7 em cerca de 18 dias. A proposta leva cerca de 55 dias, mais perto das 8 a 12 semanas de uma preparação típica.

O vocabulário é náutico, sem patentes militares.

## 5. Desafios

Cada recompensa é paga **uma vez por período** (dia do calendário; semana ISO).

| Desafio | Período | Meta | Recompensa |
| --- | --- | --- | ---: |
| Meta do dia | Diário | Responder a meta diária do candidato | +30 |
| Mira certeira | Diário | Acertar 8 questões | +20 |
| Revisão do dia | Diário | Responder 3 questões da revisão | +15 |
| Simulado da semana | Semanal | Concluir 1 simulado | +50 |
| 5 dias em rota | Semanal | Treinar 5 dias seguidos | +40 |
| Cobertura | Semanal | Treinar 5 assuntos diferentes | +30 |

## 6. Meta diária e sequência de dias

- A meta diária é escolhida no onboarding: 10 (leve), 20 (regular), 30 (intenso) ou 40 (reta final) questões. Pode ser alterada no perfil.
- A sequência conta dias seguidos com pelo menos 1 questão respondida. A sequência de hoje continua válida até o fim do dia se houve treino ontem.
- Perder a sequência não tira pontos, níveis nem conquistas. A melhor sequência fica registrada.
- **PROPOSTA:** um dia de descanso por semana sem treino não quebra a sequência.

## 7. Conquistas

| ID | Conquista | Condição |
| --- | --- | --- |
| first | Primeiro passo | 1ª questão respondida |
| combo10 | Sequência firme | 10 acertos seguidos |
| q100 | 100 questões | 100 questões respondidas |
| sim1 | Primeiro simulado | 1 simulado concluído |
| sim80 | Acima de 80% | 80% ou mais em um simulado |
| streak7 | 7 dias em rota | 7 dias seguidos |
| topics8 | Cobertura ampla | 8 assuntos diferentes treinados |
| review10 | Revisão em dia | 10 respostas na revisão |

## 8. Desempenho e recomendação

- Acerto = acertos ÷ respondidas. Anuladas ficam fora do cálculo.
- Cores do mapa por assunto: verde a partir de 75%, amarelo de 55% a 74%, vermelho abaixo de 55%; assunto com menos de 3 respostas fica sem cor (dados insuficientes).
- **Recomendação de treino:** entre os assuntos com pelo menos 3 respostas, o de menor acerto. Sem dados, sugere treino misto.
- Diagnóstico inicial de 8 questões no onboarding cria o primeiro mapa.
- Não há previsão de aprovação nem ranking público.

## 9. Simulados

| Formato | Questões | Tempo |
| --- | ---: | ---: |
| Formato prova | 40 | 3 h |
| Simulado curto | 10 | 25 min |
| Personalizado | 5 a 30 | livre |

Cronômetro visível, com alerta aos 5 minutos e ao último minuto finais. Navegação livre e marcação para revisar; respostas salvas a cada toque (o simulado pode ser retomado). O gabarito só aparece no fim. Encerramento automático quando o tempo acaba. O resultado mostra o acerto por assunto, a comparação com o simulado anterior e manda os erros para a revisão. O resultado também mostra a referência eliminatória de 40 pontos (16 acertos), sempre com o aviso de que a classificação depende de vagas e concorrência.

## 10. Caderno de erros

- Entra toda questão errada em qualquer modo. Anuladas não entram.
- Por questão ficam registrados: assunto, origem, letra marcada, gabarito, número de erros, data do último erro e caixa na revisão.
- Filtros: assunto, período, origem, recorrentes (2 ou mais erros), persistentes e superadas.
- **PROPOSTA (Fase 2):** registrar o motivo do erro (não sabia a regra, confundiu regras, leitura apressada, interpretação, chute) e o nível de certeza (tinha certeza, estava em dúvida, chutei).

## 11. Acesso (referência)

Teste grátis de 48 h sem cartão. Mensal R$ 29,99, recorrente. Pacote de 2 meses R$ 54,99 e de 3 meses R$ 74,99, pagamento único que expira no fim do período. O acesso é liberado só pelo backend. Quando o acesso termina, os treinos ficam bloqueados, mas o histórico, o caderno de erros e o desempenho continuam guardados.
