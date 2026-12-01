# Questões reais — situação em 30/11/2026

**Não há nenhuma questão real no repositório.** Esta pasta está vazia de propósito.

| Indicador (Lote 01) | Valor |
| --- | ---: |
| Provas recebidas | 0 |
| Questões extraídas | 0 |
| Gabaritos recebidos | 0 |
| Textos-base extraídos | 0 |

Por quê: os dois arquivos do Lote 01 são avisos de convocação (editais), não provas. Não chegou nenhuma prova anterior do RM2 Oficial ou do RM2 Praça, nem gabarito. A regra do projeto proíbe inventar ou reconstruir questões, enunciados, alternativas ou gabaritos.

## O que existe e NÃO deve entrar aqui

- **31 questões fictícias de demonstração** (`DEMO-nnn`) e **3 exemplos de questão de IA** (`Q-IA-00000x`), dentro do código do esqueleto (`08_codigo`, arquivos `src/data/demo/content.ts` e `seed.ts`). Foram escritas só para testar a interface, levam o selo "DEMO · questão fictícia" e **não são** questões oficiais nem inéditas revisadas. Se forem reaproveitadas como inéditas, precisam passar pelo pipeline de IA e pela revisão humana como qualquer outra.

## Como esta pasta vai ser preenchida (Lote 02)

1. Receber as provas e os gabaritos (preliminar e definitivo) e registrar cada arquivo no INVENTARIO_DOCUMENTAL (DOC-nnnn, SHA-256).
2. Registrar cada prova na MATRIZ_GERAL_PROVAS (`PRV-<OF|PR|MB>-<ano>-<DN>DN`).
3. Extrair as questões para o BANCO_MESTRE (aba QUESTOES, `Q-<prova>-<nnn>`), com o texto original intacto e STATUS_EXTRACAO.
4. Conferir o gabarito na fonte. Anuladas e retificadas ficam marcadas, nunca apagadas.
5. Classificar pela taxonomia (`03_metodo`). A classificação sugerida por IA precisa de confirmação humana.

Estrutura sugerida quando houver conteúdo: `provas/<ID_PROVA>.pdf`, `gabaritos/<ID_PROVA>_<tipo>.pdf` e o BANCO_MESTRE atualizado com o número do lote no HISTORICO_VERSOES.
