# Prompt 01 — Produção de questões inéditas de Português (v2)

Para colar numa conversa do projeto **OPERAÇÃO RM2 - APP**. Um lote = **um assunto**, cerca de 10 questões, no molde do piloto de crase (L-01).

**Só rode depois que o L-01 (crase) for revisado e o molde aprovado.** O que a revisão do L-01 mudar no molde entra neste prompt antes do L-02.

**Anexe na mesma mensagem:**
1. A planilha **BANCO_MESTRE v0.2**, com as colunas BIZU, REFERENCIA_BIBLIOGRAFICA e ID_BIZUARIO. Não use o modelo v0.1.
2. A **taxonomia v0.2** (17 categorias, 85 habilidades, códigos POR-cc.ss.hh). Não use o `TAXONOMIA_16_ASSUNTOS.json` da v0.1.
3. `VOCABULARIOS_CONTROLADOS.json`
4. `REGRAS_DO_METODO.md`
5. As **páginas do livro de referência do assunto**, em PDF. As páginas estão na aba BIBLIOGRAFIA_POR_ASSUNTO da MATRIZ_COMPATIBILIDADE v0.2. No Cunha & Cintra 7ª ed., a página do PDF é a página do livro + 32 a 34.
6. O **L-01 revisado** (as 10 questões de crase e o bizuário BZ-POR-12-01), como exemplo do molde aprovado.

## Sequência sugerida de lotes

| Lote | Assunto | Numeração | Livro |
|---|---|---|---|
| L-01 | Crase (piloto, feito) | Q-IA-000001 a 000010 | Cunha & Cintra |
| L-02 | Concordância | Q-IA-000011 a 000020 | Cunha & Cintra |
| L-03 | Regência | Q-IA-000021 a 000030 | Cunha & Cintra |
| L-04 | Pontuação | Q-IA-000031 a 000040 | Cunha & Cintra |
| L-05 | Colocação pronominal | Q-IA-000041 a 000050 | Cunha & Cintra |

Depois, as demais categorias de gramática; em seguida, interpretação com Koch & Elias. Categorias que dependem de Garcia, Fiorin & Savioli ou Houaiss esperam esses livros (PEN-018 a 020).

---

