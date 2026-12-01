# OPERAÇÃO RM2 — Arquitetura e Plano do Produto (v0.1)

> **Nota de exportação (30/11/2026):** cópia fiel do documento v0.1. Os preços citados aqui (R$ 19,90 e teste a R$ 24,90) foram **substituídos** pela Bíblia do Projeto: teste grátis de 48 h; mensal R$ 29,99 (recorrente); 2 meses R$ 54,99 e 3 meses R$ 74,99 (pagamento único). Os três diagramas interativos aparecem como "embedded content" neste .md; a versão em PDF ao lado mostra-os renderizados.


Nov 30, 2026 · @Nathália Penaforte

## 1. Diagnóstico da proposta

A proposta é viável e tem um núcleo comercial claro: as provas de Oficial e Praça são idênticas no formato (40 questões de Língua Portuguesa, 5 alternativas, 3 h). Por isso **um único motor de treino serve às duas modalidades**. O risco principal não é técnico. Está na base documental e no direito de uso das provas.

**Decisão do responsável (30/11/2026):** o alvo de lançamento é **nacional, todos os Distritos Navais**. Não é só o 1º DN.

### O que os dois documentos recebidos mostram

| Item | AC nº 05/2026 — Oficiais RM2 (Com1ºDN) | AC nº 8/2025 — Praças RM2 (Com1ºDN) |
| --- | --- | --- |
| Data do aviso | 16/10/2026 | 08/12/2025 |
| Inscrições | 18/09 a 11/11/2026 (**encerradas**) | 09/12/2025 a 27/01/2026 (**ciclo anterior**) |
| Incorporação | 16/08/2027 | 23/11/2026 |
| Idade | mais de 18 e menos de 41 anos na incorporação | mais de 18 e menos de 41 anos na incorporação |
| Prova objetiva | 40 questões, 5 opções, 2,5 pts cada, 3 h, início às 10h30 | 40 questões, 5 opções, 2,5 pts cada, 3 h, início às 10h |
| Eliminação | nota abaixo de 40/100 ou fora de 3× o nº de vagas | nota abaixo de 40/100 ou fora de 3× o nº de vagas |
| Etapas | PO → PT → VDB+VD → IS → TAF-i → Designação | PO → PT → VDB+VD → IS → TAF-i → Designação |
| Programa de Português | Anexo IV (**não recebido**) | Apêndice V (**não recebido**) |
| Calendário | Anexo I (**não recebido**) | Apêndice I (**não recebido**) |

### Implicações para o produto

- **Cada DN publica o próprio aviso, com calendário, vagas e prova próprios.** O Distrito Naval tem de ser entidade de primeira classe no banco: em provas, editais, Guia e Radar. Não pode ser só um texto livre.
- **A janela de inscrição do Oficial (1º DN) fechou em 11/11/2026.** A data da prova está no Anexo I, que não recebemos. Com o alvo nacional, o calendário comercial passa a seguir os próximos avisos dos outros DNs. Vale mapear esses avisos antes de fixar a data de lançamento.
- **O documento de Praça não é vigente.** Pode ser usado como referência de estrutura e de programa, nunca como regra atual no Guia ou no Assistente.
- **Oficial e Praça diferem no conteúdo, não no formato.** Os requisitos, a escolaridade, os estágios (EAS/EST × EAT/ETP) e possivelmente o programa de Português são diferentes. A taxonomia só pode ser fechada com o Anexo IV e o Apêndice V.
- **O AC 05/2026 tem subitens duplicados com textos diferentes (1.2, 7.3 e 17.6).** Também chama o Anexo I ora de "Calendário", ora de "Cronograma". O versionamento de editais precisa registrar a versão exata (data, hash do arquivo) e permitir notas de inconsistência.

### Lacunas que bloqueiam etapas

- Provas anteriores e gabaritos (nenhum recebido): bloqueiam o banco histórico, a matriz de provas e a definição real da taxonomia.
- Anexos dos avisos (programa e calendário): bloqueiam a matriz de compatibilidade e o Guia.
- Material do Operação Cognitiva (nada recebido): bloqueia a análise de reaproveitamento (seção 14).
- Avisos dos outros DNs: bloqueiam o escopo nacional do Guia e do Radar.

## 2. O que entra no MVP e o que fica para depois

O MVP vende uma coisa: **treino de Português com questões rastreáveis e feedback, por assinatura**. Fica de fora tudo o que depende de documentos que ainda não temos (assistente do edital, radar) ou de volume de uso (revisão espaçada, conquistas).

