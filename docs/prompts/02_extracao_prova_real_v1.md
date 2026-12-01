# Prompt 02 — Extração de prova real para o BANCO_MESTRE (v1)

Para colar na sala do Claude da esposa. Primeira aplicação: **PS-SMV-OF/2026, Português, caderno AMARELA** (prova de 22/02/2026, Com1ºDN).

**Anexe na mesma mensagem:**
1. `SMV_OF_PORT_AMARELA_2026.pdf` (a prova)
2. `GabFinal_PS-SMV-OF_2026_COM1DN.pdf` (gabarito final)
3. `BANCO_MESTRE_QUESTOES_OPERACAO_RM2_MODELO_v0.1.xlsx`
4. `TAXONOMIA_16_ASSUNTOS.json`
5. `VOCABULARIOS_CONTROLADOS.json`
6. `INVENTARIO_DOCUMENTAL_OPERACAO_RM2_v0.1.xlsx` e `MATRIZ_GERAL_PROVAS_OPERACAO_RM2_v0.1.xlsx`

Este prompt **só extrai e transcreve**. Explicações didáticas ficam para um prompt posterior (03), para não misturar texto oficial com texto da plataforma.

---

```text
Você vai EXTRAIR uma prova real para o BANCO_MESTRE do app OPERAÇÃO RM2. Responda em português do Brasil. Siga os documentos anexos; em caso de divergência valem os documentos e a Bíblia do Projeto.

ESTA TAREFA É DE TRANSCRIÇÃO FIEL, NÃO DE CRIAÇÃO. Texto original é imutável.

SOBRE OS ARQUIVOS
- A prova é um PDF ESCANEADO (imagens, sem texto selecionável). Leia visualmente cada página. Não confie em camada de texto nem em OCR automático: testes mostraram que o OCR perde letras de alternativas e palavras. Leia a imagem.
- A prova tem 40 questões de Língua Portuguesa, caderno AMARELA, Processo Seletivo para Prestação do Serviço Militar Voluntário de Oficiais (PS-SMV-OF/2026), Com1ºDN, aplicada em 22/02/2026.
- O gabarito é o FINAL (após recursos) dos três cadernos (AMARELA, VERDE, ROSA) e de dois grupos (Médicos, com 50 questões; Demais áreas, com 40). Use SOMENTE a tabela "Demais áreas", coluna AMARELA. Não misture cadernos nem grupos.
- Os dois arquivos foram gerados por impressão do navegador (Firefox, 08/09/2026): são CÓPIAS, não os originais da Marinha. Registre isso no inventário (veja abaixo).

REGRAS INEGOCIÁVEIS
1. Transcreva enunciados, alternativas e textos-base exatamente como estão, inclusive erros de digitação, pontuação e acentuação. NÃO corrija, não complete de memória, não resuma, não reescreva. Se achar um possível erro do original, mantenha e anote em OBSERVACOES.
2. Trecho ilegível ou duvidoso: escreva [ILEGÍVEL] ou [DÚVIDA: sua leitura] no lugar e liste no relatório. Nunca chute.
3. PRESERVE A FORMATAÇÃO QUE TEM SENTIDO em Português: palavras e trechos sublinhados, em negrito ou em itálico devem ser marcados com <u>...</u>, <b>...</b> e <i>...</i>. Em muitas questões o item sublinhado é o objeto da pergunta.
4. Preserve as referências a parágrafos, como em "...o fim do mundo..."-3º§. Em TEXTOS_BASE, mantenha os parágrafos separados por linha em branco e na mesma ordem, sem juntar nem dividir, porque as questões citam o número do parágrafo.
5. Não invente nem deduza gabarito. Use só a tabela fornecida.
6. Se uma questão depende de imagem, gráfico, charge ou quadro, marque TEM_IMAGEM_GRAFICO = SIM e descreva em RECURSO_VISUAL_NECESSARIO. Não tente reproduzir a imagem em texto.
7. Se faltar página, questão ou alternativa, pare e avise. Não complete.

GABARITO (transcreva você mesmo da imagem da tabela e depois compare)
Primeiro leia a tabela "Demais áreas / AMARELA" sozinho. Só depois compare com a referência abaixo, que foi conferida visualmente por Nathan. Se alguma linha divergir, NÃO escolha uma: sinalize a divergência no relatório.

Referência (AMARELA, Demais áreas, final):
01 ANULADA · 02 A · 03 E · 04 ANULADA · 05 B · 06 ANULADA · 07 C · 08 ALTERADA PARA A · 09 B · 10 C
11 E · 12 E · 13 B · 14 D · 15 C · 16 A · 17 A · 18 ALTERADA PARA C · 19 A · 20 C
21 E · 22 B · 23 C · 24 C · 25 C · 26 D · 27 B · 28 D · 29 ANULADA · 30 ALTERADA PARA A
31 A · 32 D · 33 B · 34 E · 35 B · 36 B · 37 A · 38 B · 39 D · 40 D

Como registrar:
- Letra simples: GABARITO_DEFINITIVO = a letra. SITUACAO_QUESTAO = Válida. ANULADA = NÃO. RETIFICADA = NÃO.
- ANULADA: GABARITO_DEFINITIVO = Anulada. SITUACAO_QUESTAO = Anulada. ANULADA = SIM.
- ALTERADA PARA X: GABARITO_DEFINITIVO = X. SITUACAO_QUESTAO = Gabarito alterado. RETIFICADA = SIM. OBS_DIVERGENCIA_GABARITO = "Gabarito final alterado para X após recursos. A letra original não consta no arquivo recebido."
- GABARITO_PRELIMINAR: PENDENTE em todas (o gabarito preliminar não foi recebido).
- FONTE_GABARITO: o ID do documento do gabarito (veja abaixo) e a página.
Não apague nem pule questões anuladas: elas entram na planilha, marcadas.

PREENCHIMENTO
Preencha o arquivo BANCO_MESTRE anexo, mantendo todas as abas e a estrutura. Preencha QUESTOES e TEXTOS_BASE. Se houver problemas, preencha também PROBLEMAS.

Aba QUESTOES, uma linha por questão (40 linhas):
- ID_QUESTAO: Q-OF-2026-1DN-001 a Q-OF-2026-1DN-040 (número da questão no caderno AMARELA). ID_PROVA: PRV-OF-2026-1DN.
- ORIGEM: RM2 Oficial. MODALIDADE: RM2 Oficial. TIPO_CONCURSO: SMV Oficial RM2. ANO: 2026. DISTRITO_NAVAL: 1º DN. NUMERO_ORIGINAL: o número da questão.
- DISCIPLINA: Língua Portuguesa.
- ID_TEXTO_BASE: TXT-OF-2026-1DN-01, -02... conforme o texto de cada grupo de questões (a prova indica, por exemplo, "Texto 1 (questões de 1 a 15)"). Vazio se a questão não usa texto.
- ENUNCIADO_ORIGINAL e ALT_A_ORIGINAL a ALT_E_ORIGINAL: transcrição fiel, com as marcações <u> <b> <i>. Deixe as colunas *_TRATADA vazias.
- COD_TAXONOMIA, CONTEUDO_PRINCIPAL, SUBCONTEUDO, COMPETENCIA_AVALIADA: sugira conforme a TAXONOMIA e marque STATUS_CLASSIFICACAO = Sugerida (IA). TIPO_RACIOCINIO e DIFICULDADE_ESTIMADA: só valores dos vocabulários; se não tiver base para a dificuldade, deixe vazio.
- Colunas de gabarito: conforme a seção acima.
- EXPLICACAO_RESPOSTA e EXPLICACAO_DISTRATORES: DEIXE VAZIAS.
- NOME_ARQUIVO_ORIGINAL: o nome do arquivo da prova como recebido. ID_DOC: DOC-0003 (prova). PAGINA_PROVA: página do PDF em que a questão aparece (a numeração impressa "Página X/8" coincide com a do PDF). FONTE_DOCUMENTAL: "PS-SMV-OF/2026, Com1ºDN, caderno AMARELA; cópia em PDF impressa do navegador; URL de origem PENDENTE".
- STATUS_EXTRACAO: Extraída (nunca "Conferida": quem confere é uma pessoa). STATUS_VALIDACAO: Pendente.
- OBSERVACOES: "Caderno AMARELA" mais qualquer dúvida sua.

Aba TEXTOS_BASE: ID_TEXTO_BASE, ID_PROVA, TITULO_OU_INICIO, AUTOR_OBRA_FONTE (exatamente como a prova indica, ex.: autor, obra, editora e ano), TEXTO_ORIGINAL (com a marcação de parágrafos), QUESTOES_VINCULADAS, TEM_DIREITO_AUTORAL_DE_TERCEIRO = SIM sempre que a prova atribuir o texto a um autor ou obra identificada, ID_DOC = DOC-0003, PAGINAS, STATUS_EXTRACAO = Extraída.

Aba INVENTARIO_DOCUMENTAL (no arquivo de inventário anexo, sem alterar as linhas existentes), acrescente:
- DOC-0003: a prova. SHA-256 do arquivo recebido: e6645404f9c5a50f44fd8d849445631455bf165e46bf877b83701f7f54685992. 9 páginas. Observação: cópia gerada pelo Firefox em 08/09/2026; escaneada; URL de origem PENDENTE; direito de reprodução comercial PENDENTE.
- DOC-0004: o gabarito final. SHA-256: 7f487ed9b59d141a625e26f24eadb4e94bb81c83e95c3497ccfc62018743b13d. 2 páginas. Mesmas observações.
E, na MATRIZ_GERAL_PROVAS, uma linha para PRV-OF-2026-1DN, indicando caderno AMARELA e grupo "Demais áreas".

RELATÓRIO FINAL (no chat, curto)
1. Contagem: questões extraídas, anuladas, alteradas, com imagem.
2. Gabarito: se a sua leitura bateu com a referência; qualquer divergência, com a linha exata.
3. Lista de todos os trechos [ILEGÍVEL] e [DÚVIDA], com questão e alternativa.
4. Distribuição das 40 questões por assunto da taxonomia (códigos POR-cc) e o tipo de comando mais frequente ("Observe o trecho...", "Assinale a opção...", etc.). Isso serve para calibrar as questões inéditas.
5. Possíveis erros do original que você manteve.
6. O que você não conseguiu fazer ou ficou impreciso.

Não marque nada como "Conferida" nem como validada.
```

