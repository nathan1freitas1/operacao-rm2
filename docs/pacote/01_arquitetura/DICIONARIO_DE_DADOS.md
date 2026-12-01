# Dicionário de dados — OPERAÇÃO RM2

Versão 0.1 · exportado em 30/11/2026. Reúne, num só lugar, (A) as colunas da planilha BANCO_MESTRE_QUESTOES, (B) os vocabulários controlados, (C) as entidades do banco relacional proposto na Arquitetura v0.1 e (D) as entidades que o esqueleto do app mostrou serem necessárias.

**Convenções:** campo sem informação = `PENDENTE`; não se aplica = `N/A`. IDs permanentes, nunca reutilizados: `DOC-nnnn` (arquivo), `PEN-nnn` (pendência), `PRV-<OF|PR|MB>-<ano>-<DN>DN` (prova), `Q-<prova>-<nnn>` (questão histórica), `Q-IA-<nnnnnn>` (inédita), `TXT-<prova>-<nn>` (texto-base). Texto original é imutável; texto tratado é versionado.

Versões em CSV/JSON nesta pasta: `DICIONARIO_DE_DADOS_BANCO_MESTRE.csv` e `VOCABULARIOS_CONTROLADOS.json`.

## A. Planilha BANCO_MESTRE_QUESTOES — aba QUESTOES