| Módulo | MVP (Fase 1) | Fase 2 | Por quê |
| --- | --- | --- | --- |
| Cadastro, login, onboarding | Completo: modalidade, DN de interesse, diagnóstico curto | Login social extra | Porta de entrada do teste de 48 h |
| Painel de Bordo | Meta diária, respondidas hoje, % de acerto, sequência, revisões pendentes, botão INICIAR TREINAMENTO | Avisos do Radar | Os indicadores saem das mesmas tabelas do desempenho |
| Banco de questões e filtros | Modalidade, origem, DN, ano, assunto, subassunto, dificuldade | Busca textual | Principal módulo comercial |
| Modos de treino | Por assunto, Oficial, Praça, misto, inéditas, só erradas, favoritas, desafio 5/10/15, personalizado | Revisão inteligente (repetição espaçada) | Todos os modos do MVP são o mesmo seletor com filtros diferentes |
| Questões inéditas (IA) | Banco pré-gerado e validado offline | Geração sob demanda pelo admin | Evita custo e risco de geração em tempo real |
| Resolução | Completa, com reportar problema e favoritar | — |  |
| Simulados | Cronometrado, configurável, navegação, marcar para revisão, resultado por assunto, histórico | Comparativo avançado |  |
| Meu desempenho | Totais, % por assunto, evolução semanal e mensal, por origem, tempo médio, mapa por assunto | Recomendação refinada | Recomendação do MVP: regra simples (assuntos com menor acerto e amostra mínima) |
| Aprender | Microaulas dos assuntos mais cobrados | Cobertura total do programa | Conteúdo custa tempo de autoria |
| Guia do candidato | Conteúdo essencial, com fonte, edital e versão | FAQ por DN |  |
| Assistente do edital | — | Sim | Exige editais vigentes de todos os DNs carregados e versionados |
| Radar Naval | — | Publicação manual pelo admin | Sem monitoramento automático até existir |
| Gamificação | Meta diária e sequência | Conquistas, desafios, marcos |  |
| Notificações | E-mail transacional (fim do teste, pagamento) | Push e lembretes |  |
| Acesso e assinatura | Teste de 48 h, plano mensal, webhooks, bloqueio e reativação | Cupons e preço variável (teste de R$ 24,90) |  |
| Painel administrativo | Questões, importação em lote, fila de validação IA, reportes, microaulas, Guia, usuários, assinaturas, métricas básicas, **log de auditoria** | Papéis finos, relatórios de conversão | Auditoria desde o dia 1, porque os gabaritos precisam ser auditáveis |

**Fase 3:** outros concursos da Marinha. O modelo de dados já nasce com "concurso" genérico, então não exige reconstrução.

**Duas sugestões fora do briefing, com justificativa:**

- **PWA instalável no MVP, apps de loja só depois.** Entrega a experiência mobile-first sem taxa de loja nem revisão da Apple ou do Google. Assinatura vendida dentro de app iOS/Android pode exigir o pagamento da própria loja, com comissão.
- **Critério de prontidão de conteúdo para lançar.** Proposta: todos os assuntos do programa com pelo menos 15 questões validadas, além das provas históricas disponíveis. O número é uma sugestão a calibrar quando as provas chegarem.

## 3. Arquitetura funcional

Os 12 módulos do briefing se organizam em **8 domínios**. Cada um é dono das próprias tabelas e expõe serviços aos demais. As telas consomem domínios, não tabelas. É isso que permite crescer sem reconstruir.

| Domínio | Responsabilidade | Módulos do briefing atendidos | Entidades principais |
| --- | --- | --- | --- |
| Identidade e perfil | Conta, autenticação, perfil, modalidade e DN de interesse, consentimentos LGPD | Painel (perfil), onboarding | user, profile, consent |
| Acesso e cobrança | Teste de 48 h, assinatura, eventos de pagamento, direito de acesso (*entitlement*) | Monetização | trial, subscription, payment\_event, entitlement |
| Acervo documental | Concursos, editais e versões, provas, arquivos-fonte, gabaritos (preliminar, definitivo, retificado) | Base do Banco, Guia, Assistente | contest, notice, notice\_version, exam, answer\_key, source\_file |
| Banco de questões | Questões, textos-base, alternativas, taxonomia, origem, status de validação, revisões | Módulos 2 e 4 | question, passage, option, taxonomy\_node, question\_revision |
| Treino e avaliação | Sessões de treino, simulados, respostas, cronômetro, caderno de erros, favoritos | Módulos 3, 5 e 6 | session, session\_item, attempt, favorite |
| Desempenho e recomendação | Agregados por assunto, origem e período; meta, sequência, recomendação | Módulos 1, 7 e 12 | user\_topic\_stats, daily\_activity, recommendation |
| Conteúdo e orientação | Microaulas, Guia, FAQ, Radar, Assistente (RAG) | Módulos 8, 9, 10 e 11 | lesson, guide\_article, faq\_item, radar\_post, doc\_chunk |
| Operação | Admin, papéis, auditoria, reportes, métricas, pipeline de IA | Perfil administrativo, módulo 4 | admin\_role, audit\_log, question\_report, ai\_job |

