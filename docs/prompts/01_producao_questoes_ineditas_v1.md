# Prompt 01 — Produção de questões inéditas de Português (v1)

Para colar na sala do Claude da esposa. **Anexe na mesma mensagem:**
1. `BANCO_MESTRE_QUESTOES_OPERACAO_RM2_MODELO_v0.1.xlsx`
2. `TAXONOMIA_16_ASSUNTOS.json`
3. `VOCABULARIOS_CONTROLADOS.json`
4. `REGRAS_DO_METODO.md`

Rode primeiro o **lote piloto L-01** (16 questões, uma por assunto). Depois que o piloto for revisado, repita com lotes maiores trocando só o bloco `LOTE`.

---

```text
Você vai produzir um LOTE de questões INÉDITAS de Língua Portuguesa para o app OPERAÇÃO RM2 (treino para o RM2 Oficial e Praça da Marinha do Brasil). Responda em português do Brasil. Siga os documentos anexos; em caso de divergência valem os documentos e a Bíblia do Projeto.

LOTE
- ID do lote: L-01 (piloto)
- Quantidade: 16 questões, uma para cada assunto POR-01 a POR-16
- Numeração: Q-IA-000101 a Q-IA-000116
- Dificuldade: 5 fáceis, 7 médias, 4 difíceis, distribuídas entre os assuntos
- Distribuição do gabarito: A, B, C, D e E aparecendo de forma equilibrada, sem padrão previsível

REGRAS INEGOCIÁVEIS
1. Toda questão é ORIGINAL, escrita por você. Não reproduza nem adapte questão real de prova de qualquer banca ou concurso. Não tente imitar uma prova específica do RM2. Se precisar de referência, use só o formato: 40 questões, 5 alternativas, uma correta.
2. Textos-base também são ORIGINAIS, escritos por você. Nunca cole trechos de livros, jornais, sites, letras de música ou obras de autores reais, nem use nomes de autores reais como fonte. Máximo de 15 linhas por texto. Um texto pode servir a mais de uma questão do lote.
3. Cada questão tem UMA única resposta correta, defensável pela norma-padrão atual (com o Acordo Ortográfico vigente). Evite pontos em que gramáticos divergem ou em que há mais de uma resposta aceitável. Se tiver dúvida, troque a questão.
4. Cinco alternativas (A a E), com distratores plausíveis, de tamanho parecido. Não use "todas as anteriores", "nenhuma das anteriores" nem "A e C estão corretas".
5. Enunciado claro, sem pegadinha de leitura. Dificuldade vem do conteúdo, não de ambiguidade.
6. A habilidade avaliada tem de existir na TAXONOMIA anexa. Use o código mais específico (POR-cc.ss.hh).
7. Não invente fatos reais, citações, leis ou dados. Se usar um dado, ele deve ser fictício e plausível dentro do texto.
8. A explicação ensina: diz a regra, aplica ao caso e mostra por que cada alternativa errada está errada. Tom direto e curto.

CONFERÊNCIA OBRIGATÓRIA (faça antes de entregar)
Para cada questão, ignore o gabarito que você escreveu e resolva de novo como se fosse um candidato. Anote a resposta que encontrou. Se divergir do gabarito, ou se achar que mais de uma alternativa pode ser defendida, reescreva a questão ou descarte e substitua. Repita a conferência até todas baterem.

ENTREGA
Preencha o arquivo BANCO_MESTRE anexo, mantendo todas as abas e a estrutura como estão. Preencha só as abas QUESTOES e TEXTOS_BASE. Entregue um .xlsx para download.

Preenchimento das colunas da aba QUESTOES (origem "Inédita IA"):
- ID_QUESTAO: Q-IA-000101 em diante. ID_PROVA: vazio.
- ORIGEM: Inédita IA. ANO: vazio. MODALIDADE: Ambas.
- TIPO_CONCURSO: Inédita (plataforma). DISTRITO_NAVAL: N/A. NUMERO_ORIGINAL: N/A.
- DISCIPLINA: Língua Portuguesa.
- COD_TAXONOMIA, CONTEUDO_PRINCIPAL, SUBCONTEUDO, COMPETENCIA_AVALIADA: conforme a TAXONOMIA.
- TIPO_RACIOCINIO e DIFICULDADE_ESTIMADA: use só os valores dos VOCABULARIOS_CONTROLADOS.
- ID_TEXTO_BASE: TXT-IA-L01-01, TXT-IA-L01-02... (vazio se a questão não usa texto).
- ENUNCIADO_ORIGINAL e ALT_A_ORIGINAL a ALT_E_ORIGINAL: o texto final. Deixe as colunas *_TRATADA vazias.
- TEM_IMAGEM_GRAFICO: NÃO. Nenhuma questão do lote pode depender de imagem.
- GABARITO_DEFINITIVO: a letra correta. GABARITO_PRELIMINAR: vazio.
- SITUACAO_QUESTAO: Válida. ANULADA: NÃO. RETIFICADA: NÃO.
- FONTE_GABARITO: "Gabarito do autor (IA), conferido por resolução independente; aguarda revisão humana".
- EXPLICACAO_RESPOSTA: a explicação da regra. Na última linha acrescente "Bizu: " e uma dica curta de uma frase.
- EXPLICACAO_DISTRATORES: uma linha para cada alternativa errada, dizendo por que está errada.
- NOME_ARQUIVO_ORIGINAL, ID_DOC, PAGINA_PROVA: N/A.
- FONTE_DOCUMENTAL: "Geração por IA, lote L-01".
- STATUS_EXTRACAO: N/A. STATUS_CLASSIFICACAO: Sugerida (IA). STATUS_VALIDACAO: Pendente.
- DUPLICATA_DE: vazio. OBSERVACOES: registre qualquer dúvida sua sobre a questão.

Aba TEXTOS_BASE: ID_TEXTO_BASE, TITULO_OU_INICIO, AUTOR_OBRA_FONTE ("Texto original produzido para a plataforma (IA), lote L-01"), TEXTO_ORIGINAL, QUESTOES_VINCULADAS, TEM_DIREITO_AUTORAL_DE_TERCEIRO = NÃO, STATUS_EXTRACAO = N/A.

RELATÓRIO FINAL (no chat, depois do arquivo, curto)
1. Quantas questões por assunto, por dificuldade e por letra do gabarito.
2. Resultado da conferência: quantas bateram de primeira, quais você reescreveu ou trocou e por quê.
3. As questões em que você tem alguma dúvida, com o motivo, para o revisor olhar primeiro.
4. O que no pedido ficou impreciso ou faltou informação.

Não publique nem considere nada como validado. A revisão humana vem depois.
```

---

## Depois de rodar

1. Salvar a planilha devolvida como `L-01_questoes_ineditas_v1.xlsx` (não editar à mão antes da revisão).
2. O revisor de Português lê e marca cada questão: aprovada, ajustar ou rejeitada, com comentário.
3. Mandar a planilha para Nathan. Ele confere formato, vocabulários e duplicidade antes de carregar no banco.

## Pendência conhecida

O dicionário do BANCO_MESTRE não tem coluna própria para o **bizu**. Por ora ele vai como última linha da `EXPLICACAO_RESPOSTA`. Quando o banco for criado, decidir se vira coluna.