| COLUNA | GRUPO | TIPO | OBRIGATORIA | REGRA | EXEMPLO_FORMATO |
| --- | --- | --- | --- | --- | --- |
| ID_QUESTAO | Identificação | Texto | SIM | ID permanente. Histórica: Q-<ID_PROVA sem 'PRV-'>-<nº 3 dígitos>. Inédita IA: Q-IA-<6 dígitos>. Nunca reutilizar. | Q-OF-2025-1DN-017 |
| ID_PROVA | Identificação | Texto | SIM (exceto IA) | ID da prova na MATRIZ_GERAL_PROVAS. Vazio só para ORIGEM = Inédita IA. | PRV-OF-2025-1DN |
| ORIGEM | Identificação | Lista | SIM | RM2 Oficial \| RM2 Praça \| Outro concurso MB \| Inédita IA. Nunca misturar. | RM2 Oficial |
| ANO | Identificação | Número | SIM (exceto IA) | Ano de aplicação da prova. | 2025 |
| MODALIDADE | Identificação | Lista | SIM | Modalidade a que a questão se destina no app. | RM2 Oficial |
| TIPO_CONCURSO | Identificação | Texto | SIM | Nome do processo seletivo (ex.: SMV Oficial RM2; para outros concursos, o nome do concurso). | SMV Oficial RM2 |
| DISTRITO_NAVAL | Identificação | Lista | SIM (exceto IA) | DN que aplicou a prova. | 1º DN |
| NUMERO_ORIGINAL | Identificação | Número | SIM (exceto IA) | Número da questão no caderno original. | 17 |
| DISCIPLINA | Conteúdo (classificação da plataforma) | Texto | SIM | Língua Portuguesa (outras disciplinas, se surgirem, são registradas mas não entram no app do MVP). | Língua Portuguesa |
| COD_TAXONOMIA | Conteúdo (classificação da plataforma) | Lista (aba TAXONOMIA) | SIM ao classificar | Código do nível mais específico conhecido (habilidade, se possível). | POR-07.03.03 |
| CONTEUDO_PRINCIPAL | Conteúdo (classificação da plataforma) | Texto | SIM ao classificar | Categoria da TAXONOMIA correspondente ao código. | Sintaxe |
| SUBCONTEUDO | Conteúdo (classificação da plataforma) | Texto | SIM ao classificar | Subcategoria da TAXONOMIA. | Período composto por subordinação |
| COMPETENCIA_AVALIADA | Conteúdo (classificação da plataforma) | Texto | SIM ao classificar | Habilidade específica da TAXONOMIA. | Identificar oração subordinada adverbial |
| TIPO_RACIOCINIO | Conteúdo (classificação da plataforma) | Lista | Não | Tipo de operação mental exigida. | Aplicação de regra |
| DIFICULDADE_ESTIMADA | Conteúdo (classificação da plataforma) | Lista | Não | Estimativa da equipe; recalibrar com dados de acerto dos usuários. | Média |
| ID_TEXTO_BASE | Questão (texto) | Texto | Se houver | ID na aba TEXTOS_BASE. Um texto pode servir a várias questões. | TXT-OF-2025-1DN-01 |
| ENUNCIADO_ORIGINAL | Questão (texto) | Texto longo | SIM | Texto exatamente como no documento, sem correções. | PENDENTE |
| ENUNCIADO_TRATADO | Questão (texto) | Texto longo | Não | Texto para o app: só ajustes de formatação. Ajuste de conteúdo exige nota em OBSERVACOES. |  |
| ALT_A_ORIGINAL | Questão (texto) | Texto | SIM | Alternativa A exatamente como no documento. | PENDENTE |
| ALT_B_ORIGINAL | Questão (texto) | Texto | SIM | Alternativa B exatamente como no documento. | PENDENTE |
| ALT_C_ORIGINAL | Questão (texto) | Texto | SIM | Alternativa C exatamente como no documento. | PENDENTE |
| ALT_D_ORIGINAL | Questão (texto) | Texto | SIM | Alternativa D exatamente como no documento. | PENDENTE |
| ALT_E_ORIGINAL | Questão (texto) | Texto | SIM | Alternativa E exatamente como no documento. | PENDENTE |
| ALT_A_TRATADA | Questão (texto) | Texto | Não | Alternativa A tratada para o app (só formatação). |  |
| ALT_B_TRATADA | Questão (texto) | Texto | Não | Alternativa B tratada para o app (só formatação). |  |
| ALT_C_TRATADA | Questão (texto) | Texto | Não | Alternativa C tratada para o app (só formatação). |  |
| ALT_D_TRATADA | Questão (texto) | Texto | Não | Alternativa D tratada para o app (só formatação). |  |
| ALT_E_TRATADA | Questão (texto) | Texto | Não | Alternativa E tratada para o app (só formatação). |  |
| TEM_IMAGEM_GRAFICO | Questão (texto) | Lista | SIM | SIM se a questão depende de imagem, gráfico, tabela ou elemento visual. | NÃO |
| RECURSO_VISUAL_NECESSARIO | Questão (texto) | Texto | Se SIM | Descrição do recurso e nome do recorte de imagem. | Charge na p. 3 (recorte Q-...-017.png) |
| GABARITO_PRELIMINAR | Gabarito | Lista | Se houver | Letra do gabarito preliminar. | C |
| GABARITO_DEFINITIVO | Gabarito | Lista | SIM para publicar | Letra do gabarito definitivo (ou retificado). | C |
| SITUACAO_QUESTAO | Gabarito | Lista | SIM | Válida \| Anulada \| Gabarito alterado \| PENDENTE. | Válida |
| ANULADA | Gabarito | Lista | SIM | SIM \| NÃO \| PENDENTE. | NÃO |
| RETIFICADA | Gabarito | Lista | SIM | SIM se houve retificação do gabarito. | NÃO |
| FONTE_GABARITO | Gabarito | Texto | SIM | ID_DOC do gabarito e página. | DOC-0012, p. 1 |
| OBS_DIVERGENCIA_GABARITO | Gabarito | Texto | Se houver | Diferença entre preliminar e definitivo, motivo informado. |  |
| EXPLICACAO_RESPOSTA | Conteúdo didático da plataforma (não oficial) | Texto longo | Não (MVP: SIM para publicar) | Explicação didática escrita pela plataforma. Não é texto oficial. |  |
| EXPLICACAO_DISTRATORES | Conteúdo didático da plataforma (não oficial) | Texto longo | Não | Por que cada alternativa incorreta está errada. Não é texto oficial. |  |
| NOME_ARQUIVO_ORIGINAL | Rastreabilidade | Texto | SIM | Nome do arquivo de onde a questão foi extraída, sem alteração. |  |
| ID_DOC | Rastreabilidade | Texto | SIM | ID do arquivo no INVENTARIO_DOCUMENTAL. | DOC-0010 |
| PAGINA_PROVA | Rastreabilidade | Número | SIM | Página do PDF onde a questão está. | 4 |
| FONTE_DOCUMENTAL | Rastreabilidade | Texto | SIM | Origem do arquivo (site oficial, data de obtenção). |  |
| STATUS_EXTRACAO | Rastreabilidade | Lista | SIM | Pendente \| Extraída \| Extraída com problemas \| Conferida. | Conferida |
| STATUS_CLASSIFICACAO | Rastreabilidade | Lista | SIM | Pendente \| Sugerida (IA) \| Classificada \| Revisão necessária. | Classificada |
| STATUS_VALIDACAO | Rastreabilidade | Lista | SIM | Pendente \| Validada \| Rejeitada \| Revisão necessária. | Validada |
| DUPLICATA_DE | Rastreabilidade | Texto | Se houver | ID de questão igual ou muito semelhante. Não excluir: registrar também na aba PROBLEMAS. |  |
| OBSERVACOES | Rastreabilidade | Texto | Não | Qualquer decisão ou dúvida. |  |

Abas TEXTOS_BASE e PROBLEMAS (colunas):