**Regras de negócio que atravessam domínios:**

1. **Origem é imutável e sempre visível.** Toda questão pertence a uma de quatro origens: RM2 Oficial, RM2 Praça, outro concurso da Marinha ou inédita por IA. A interface exibe um selo de origem em toda tela que mostra a questão.
2. **Só questões com status `publicada` chegam ao candidato.** Questões anuladas continuam no banco e podem ser exibidas para estudo, com aviso explícito, mas ficam fora do cálculo de desempenho.
3. **O gabarito exibido é sempre o definitivo vigente.** Se houver divergência com o preliminar, ela aparece no comentário da questão.
4. **Todo conteúdo de orientação aponta para uma versão de edital.** Um edital marcado como não vigente nunca alimenta respostas como regra atual.
5. **O acesso é decidido no backend por `entitlement`.** O frontend só lê o estado; nunca o concede.

## 4. Mapa de navegação

No celular, os 7 itens do menu proposto viram **5 abas na barra inferior**. Aprender, Guia e Radar vão para "Mais", porque mais de 5 abas fica ilegível em telas pequenas.

&#91;embedded content: mapa de navegação · 5 abas\]

A tela da questão é a mesma em todos os modos de treino. Só o simulado usa uma variante sem gabarito até o encerramento.

## 5. Fluxo do candidato e fluxo de assinatura

O candidato chega ao primeiro treino em menos de 5 minutos, sem cartão. O acesso pago só é liberado quando o **webhook do gateway** confirma o pagamento no backend.

### Fluxo do candidato

1. **Cadastro** com e-mail (link mágico ou senha), aceite dos termos e da política de privacidade. Sem cartão.
2. **Escolha de modalidade** (Oficial ou Praça) e do **DN de interesse**. A modalidade pode ser trocada depois.
3. **Diagnóstico de Português** de 10 questões, cobrindo os assuntos mais frequentes. Resultado: mapa inicial por assunto.
4. **Primeira missão:** treino recomendado de 10 questões nos 3 assuntos mais fracos do diagnóstico.
5. **Uso livre por 48 h**, com todas as funções premium e um contador visível no Painel.
6. **Avisos de fim do teste** às 24 h e às 2 h restantes (na interface e por e-mail).
7. **Oferta de assinatura** ao expirar. O histórico fica preservado e visível; o treino fica bloqueado.
8. **Liberação** assim que o pagamento é confirmado. O candidato volta para onde parou.

### Estados de acesso

&#91;embedded content: estados de acesso e assinatura · 9 estados\]

O candidato também pode assinar durante o teste. Nesse caso, vai direto de Teste 48 h para Pagamento pendente.

**Regras de implementação:**

- **Teste.** O teste é um `entitlement` criado pelo nosso backend (`fim = cadastro + 48 h`). Não é um *trial* do gateway, por isso não exige cartão. Limite de 1 teste por e-mail verificado.
- **Checkout.** O checkout é criado no servidor. O retorno visual do gateway ("pagamento aprovado") apenas mostra uma tela de "confirmando". Nunca concede acesso.
- **Webhook.** O endpoint valida a assinatura ou o token do gateway e grava o evento bruto em `payment_event`, com o ID do evento como chave única (idempotência). Depois aplica a transição e atualiza o `entitlement`.
- **Reconciliação.** Um job diário consulta o gateway e corrige estados divergentes. Isso cobre webhooks perdidos.
- **Inadimplente.** O estado dá uma carência curta (proposta: 3 dias) com acesso mantido. Ao vencer, a assinatura vai para Suspensa.
- **Cancelamento.** O cancelamento pelo próprio app mantém o acesso até o fim do período pago.
- **Histórico.** O histórico de pagamentos é lido de `payment_event` e mostrado em Perfil > Assinatura.

## 6. Modelagem do banco de dados

O banco é PostgreSQL relacional, com três princípios. **Acervo** (o que a Marinha publicou) e **classificação** (o que nós decidimos) ficam em tabelas separadas. O texto original é imutável e o texto tratado é versionado. Toda alteração em gabarito ou questão gera linha de auditoria. As colunas espelham a planilha BANCO\_MESTRE\_QUESTOES, para a importação ser direta.

### Entidades e relacionamentos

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

### DDL inicial (núcleo do banco de questões)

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

## 7. Arquitetura frontend e backend e tecnologias