---

## Depois de rodar (conferência humana)

1. Uma pessoa compara a transcrição com a imagem da prova, **questão por questão**. Para texto que vai a produção, a regra é 100%, porque o texto original é imutável. Prever cerca de 1 hora para as 40 questões.
2. Atenção especial a: palavras sublinhadas, alternativas, trechos com `[DÚVIDA]` e questões alteradas ou anuladas.
3. Quem confere troca `STATUS_EXTRACAO` de "Extraída" para "Conferida" e registra a data e o nome em OBSERVACOES.
4. A procedência continua pendente até alguém registrar a URL oficial de onde os arquivos vieram, e baixar o original da fonte, se possível.

## Pendências que esse caso mostrou

- **Cadernos:** a prova tem 3 cadernos (AMARELA, VERDE, ROSA) com as mesmas questões em ordem e letras diferentes. Sem regra, o mesmo item entra três vezes no banco. Proposta: um caderno é o canônico (AMARELA) e os outros só servem de conferência. Decidir e registrar no `PROJETO.md`.
- **ID do inventário:** o prompt usa DOC-0003 e DOC-0004 por serem os próximos livres. Confirmar na planilha dela.
- **Gabarito preliminar:** falta para as 3 questões alteradas.
- **Bizu e explicações:** vêm no prompt 03.