- **TEXTOS_BASE:** `ID_TEXTO_BASE`, `ID_PROVA`, `TITULO_OU_INICIO`, `AUTOR_OBRA_FONTE`, `TEXTO_ORIGINAL`, `TEXTO_TRATADO`, `QUESTOES_VINCULADAS`, `TEM_DIREITO_AUTORAL_DE_TERCEIRO`, `ID_DOC`, `PAGINAS`, `STATUS_EXTRACAO`, `OBSERVACOES`
- **PROBLEMAS:** `ID_PROBLEMA`, `ID_QUESTAO`, `ID_PROVA`, `TIPO_PROBLEMA`, `DESCRICAO`, `QUESTOES_RELACIONADAS`, `FONTE_EVIDENCIA`, `DATA_REGISTRO`, `STATUS_PROBLEMA`, `DECISAO`, `OBSERVACOES`

## B. Vocabulários controlados

- **ORIGEM:** RM2 Oficial · RM2 Praça · Outro concurso MB · Inédita IA
- **MODALIDADE:** RM2 Oficial · RM2 Praça · Ambas
- **DISTRITO_NAVAL:** 1º DN · 2º DN · 3º DN · 4º DN · 5º DN · 6º DN · 7º DN · 8º DN · 9º DN · N/A · PENDENTE
- **LETRA:** A · B · C · D · E · Anulada · PENDENTE
- **SIM_NAO:** SIM · NÃO · PENDENTE
- **SITUACAO_QUESTAO:** Válida · Anulada · Gabarito alterado · PENDENTE
- **TIPO_RACIOCINIO:** Reconhecimento de regra · Aplicação de regra · Análise de contexto · Inferência · Reescrita/transformação · Comparação de alternativas
- **DIFICULDADE_ESTIMADA:** Fácil · Média · Difícil
- **STATUS_EXTRACAO:** Pendente · Extraída · Extraída com problemas · Conferida
- **STATUS_CLASSIFICACAO:** Pendente · Sugerida (IA) · Classificada · Revisão necessária
- **STATUS_VALIDACAO:** Pendente · Validada · Rejeitada · Revisão necessária
- **TIPO_PROBLEMA:** Questão anulada · Gabarito retificado · Divergência preliminar x definitivo · Repetida na mesma prova · Repetida entre anos · Repetida entre modalidades · Semelhante em outro concurso MB · Fora do programa vigente · Depende de imagem/gráfico/tabela · Problema de digitalização/leitura · Possível erro no documento original · Outro
- **STATUS_PROBLEMA:** Aberto · Em análise · Decidido

## C. Banco relacional proposto (Arquitetura v0.1, seção 6)

PostgreSQL. Acervo (o que a Marinha publicou) separado de classificação (o que nós decidimos). Retificação de gabarito é registro novo, nunca edição. Modelagem **não definitiva**: será fechada depois da validação do esqueleto.

### C.1 Entidades e relacionamentos

| Entidade | Chave e campos-chave | Relaciona com |
| --- | --- | --- |
| `contest` | id, nome, tipo (RM2\_OFICIAL, RM2\_PRACA, OUTRO\_MB) | 1:N `notice`, `exam` |
| `naval_district` | id (1–9), sigla (Com1ºDN…), UFs | 1:N `notice`, `exam` |
| `notice` | id, contest\_id, district\_id, número (ex.: 05/2026), ano, vigente | 1:N `notice_version` |
| `notice_version` | id, notice\_id, tipo (aviso, anexo, retificação, comunicado), data, source\_file\_id, substitui\_version\_id | 1:N `doc_chunk`, `guide_article` |
| `source_file` | id, nome original, sha256, tamanho, páginas, URL de origem, data de obtenção, condições de uso | referenciado por versões, provas, gabaritos |
| `exam` | id (PRV-…), contest\_id, district\_id, notice\_id, ano, data, total de questões, source\_file\_id | 1:N `question`, `answer_key` |
| `answer_key` | id, exam\_id, tipo (preliminar, definitivo, retificado), data, source\_file\_id | 1:N `answer_key_item` |
| `answer_key_item` | answer\_key\_id, número da questão, letra, anulada | — |
| `passage` | id, texto original, texto tratado, fonte, autor/obra | 1:N `question` |
| `question` | id (Q-…), origem, exam\_id (nulo se inédita), número original, passage\_id, enunciado original, enunciado tratado, status, dificuldade, tem recurso visual | 1:N `question_option`, N:M `taxonomy_node` |
| `question_option` | question\_id, letra (A–E), texto original, texto tratado, explicação do distrator | — |
| `taxonomy_node` | id, parent\_id, nível (categoria, subcategoria, habilidade), código, nome | árvore auto-referenciada |
| `question_taxonomy` | question\_id, taxonomy\_node\_id, principal (bool), status da classificação | — |
| `question_revision` | id, question\_id, autor, diff, motivo, data | auditoria fina |
| `session` / `session_item` | sessão de treino ou simulado; itens com ordem, resposta, tempo, marcada | `user`, `question` |
| `attempt` | user\_id, question\_id, session\_id, letra, correta, tempo\_ms, data | base de desempenho |
| `subscription` / `payment_event` / `entitlement` | assinatura no gateway, eventos brutos do webhook, direito de acesso com início e fim | `user` |
| `audit_log` | ator, ação, entidade, id, antes, depois, data | todas |