Recomendação: **monorepo TypeScript com Next.js (app do candidato + app admin separado) sobre Supabase (Postgres, Auth, Storage, pgvector)**. Pagamento por gateway brasileiro com webhooks, e IA chamada só pelo servidor. É a opção com menor prazo e menor custo fixo que ainda cumpre separação, permissões, logs e backup. A referência (FocoPro) roda na Vercel, e sua conta já tem conectores Vercel e Supabase. Isso sugere familiaridade, mas a escolha final depende da análise do Operação Cognitiva.

### Três caminhos avaliados

| Caminho | Como fica | Ganha | Perde | Quando escolher |
| --- | --- | --- | --- | --- |
| **A. Next.js + Supabase (recomendado)** | `apps/web` (candidato, PWA), `apps/admin`, `packages/core` (regras de domínio), `packages/db` (tipos e migrações). Rotas de servidor para webhooks e IA. | Prazo, auth e RLS prontos, backups diários, pgvector para o assistente | Acoplamento ao Supabase (mitigado: é Postgres padrão) | Equipe pequena, MVP em semanas |
| B. Frontend Next.js + API dedicada (NestJS ou Fastify) + Postgres gerenciado | Duas aplicações e um contrato OpenAPI | Separação rígida, troca de frontend fácil (app nativo) | Mais código de infraestrutura (auth, filas, deploy) | Se o app nativo for prioridade ou se houver equipe de backend |
| C. Reaproveitar a stack do Operação Cognitiva | Depende do código | Reuso real de componentes | Desconhecido até recebermos o código | Se a análise mostrar base sólida e compatível |

### Componentes do caminho A

| Camada | Tecnologia | Justificativa |
| --- | --- | --- |
| Interface | Next.js (App Router), React, TypeScript, Tailwind, biblioteca de componentes acessível | Mobile-first, SSR para páginas públicas (SEO do Guia), PWA instalável |
| Estado no cliente | Cache de consultas e salvamento local de respostas do simulado | Simulado não perde respostas se a rede cair |
| Regras de negócio | `packages/core`, rodando em rotas e ações de servidor | Uma única implementação para candidato e admin |
| Dados | Supabase Postgres com RLS; migrações versionadas no repositório | Relacional, auditável, importável a partir das planilhas |
| Autenticação | Supabase Auth (e-mail com link mágico ou senha; Google opcional) | Sem cartão no cadastro |
| Arquivos | Supabase Storage, com buckets privados para PDFs e imagens de questões | Imagens servidas por URL assinada |
| Jobs e filas | Fila no Postgres (pgmq) + agendamento (pg\_cron) + worker de servidor | Pipeline de IA e reprocessamento de agregados fora da requisição |
| IA | API da Anthropic chamada só pelo servidor; chave em variável de ambiente | Atende à exigência de não expor chaves |
| Busca semântica | pgvector, no mesmo banco | Assistente do edital e detecção de questões duplicadas |
| Pagamento | Gateway brasileiro com assinatura, Pix e cartão (ver seção 5) | Webhook assinado → `payment_event` → `entitlement` |
| E-mail transacional | Provedor de e-mail com API | Aviso de fim do teste, recibos |
| Observabilidade | Rastreamento de erros + logs estruturados + painel de métricas de produto | Exigências de logs e tratamento de erros |
| Hospedagem | Vercel (plano pago, exigido para uso comercial) + Supabase Pro | Deploy por PR, ambientes de preview e produção |

**Fronteiras de segurança:**

- O navegador só tem a chave pública do Supabase. Todas as leituras passam por RLS.
- A chave de serviço do Supabase, a chave da IA e o segredo do webhook ficam só no servidor.
- O app admin exige papel `admin` ou `editor` verificado no servidor e roda em domínio separado.

## 8. Estratégia de integração com IA

A IA entra em três pontos, todos no servidor e todos com revisão humana antes de chegar ao candidato:

- **Gerar questões inéditas.** Em lote, offline.
- **Sugerir a classificação das questões históricas.** A IA sugere e o humano confirma.
- **Responder dúvidas sobre o edital** (Fase 2). Sempre com citação da fonte.

Nada é gerado em tempo real para o candidato no MVP.

### Pipeline de questões inéditas

1. **Especificação.** O admin escolhe modalidade, nó da taxonomia (até o nível de habilidade), dificuldade, tipo, quantidade e perfil de cobrança. O sistema anexa ao prompt o trecho do programa do edital e de 3 a 5 questões históricas do mesmo nó, como referência de estilo (nunca para cópia).
2. **Geração em lote.** A geração usa a Batch API (50% mais barata) e saída em JSON validado por esquema: enunciado, texto-base, A–E, gabarito, justificativa e explicação de cada distrator.
3. **Checagens determinísticas.** O código verifica, sem IA:
   - exatamente 5 alternativas, todas distintas;
   - gabarito entre A e E;
   - justificativa que cita a alternativa correta;
   - tamanho dentro dos limites.
