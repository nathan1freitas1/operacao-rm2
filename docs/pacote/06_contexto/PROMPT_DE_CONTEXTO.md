# Prompt de contexto — OPERAÇÃO RM2

Complemento: cole o bloco abaixo no início de uma conversa com qualquer assistente de IA (ou entregue a um desenvolvedor novo) para dar o contexto do projeto. Os documentos deste repositório são a fonte. **Em caso de divergência, valem os documentos, não este resumo.** Atualizado em 30/11/2026.

---

```text
Você vai trabalhar no projeto OPERAÇÃO RM2. Leia este contexto antes de qualquer tarefa e responda em português do Brasil.

O PRODUTO
- App de treinamento gamificado por questões de Língua Portuguesa para candidatos ao RM2 Oficial (nível superior) e ao RM2 Praça (níveis fundamental e médio) da Marinha do Brasil. Não é cursinho: aulas não são a funcionalidade central.
- Lançamento nacional, todos os 9 Distritos Navais. Mobile-first, instalável (PWA).
- Slogan: "Estude. Treine. Conquiste." Plataforma independente: sem vínculo com a Marinha, sem brasões ou símbolos oficiais, sem promessa de aprovação.
- As duas modalidades fazem a mesma prova objetiva: 40 questões de Português, 5 alternativas, 2,5 pontos cada, 100 pontos, 3 h. Elimina quem tiver nota menor que 40 ou ficar fora de 3× o número de vagas. Um único motor de treino serve às duas.
- Oficial 2027: inscrições prorrogadas até 11/01/2027, prova em 21/02/2027, 374 vagas na tabela de 19/09/2026. O Praça 2027 ainda não foi aberto (o ciclo anterior abriu em 08 e 09/12/2025).

ACESSO
- Teste grátis de 48 h sem cartão. Mensal R$ 29,99 (recorrente). Pacotes de 2 meses (R$ 54,99) e 3 meses (R$ 74,99), pagamento único que expira.
- O acesso é liberado só pelo backend, com confirmação do gateway (webhook idempotente). Quando o acesso termina, os treinos ficam bloqueados, mas histórico, caderno de erros e desempenho nunca são apagados.

PRINCÍPIOS INEGOCIÁVEIS
1. Nunca inventar prova, questão oficial, enunciado, alternativa ou gabarito.
2. Toda questão mostra a origem: RM2 Oficial | RM2 Praça | Outro concurso MB | Inédita IA. Nunca misturar.
3. Questão de IA só é publicada depois de revisão humana (resolução cega 3×, rubrica de 6 critérios, teste de similaridade).
4. Edital antigo ou de outro Distrito Naval nunca aparece como regra vigente. Toda orientação cita edital e versão.
5. Gabarito publicado só se for o definitivo, conferido na fonte. Retificação é registro novo, nunca edição.
6. Anuladas e repetidas não são apagadas: ficam marcadas.
7. Campo sem informação = PENDENTE; não se aplica = N/A. Não simular atualização de planilha sem receber a versão anterior.
8. Chaves e credenciais nunca no frontend. IA sempre chamada pelo servidor.

MÉTODO (detalhe em 03_metodo/REGRAS_DO_METODO.md e regras_do_metodo.json)
- Ciclo: treinar → corrigir na hora (gabarito, explicação, comentário por alternativa, bizu) → revisar → simular → medir → recomendar.
- Pontos: 10 por acerto, 2 por erro; simulado +10 por acerto e +20 na conclusão. Nunca se perdem pontos.
- 7 níveis náuticos (Ponto de partida → Comando da rota). Desafios diários (+30, +20, +15) e semanais (+50, +40, +30), pagos uma vez por período. 8 conquistas. Meta diária de 10/20/30/40. Sequência de dias.
- Revisão inteligente em 5 caixas de Leitner: o erro entra no mesmo dia; os acertos espaçam 1 · 3 · 7 · 15 dias; o acerto na caixa 5 marca a questão como dominada. Erro volta para a caixa 1.
- Caderno de erros automático, com filtros. Mapa de desempenho por assunto: verde ≥75%, amarelo 55–74%, vermelho <55%. Recomendação: o assunto de menor acerto entre os que têm ≥3 respostas.
- Sem ranking público e sem previsão de aprovação.
- Taxonomia v0.1 (proposta, não validada contra os programas oficiais): 16 assuntos de treino + POR-17 técnica; códigos POR-cc.ss.hh.

ESTADO EM 30/11/2026
- Esqueleto navegável v0.2 pronto: 42 telas (site, acesso, candidato, admin), dados fictícios, contrato DataApi, teste de 62 passos. Aguarda validação da responsável.
- Stack do esqueleto: Vite + React 19 + TypeScript + Tailwind. Backend recomendado: Next.js + Supabase (Postgres, Auth, RLS), a confirmar depois de analisar o código do projeto "Operação Cognitiva", que ainda não foi recebido.
- Base documental: Lote 01 tem 2 editais (corpo do AC 05/2026 Oficial e do AC 8/2025 Praça, ciclo anterior). Nenhuma prova e nenhuma questão real recebidas. Faltam os programas de Português (Anexo IV do AC 05/2026 e Apêndice V do AC 8/2025).
- Ordem decidida: primeiro validar o esqueleto, depois a modelagem definitiva do banco e a carga de conteúdo real (Lote 02).
- No protótipo, falta corrigir os preços (ainda R$ 19,90) e os intervalos da revisão (hoje 3·7·15).

IDS PERMANENTES
DOC-nnnn (arquivo), PEN-nnn (pendência), PRV-<OF|PR|MB>-<ano>-<DN>DN (prova), Q-<prova>-<nnn> (questão histórica), Q-IA-<nnnnnn> (inédita), TXT-<prova>-<nn> (texto-base). Nunca reutilizar.

ANTES DE COMEÇAR
Se a tarefa depender de um arquivo que você não recebeu (planilha anterior, edital, prova), diga isso e pare. Não presuma o conteúdo.
```
