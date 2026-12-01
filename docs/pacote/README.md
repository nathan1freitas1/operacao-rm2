# OPERAÇÃO RM2 — pacote para o repositório

Exportado em 30/11/2026. Reúne o material produzido até aqui para o app de treino de Língua Portuguesa para o RM2 Oficial e o RM2 Praça (Marinha do Brasil).

**Hierarquia em caso de divergência:** `07_complementares/BIBLIA_DO_PROJETO.pdf` > `03_metodo/REGRAS_DO_METODO.md` > documentos v0.1 e v0.2. Os preços da Arquitetura v0.1 (R$ 19,90) estão superados.

## Conteúdo

| Pasta | O que tem | Formato |
| --- | --- | --- |
| `01_arquitetura/` | Documento de arquitetura e plano do produto v0.1 (diagnóstico, MVP, banco, stack, IA, importação, admin, custos, riscos) | .md + .pdf |
| | Dicionário de dados: colunas do BANCO_MESTRE, vocabulários, entidades e DDL do banco proposto, entidades acrescentadas pelo esqueleto | .md + .csv + .json |
| `02_planilhas_modelo/` | **BANCO_MESTRE_QUESTOES (modelo v0.1)**, com 9 abas: LEIA-ME, RESUMO, QUESTOES, TEXTOS_BASE, PROBLEMAS, TAXONOMIA, DICIONARIO_DADOS, VOCABULARIOS e HISTORICO_VERSOES. Abas de dados vazias, com validação de listas | .xlsx |
| | Cabeçalhos das abas QUESTOES, TEXTOS_BASE e PROBLEMAS, para importação | .csv |
| | INVENTARIO_DOCUMENTAL, MATRIZ_GERAL_PROVAS e MATRIZ_COMPATIBILIDADE_EDITAIS_QUESTOES (v0.1, Lote 01) | .xlsx |
| `03_metodo/` | Taxonomia dos 16 assuntos (3 níveis, códigos POR-cc.ss.hh) | .md + .json + .csv |
| | Regras do método: prova, caixas de revisão, pontuação, níveis, desafios, meta e sequência, conquistas, desempenho, simulados, caderno de erros, acesso | .md + .json |
| | Portfólio de gamificação e aprendizagem, com os fundamentos científicos e as referências | .pdf |
| `04_fontes/lote_01_editais/` | Os 2 editais do Lote 01, originais e sem alteração, renomeados pelo ID, com SHA-256 | .pdf |
| `05_questoes_reais/` | **Vazia: nenhuma prova ou questão real foi recebida ainda.** O LEIA-ME explica como entra o Lote 02 | .md |
| `06_contexto/` | Prompt de contexto do projeto, como complemento | .md |
| `07_complementares/` | Bíblia do Projeto e documento do Esqueleto do App v0.2 | .pdf |
| `08_codigo/` | Código do esqueleto navegável v0.2 (Vite + React + TS + Tailwind) | .zip |

## O que é real, fictício e pendente

- **Real:** os 2 editais e os metadados extraídos deles (inventário, formato da prova, datas). As datas e vagas do Oficial 2027 vêm da Agência Marinha de Notícias (19/09 e 10/11/2026).
- **Fictício:** todo o conteúdo de questões dentro do código (31 questões DEMO, 3 exemplos de IA, usuários e gabaritos de demonstração).
- **Proposta, não validada:** a taxonomia (ainda não confrontada com os programas oficiais) e os itens marcados PROPOSTA nas regras do método.
- **Pendente:** programas de Português (Anexo IV do AC 05/2026; Apêndice V do AC 8/2025), avisos dos demais Distritos Navais, provas e gabaritos anteriores, parecer jurídico sobre o uso das provas, escolha de gateway e stack definitiva.

## Documentos vivos (originais no Claude)

- Bíblia do Projeto: https://claude.ai/artifact/EKpnRq6yHYDiyno4niPQn1
- Arquitetura v0.1: https://claude.ai/artifact/V6JBBey1CTi21e1GqCGnXY
- Esqueleto do App v0.2: https://claude.ai/artifact/PDGukvAH6phja3fNGfgWtx
- Protótipo navegável: https://claude.ai/artifact/Wj6AtwENV6qcDBG7tSy4Sw

Os links podem exigir permissão de acesso. Os arquivos deste pacote são cópias tiradas em 30/11/2026.