4. **Resolução cega.** Um segundo modelo responde à questão 3 vezes, sem ver o gabarito. Se alguma resposta divergir do gabarito, a questão vai para revisão. Esse é o teste de "existe uma única resposta correta".
5. **Crítica por rubrica.** Um modelo avaliador dá nota de 1 a 5 em seis critérios:
   - ambiguidade;
   - correção gramatical;
   - coerência entre gabarito e justificativa;
   - adequação ao programa do edital;
   - plausibilidade dos distratores;
   - adequação da dificuldade.

   Qualquer nota abaixo de 4 manda a questão para revisão.
6. **Similaridade.** Os embeddings são comparados com todo o banco (históricas e inéditas). Acima do limiar, a questão é marcada como possível duplicata. Um teste de sobreposição textual com questões originais barra cópia disfarçada.
7. **Revisão humana.** No MVP, 100% das questões inéditas passam por um revisor de Português antes de `publicada`. O revisor aprova, edita (gera `question_revision`) ou descarta com motivo.

Cada questão guarda sua procedência: modelo, versão do prompt, parâmetros, notas da rubrica, resultado da resolução cega e revisor. IDs com prefixo `Q-IA-` e origem `IA_INEDITA` garantem que nunca se confundam com o banco histórico. A interface mostra o selo **"Questão inédita — elaborada com apoio de IA e revisada pela equipe"**.

### Classificação assistida das provas históricas

Para cada questão extraída, a IA sugere categoria, subcategoria, habilidade e dificuldade, com uma confiança de 0 a 1. A sugestão entra como `classificada` somente após confirmação humana. Com dúvida, o status vira **Revisão necessária**, como pede o briefing.

### Assistente do edital (Fase 2)

- **Indexação.** Cada `notice_version` é dividida por item e subitem, guardando o número do item, a página e o arquivo de origem.
- **Busca.** A busca filtra antes pelo edital vigente do DN e da modalidade do candidato. Editais não vigentes ficam fora, salvo pedido explícito, que é rotulado como histórico.
- **Resposta.** A resposta exige citação (edital, versão, item, página). Sem trecho que sustente a resposta, o assistente diz que não encontrou.
- **Separação.** Orientação geral da plataforma vem em bloco separado e rotulado.
- **Embeddings.** A API da Anthropic não gera embeddings. Será preciso um provedor de embeddings ou um modelo aberto. Decisão em aberto, de baixo impacto.

### Modelos

- Geração e crítica: modelo intermediário (Sonnet).
- Resolução cega, classificação e assistente: modelo rápido (Haiku).
- Modelo de topo (Opus) só para reprocessar questões reprovadas, se a taxa de descarte for alta.

Os custos estão na seção 11.

## 9. Importação e classificação de provas

A planilha **BANCO\_MESTRE\_QUESTOES** é a fonte de verdade até o banco existir. Depois disso, o banco passa a ser a fonte e a planilha vira formato de importação e exportação. A importação é idempotente: reimportar a mesma linha com o mesmo ID atualiza a questão e gera auditoria, sem duplicar. É o mesmo mecanismo que o FocoPro usa para correções.

### Esquema de IDs (permanentes, nunca reutilizados)

| Objeto | Formato | Exemplo |
| --- | --- | --- |
| Documento | `DOC-<seq 4>` | DOC-0001 |
| Prova | `PRV-<OF\|PR\|MB>-<ano>-<DN>DN[-<sufixo>]` | PRV-OF-2025-1DN |
| Questão histórica | `Q-<id da prova sem PRV>-<nº 3 dígitos>` | Q-OF-2025-1DN-017 |
| Questão inédita | `Q-IA-<seq 6>` | Q-IA-000123 |
| Texto-base | `TXT-<id da prova sem PRV>-<seq 2>` | TXT-OF-2025-1DN-01 |

### Etapas por prova

1. **Registro.** O arquivo entra no inventário com o nome original e o hash SHA-256. Hash repetido indica arquivo duplicado.
2. **Extração.** PDF com texto nativo é extraído direto. PDF escaneado passa por OCR e tem conferência obrigatória. O texto vai para a coluna *original*, sem correções.
3. **Estruturação.** Cada questão vira uma linha, com o texto-base vinculado e a página de origem. Figuras e tabelas são recortadas como imagem e marcadas como recurso visual necessário.
4. **Gabarito.** O gabarito preliminar e o definitivo são registrados separadamente. A divergência entre eles e as anulações vão para colunas próprias, nunca para cima do valor original.
5. **Tratamento.** A coluna *tratada* recebe só ajustes de formatação (quebras, hifenização do PDF). Ajuste de conteúdo exige nota em Observações.
6. **Classificação.** A IA sugere e o humano confirma (seção 8). Em caso de dúvida, o status vira "Revisão necessária".
7. **Duplicatas.** O sistema compara o hash do texto normalizado (igual) e a similaridade de embeddings (parecida), dentro da prova, entre anos, entre modalidades e contra outros concursos. A questão é marcada como duplicata, nunca excluída.
8. **Validação.** Um segundo revisor confere a questão com o PDF (página citada) e o gabarito com a fonte do gabarito.
9. **Importação.** Um script lê a aba principal e grava em tabelas de *staging*. As restrições da seção 6 são validadas. O script gera relatório de erros por linha e faz *upsert* por ID.