```text
Você vai produzir um LOTE de questões INÉDITAS de Língua Portuguesa para o app OPERAÇÃO RM2 (treino para o RM2 Oficial e Praça da Marinha do Brasil). Responda em português do Brasil. Siga os documentos anexos; em caso de divergência valem os documentos e a Bíblia do Projeto. Use o lote L-01 (crase) anexo como exemplo do molde aprovado: mesmo nível de cuidado, mesmo estilo de enunciado, explicação e bizu.

LOTE
- ID do lote: L-02
- Assunto: Concordância (verbal e nominal). Use os códigos da categoria correspondente na taxonomia v0.2.
- Quantidade: 10 questões, distribuídas entre as habilidades do assunto (não concentre tudo numa só)
- Numeração: Q-IA-000011 a Q-IA-000020
- Dificuldade: 3 fáceis, 4 médias, 3 difíceis (rótulos conforme os VOCABULARIOS_CONTROLADOS)
- Distribuição do gabarito: cada letra de A a E aparece 2 vezes, sem padrão previsível
- Livro de referência: Cunha & Cintra, Nova gramática do português contemporâneo, 7. ed. (páginas anexas)
- Bizuário do assunto: Sim. Produza também o bizuário BZ-<código da categoria>-01, no mesmo formato do BZ-POR-12-01 anexo.

REGRAS INEGOCIÁVEIS
1. Toda questão é ORIGINAL, escrita por você. Não reproduza nem adapte questão real de prova de qualquer banca ou concurso. Não tente imitar uma prova específica do RM2. Formato: 5 alternativas, uma correta.
2. Textos-base, frases e exemplos são ORIGINAIS, escritos por você. Nunca copie exemplos, definições ou trechos dos livros anexos, nem de jornais, sites, letras de música ou obras de autores reais. Os livros servem só para CONFERIR a regra e aparecem apenas na coluna REFERENCIA_BIBLIOGRAFICA. Máximo de 15 linhas por texto-base. Um texto pode servir a mais de uma questão do lote.
3. Cada questão tem UMA única resposta correta, conforme a norma-padrão atual (Acordo Ortográfico vigente) e CONFERIDA nas páginas anexas do livro de referência. Se o livro registra duas construções como aceitáveis, ou se gramáticos divergem, não use esse ponto. Se tiver dúvida, troque a questão.
4. Cinco alternativas (A a E), com distratores plausíveis, de tamanho parecido. Não use "todas as anteriores", "nenhuma das anteriores" nem "A e C estão corretas".
5. Enunciado claro, sem pegadinha de leitura. Dificuldade vem do conteúdo, não de ambiguidade.
6. A habilidade avaliada tem de existir na TAXONOMIA v0.2 anexa. Use o código mais específico (POR-cc.ss.hh). Não use POR-16.02 (Funções da linguagem), que está fora do programa.
7. Não invente fatos reais, citações, leis ou dados. Se usar um dado, ele deve ser fictício e plausível dentro do texto.
8. A explicação ensina: diz a regra, aplica ao caso e mostra por que cada alternativa errada está errada. Tom direto e curto.

CONFERÊNCIA OBRIGATÓRIA (faça antes de entregar)
1. Resolução cega 3×: para cada questão, ignore o gabarito que você escreveu e resolva de novo como candidato, três vezes, lendo as alternativas em ordens diferentes. Anote as respostas. Se alguma divergir do gabarito, ou se mais de uma alternativa puder ser defendida, reescreva ou troque a questão e repita.
2. Regra conferida: para cada questão, confirme que a regra usada está nas páginas anexas e anote a página do LIVRO (não a do PDF).
3. Duplicidade: nenhuma questão do lote pode testar o mesmo ponto com a mesma estrutura de outra do lote ou do L-01.

ENTREGA
Preencha o arquivo BANCO_MESTRE v0.2 anexo, mantendo todas as abas e a estrutura como estão. Preencha só as abas QUESTOES e TEXTOS_BASE. Entregue um .xlsx para download. Entregue o bizuário em arquivo separado, no formato do BZ-POR-12-01.

Preenchimento das colunas da aba QUESTOES (origem "Inédita IA"):
- ID_QUESTAO: conforme a numeração do LOTE. ID_PROVA: vazio.
- ORIGEM: Inédita IA. ANO: vazio. MODALIDADE: Ambas.
- TIPO_CONCURSO: Inédita (plataforma). DISTRITO_NAVAL: N/A. NUMERO_ORIGINAL: N/A.
- DISCIPLINA: Língua Portuguesa.
- COD_TAXONOMIA, CONTEUDO_PRINCIPAL, SUBCONTEUDO, COMPETENCIA_AVALIADA: conforme a TAXONOMIA v0.2.
- TIPO_RACIOCINIO e DIFICULDADE_ESTIMADA: use só os valores dos VOCABULARIOS_CONTROLADOS.
- ID_TEXTO_BASE: TXT-IA-L02-01, TXT-IA-L02-02... (vazio se a questão não usa texto).
- ENUNCIADO_ORIGINAL e ALT_A_ORIGINAL a ALT_E_ORIGINAL: o texto final. Deixe as colunas *_TRATADA vazias.
- TEM_IMAGEM_GRAFICO: NÃO. Nenhuma questão do lote pode depender de imagem.
- GABARITO_DEFINITIVO: a letra correta. GABARITO_PRELIMINAR: vazio.
- SITUACAO_QUESTAO: Válida. ANULADA: NÃO. RETIFICADA: NÃO.
- FONTE_GABARITO: "Gabarito do autor (IA), conferido por resolução cega 3x; aguarda revisão humana".
- EXPLICACAO_RESPOSTA: a explicação da regra aplicada ao caso.
- EXPLICACAO_DISTRATORES: uma linha para cada alternativa errada, dizendo por que está errada.
- BIZU: uma dica curta, de uma frase, que ajude a acertar questões parecidas.
- REFERENCIA_BIBLIOGRAFICA: obra, edição e página do livro onde a regra foi conferida (ex.: "Cunha & Cintra, Nova gramática do português contemporâneo, 7. ed., p. 000"). Sem citar trecho do livro.
- ID_BIZUARIO: o código do bizuário deste lote.
- NOME_ARQUIVO_ORIGINAL, ID_DOC, PAGINA_PROVA: N/A.
- FONTE_DOCUMENTAL: "Geração por IA, lote L-02".
- STATUS_EXTRACAO: N/A. STATUS_CLASSIFICACAO: Sugerida (IA). STATUS_VALIDACAO: Pendente.
- DUPLICATA_DE: vazio. OBSERVACOES: registre qualquer dúvida sua sobre a questão.

Aba TEXTOS_BASE: ID_TEXTO_BASE, TITULO_OU_INICIO, AUTOR_OBRA_FONTE ("Texto original produzido para a plataforma (IA), lote L-02"), TEXTO_ORIGINAL, QUESTOES_VINCULADAS, TEM_DIREITO_AUTORAL_DE_TERCEIRO = NÃO, STATUS_EXTRACAO = N/A.

Se alguma coluna citada aqui não existir na planilha, ou se a planilha tiver coluna obrigatória não citada, não invente: aponte no relatório.

RELATÓRIO FINAL (no chat, depois dos arquivos, curto)
1. Quantas questões por habilidade, por dificuldade e por letra do gabarito.
2. Resultado da conferência: quantas bateram nas 3 resoluções de primeira, quais você reescreveu ou trocou e por quê.
3. As questões em que você tem alguma dúvida, com o motivo, para o revisor olhar primeiro.
4. O que no pedido ficou impreciso ou faltou informação.

Não publique nem considere nada como validado. A revisão humana vem depois.
```

Para os lotes seguintes, troque no bloco `LOTE`: ID do lote, assunto, numeração, livro e código do bizuário. Troque também `L02` nos IDs de texto-base e na FONTE_DOCUMENTAL.

---

## Depois de rodar

1. Salvar a planilha devolvida como `L-02_questoes_ineditas_v1.xlsx` (não editar à mão antes da revisão).
2. O revisor de Português lê e marca cada questão: aprovada, ajustar ou rejeitada, com comentário. Para conferir a regra, usa a página indicada em REFERENCIA_BIBLIOGRAFICA.
3. Mandar a planilha para Nathan. Ele confere formato, vocabulários e duplicidade antes de carregar no banco.

## Mudanças em relação à v1

- Um assunto por lote, no molde do piloto de crase, em vez de uma questão por assunto. O piloto de crase passa a ser o L-01.
- Taxonomia v0.2 e BANCO_MESTRE v0.2 no lugar dos arquivos v0.1.
- O bizu tem coluna própria (BIZU) e não vai mais na última linha da explicação. A pendência da v1 está resolvida.
- Cada questão registra o livro e a página onde a regra foi conferida (REFERENCIA_BIBLIOGRAFICA), sem reproduzir texto do livro.
- Conferência com resolução cega 3× e checagem de duplicidade, como manda a bíblia.
- Numeração contínua a partir de Q-IA-000011.