### C.2 DDL inicial (núcleo do banco de questões)

```sql
create type question_origin as enum ('RM2_OFICIAL','RM2_PRACA','OUTRO_MB','IA_INEDITA');
create type question_status as enum ('extraida','classificada','em_revisao','validada','publicada','anulada','descartada');
create type key_type as enum ('preliminar','definitivo','retificado');

create table naval_district (
  id smallint primary key check (id between 1 and 9),
  sigla text not null unique,          -- 'Com1ºDN'
  ufs text[] not null
);

create table source_file (
  id uuid primary key default gen_random_uuid(),
  original_name text not null,
  sha256 char(64) not null unique,     -- detecta duplicata de arquivo
  pages int,
  origin_url text,
  obtained_at date,
  usage_terms text                     -- condições de uso/reprodução
);

create table exam (
  id text primary key,                 -- 'PRV-OF-2025-1DN'
  contest_type text not null,          -- RM2_OFICIAL | RM2_PRACA | OUTRO_MB
  district_id smallint references naval_district,
  notice_id uuid,
  year smallint not null,
  applied_on date,
  total_questions smallint,
  source_file_id uuid references source_file
);

create table question (
  id text primary key,                 -- 'Q-OF-2025-1DN-017' ou 'Q-IA-000123'
  origin question_origin not null,
  exam_id text references exam,
  original_number smallint,
  passage_id uuid,
  stem_original text not null,
  stem_clean text,
  status question_status not null default 'extraida',
  difficulty smallint check (difficulty between 1 and 5),
  needs_visual boolean not null default false,
  created_at timestamptz not null default now(),
  constraint origem_consistente check (
    (origin = 'IA_INEDITA' and exam_id is null) or
    (origin <> 'IA_INEDITA' and exam_id is not null))
);

create table question_option (
  question_id text references question on delete cascade,
  letter char(1) check (letter in ('A','B','C','D','E')),
  text_original text not null,
  text_clean text,
  rationale text,
  primary key (question_id, letter)
);

create table answer_key_item (
  answer_key_id uuid not null,
  question_number smallint not null,
  letter char(1),
  annulled boolean not null default false,
  primary key (answer_key_id, question_number)
);

create table attempt (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  question_id text not null references question,
  session_id uuid,
  chosen char(1) not null,
  is_correct boolean not null,
  time_ms int,
  answered_at timestamptz not null default now()
);
create index on attempt (user_id, answered_at desc);
```

**Gabarito vigente:** fica numa *view* `question_current_key`. Ela pega o `answer_key_item` do gabarito mais recente da prova (retificado > definitivo > preliminar). Assim, uma retificação é um novo registro, nunca uma edição.

**Desempenho:** tabelas de agregados (`user_topic_stats`, `daily_activity`) são atualizadas por gatilho a cada `attempt`. O painel lê agregados, não varre o histórico.

**Segurança:** RLS (Row Level Security) em todas as tabelas do candidato, com a regra `user_id = auth.uid()`. As tabelas do acervo são somente leitura para candidatos e filtradas por `status = 'publicada'` e por `entitlement` ativo.


## D. Entidades acrescentadas pelo esqueleto v0.2

| Entidade | Para quê |
| --- | --- |
| `challenge_claim` | Resgate de recompensa de desafio, uma vez por período (dia ou semana ISO) |
| `achievement_unlock` | Conquista desbloqueada por usuário, com data |
| `review_item` | Questão na revisão inteligente: usuário, questão, caixa (1–5), próxima data, último resultado |
| `simulado` / `simulado_answer` / `simulado_result` | Simulado em andamento, respostas parciais e marcações, resultado por assunto |
| `favorite` / `question_report` | Questões favoritas e reportes de problema |
| `import_job` / `import_error` | Importação de planilha de prova com erros por linha |
| `ai_job` / `ai_question` / `ai_review` | Lote de geração por IA, questão gerada, decisão de revisão (rubrica, resolução cega, similaridade) |
| `plan` | Catálogo de acesso: tipo (recorrente ou pacote), duração em dias, preço |
| `radar_post` | Aviso do Radar com fonte, data e processo obrigatórios |
| `daily_activity`, `user_topic_stats` | Agregados de desempenho atualizados a cada `attempt` |

Proposta da Fase 2 (portfólio de gamificação): em `attempt`, acrescentar `error_reason` (motivo do erro) e `confidence` (nível de certeza).