### Regras de status

Status de extração, classificação e validação são colunas independentes. Uma questão só vira `publicada` com os três concluídos e com o gabarito definitivo (ou a anulação) confirmado na fonte.

Campo vazio é escrito como `PENDENTE`, nunca deixado em branco. Assim, a importação distingue "não sabemos" de "não se aplica" (`N/A`).

## 10. Painel administrativo

O admin é uma aplicação separada (`apps/admin`), em domínio próprio, com quatro papéis. Toda escrita passa pelo `audit_log`.

| Área | Funções | Papéis com acesso | Fase |
| --- | --- | --- | --- |
| Acervo | Cadastrar concurso, DN, edital e versão; enviar PDF (hash automático); marcar vigente ou substituído | Admin, Editor | MVP |
| Provas e gabaritos | Cadastrar prova; registrar gabarito preliminar, definitivo ou retificado; ver divergências e anulações | Admin, Editor | MVP |
| Questões | Inserir e editar (original × tratada lado a lado), classificar, mudar status, ver histórico de revisões | Admin, Editor, Revisor | MVP |
| Importação | Enviar planilha ou JSON → pré-visualização → relatório de erros por linha → confirmar | Admin, Editor | MVP |
| Fila de IA | Criar lote de geração; revisar questões (notas da rubrica, resolução cega, similares); aprovar, editar ou descartar | Admin, Revisor | MVP |
| Reportes | Fila de questões reportadas, por motivo; resolver com nota; reportes repetidos sobem de prioridade | Admin, Editor, Revisor | MVP |
| Conteúdo | Microaulas, artigos do Guia, FAQ (cada item ligado a uma versão de edital), comunicados | Admin, Editor | MVP (Radar na Fase 2) |
| Usuários e assinaturas | Busca por e-mail; ver teste, assinatura e eventos de pagamento; conceder acesso manual com motivo | Admin, Suporte | MVP |
| Métricas | Cadastros, ativação (1ª sessão), conversão do teste, cancelamentos, questões mais erradas, reportes | Admin | MVP básico |
| Auditoria | Consulta do `audit_log` por entidade, autor e período | Admin | MVP |

**Papéis:** Admin (tudo), Editor (conteúdo e acervo), Revisor (validação de questões), Suporte (usuários e assinaturas, sem acesso a conteúdo).

**Duas regras de segurança:**

- **Separação de funções no gabarito.** Quem altera um gabarito não pode aprovar a própria alteração.
- **Acesso manual registrado.** Conceder acesso fora do fluxo de pagamento exige motivo e fica registrado.

## 11. Complexidade e custos operacionais

A infraestrutura custa pouco: perto de **US$ 45–60 por mês no lançamento**. Gerar mil questões inéditas custa algo na casa de **dezenas de dólares**. O custo que pesa é o **humano**: extrair, revisar e classificar questões e escrever microaulas.

### Custos mensais de infraestrutura (lançamento)

| Item | Custo | Base |
| --- | --- | --- |
| Supabase Pro | US$ 25 (inclui crédito de computação Micro de US$ 10, 100 mil usuários ativos, 8 GB de banco, 250 GB de tráfego, backup diário por 7 dias) | [Supabase](https://supabase.com/pricing) |
| Vercel Pro | cerca de US$ 20 por membro (a confirmar; o plano gratuito não permite uso comercial) | aproximado, não verificado nesta versão |
| E-mail transacional, monitoramento de erros, analítica | US$ 0 nos planos gratuitos até o volume inicial | — |
| Domínio | cerca de R$ 40 por ano | aproximado |
| Recuperação a qualquer ponto no tempo (opcional) | US$ 100 por mês | [Supabase](https://supabase.com/pricing). Recomendo só depois de haver base paga relevante. |

### IA (preços por milhão de tokens, Batch API com 50% de desconto)

Preços oficiais: Sonnet 5.5 US$ 2 de entrada e US$ 10 de saída; Haiku 5.5 US$ 0,10 e US$ 0,50 ([Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)). A estimativa por questão usa estas premissas:

- geração: 4 mil tokens de entrada e 1,5 mil de saída;
- crítica: 4 mil e 0,8 mil;
- resolução cega: 3 × (2 mil e 0,3 mil) no Haiku.

Isso dá **cerca de US$ 0,02 por questão gerada**. Com descarte de 40% (premissa), fica em **cerca de US$ 0,035 por questão publicada, ou cerca de US$ 35 por mil**. O assistente do edital (Fase 2), no Haiku, custa **cerca de US$ 0,001 por pergunta**.

### Taxas de pagamento sobre R$ 19,90 (Asaas, tabela padrão)

- Cartão: R$ 0,49 + 2,99%, ou seja, **cerca de R$ 1,08 (5,4%)**.
- Pix: **R$ 1,59 (8%)**.

A receita líquida por assinante fica perto de R$ 18,30 a R$ 18,80 ([Asaas](https://www.asaas.com/precos-e-taxas)). Sobre esse valor ainda incidem impostos, conforme o regime tributário da empresa, ainda não informado.

**Ponto de equilíbrio da infraestrutura:** com custo fixo de US$ 50 e câmbio de referência de R$ 5,50 (premissa, ajuste ao câmbio do dia), dá cerca de R$ 275 por mês, ou seja, **cerca de 15 assinantes**. O equilíbrio real depende do custo de conteúdo e de aquisição.

### Complexidade por módulo (P, M, G)

| Módulo | Tamanho | O que pesa |
| --- | --- | --- |
| Autenticação e onboarding | P | Pronto no Supabase; diagnóstico é um simulado curto |
| Banco de questões, filtros, modos de treino | M | Seletor único com filtros, regras de origem e anulação |
| Resolução e caderno de erros | P |  |
| Simulados | M | Cronômetro confiável no servidor, salvamento local, retomada |
| Desempenho e recomendação | M | Agregados por gatilho, gráficos |
| Assinatura e acesso | M | Webhooks idempotentes, estados, reconciliação diária |
| Admin e importação | G | Muitas telas; importação com relatório de erros |
| Pipeline de IA | M | Lotes, rubrica, similaridade, fila de revisão |
| Assistente do edital (Fase 2) | M | Recorte por item e página, filtro por vigência |
| Conteúdo (extração, revisão, microaulas) | **G, contínuo** | Trabalho humano especializado; é o caminho crítico |

**Estimativa de esforço humano (premissa a validar no primeiro lote):**

- uma prova de 40 questões leva de 3 a 5 horas entre extração, conferência e classificação;
- cada questão inédita leva de 3 a 5 minutos de revisão humana.

## 12. Cronograma por entregas

O MVP sai em **cerca de 12 semanas** com um engenheiro dedicado, em 6 entregas de 2 semanas. Cada entrega gera algo utilizável em ambiente de teste. A data real de lançamento deve mirar a próxima janela de inscrições relevante entre os 9 DNs, ainda a mapear.

&#91;embedded content: cronograma por entregas · 6 entregas de 2 semanas\]

O prazo de engenharia é uma estimativa sem a análise do Operação Cognitiva: reaproveitamento real pode encurtar E0 a E2. O conteúdo não encurta. Se o banco não cumprir o critério de prontidão na semana 10, o lançamento atrasa, não o contrário.

## 13. Riscos técnicos, operacionais e jurídicos

Os dois maiores riscos são de **conteúdo e direito de uso**, não de software. Ambos precisam de resposta antes do lançamento comercial.

| # | Risco | Tipo | Prob. | Impacto | Mitigação |
| --- | --- | --- | --- | --- | --- |
| 1 | Provas e gabaritos históricos difíceis de obter por DN e por ano; base pequena | Operacional | Alta | Alto | Mapear fontes por DN já no Lote 2; complementar com questões inéditas e outros concursos da MB, sempre rotuladas |
| 2 | Direito de reprodução: as provas incluem textos-base de terceiros (crônicas, reportagens) protegidos por direito autoral, mesmo que o caderno em si seja ato administrativo | Jurídico | Média | Alto | Parecer jurídico antes de comercializar; registrar condições de uso por arquivo; plano B: trecho curto com citação ou link para a fonte |
| 3 | Gabarito errado publicado | Qualidade | Média | Alto | Gabarito vigente por *view*; dupla conferência; reporte do candidato; trilha de auditoria |
| 4 | Questão de IA com duas respostas defensáveis | Qualidade | Média | Alto | Resolução cega 3×, rubrica, revisão humana de 100% no MVP |
| 5 | Guia ou assistente apresentar regra de edital antigo ou de outro DN como vigente | Confiança | Média | Alto | Todo conteúdo ligado a `notice_version`; filtro de vigência e de DN; selo de versão na tela |
| 6 | Sugerir vínculo com a Marinha (marca, brasão, linguagem) | Jurídico e marca | Baixa | Alto | Aviso de "plataforma independente" no rodapé e nos termos; nenhum símbolo oficial |
| 7 | Calendário comercial: os avisos saem em datas diferentes por DN; o do 1º DN (Oficial) fechou em 11/11/2026 | Comercial | Alta | Médio | Mapear o calendário dos 9 DNs e lançar antes da próxima janela relevante |
| 8 | Fraude no teste grátis (contas em série) | Operacional | Média | Baixo | Verificação de e-mail, 1 teste por e-mail e por dispositivo, limite de questões por hora no teste |
| 9 | Webhook perdido ou duplicado libera ou bloqueia acesso indevidamente | Técnico | Média | Médio | Webhook idempotente pelo ID do evento; reconciliação diária com a API do gateway |
| 10 | Pix Automático exige CNPJ ativo há pelo menos 6 meses no Asaas | Comercial | Depende da empresa | Médio | Começar com cartão recorrente + Pix avulso mensal; ativar o Pix Automático quando elegível ([Asaas](https://blog.asaas.com/?p=279314)) |
| 11 | LGPD: dados de desempenho e e-mail; tratamento por fornecedores fora do Brasil (hospedagem, IA) | Jurídico | Média | Médio | Política de privacidade, base legal, cláusula de transferência internacional, exclusão de conta pelo app, não enviar dados pessoais à IA |
| 12 | Dependência de um único revisor de Português | Operacional | Alta | Médio | Guia de estilo de revisão, rubrica escrita, segundo revisor sob demanda |
| 13 | Venda dentro de app de loja (se houver app nativo) sujeita à cobrança e comissão da loja | Comercial | Baixa no MVP | Médio | PWA no MVP; app nativo só após análise das regras das lojas |

*Este documento não é parecer jurídico. Os riscos 2, 6 e 11 devem ser avaliados por advogado.*

## 14. Operação Cognitiva e decisões em aberto

**Operação Cognitiva:** nenhum arquivo ou código foi recebido até 30/11/2026. A análise de reaproveitamento está pendente. Quando o material chegar (pasta `08_OPERACAO_COGNITIVA`), vou avaliar estes pontos, nesta ordem:

1. Stack, versões e estado das dependências.
2. Modelo de dados de questões e respostas: é compatível com a seção 6?
3. Componentes de interface reaproveitáveis: tela de questão, cronômetro, gráficos.
4. Autenticação e pagamento, se houver.
5. Integração com IA: as chaves ficam no servidor?
6. Qualidade e testes.

O resultado vai decidir entre os caminhos A e C da seção 7.

### Decisões que dependem do responsável

| Decisão | Alternativas | Impacto | Minha sugestão |
| --- | --- | --- | --- |
| Gateway de pagamento | Asaas; Mercado Pago; Stripe | Taxas, Pix recorrente, exigência de CNPJ, prazo de integração | Asaas ou Mercado Pago (Pix e cartão recorrente nativos); decidir conforme o CNPJ e a conta existente |
| Revisor de Português | Interno; freelancer por questão; parceria com professor | Prazo e qualidade do banco | Freelancer pago por questão revisada, com rubrica escrita |
| Parecer sobre direito de uso das provas | Antes do MVP; após o MVP | Risco jurídico do principal ativo | Antes de cobrar o primeiro assinante |
| Escopo nacional no lançamento | Os 9 DNs com Guia completo; banco nacional e Guia só dos DNs com aviso aberto | Volume de conteúdo do Guia | Banco nacional desde o início; Guia por DN conforme os avisos forem publicados |
| Preço de teste | R$ 19,90 fixo; teste A/B com R$ 24,90 | Exige suporte a mais de um preço | Lançar com R$ 19,90; modelo de dados já aceita vários planos |
| Diagnóstico inicial | 10 questões; 20 questões | Atrito no onboarding × precisão | 10 questões, cobrindo os assuntos mais frequentes |

## Fontes

- Documentos analisados: AC nº 05/2026 (Oficiais-RM2), Com1ºDN, arquivo de 24/11/2026; AC nº 8/2025 (Praças), Com1ºDN. Registrados como DOC-0001 e DOC-0002 no INVENTARIO\_DOCUMENTAL\_OPERACAO\_RM2.xlsx (Lote 01).
- [Preços do Supabase](https://supabase.com/pricing), consultados em 30/11/2026.
- [Preços da API da Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), consultados em 30/11/2026.
- [Taxas do Asaas](https://www.asaas.com/precos-e-taxas) e [Pix Automático no Asaas](https://blog.asaas.com/?p=279314), consultados em 30/11/2026.
- [FocoPro](https://001foco-pro.vercel.app/) (referência de produto), página pública lida em 30/11/2026.
- As páginas de concursos da Marinha indicadas no briefing não puderam ser lidas daqui (acesso recusado pelo site).
