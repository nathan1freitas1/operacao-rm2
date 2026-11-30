# OPERAÇÃO RM2 — Contexto do projeto

> Leia este arquivo primeiro. Ele resume onde o projeto está, o que foi decidido e o que falta.
> Atualize-o sempre que uma decisão mudar. Última atualização: 30/11/2026.

## O que é

App para vender um curso/preparatório para os processos seletivos **RM2 da Marinha** (Oficiais e Praças). Banco de questões, treinos, simulados cronometrados, revisão espaçada, gamificação, desempenho por assunto, Radar de editais e assinatura mensal.

Idealizadora e dona do conteúdo/método: **esposa (Tenente RM2; nutrição e neurociência)**.
Programação, infraestrutura e deploy: **Nathan**.
Canal de divulgação: Instagram (~830 seguidores).

## Estado atual (v0.2 — esqueleto)

- **Front-end navegável** com 42 telas (7 site, 3 acesso, 20 candidato, 12 admin) + `/design-system`.
- **Nenhum backend.** Dados em `localStorage`, todos fictícios (31 questões demo, 36 usuários demo).
- Tudo que é "real" no produto (login, banco, pagamento, e-mail, IA, importação de planilha, métricas, LGPD) está **simulado**.
- Só são reais os metadados de 2 editais do Lote 01: AC 05/2026 (Oficiais) e AC 8/2025 (Praças).
- Testes: `tests/e2e.cjs` (Playwright, 62 passos). **Playwright não está no package.json** — instalar à parte para rodar.

## Stack

- Atual: Vite + React 19 + TypeScript + Tailwind 3 + React Router 7 + lucide-react.
- Alvo provisório: **Supabase** (Postgres + Auth + RLS + Edge Functions) e hospedagem do front (ex.: Vercel).
- Decisão final da stack **aguarda a análise do código do Operação Cognitiva** (ainda não recebido).

## Arquitetura (o ponto mais importante)

Todas as telas falam só com a interface `DataApi` (`src/data/api.ts`). Hoje ela é implementada por `src/data/demo/demoApi.ts`. Para ir para produção:
1. Criar `src/data/supabaseApi.ts` implementando `DataApi`.
2. Trocar `export const api = demoApi` em `src/data/index.ts`.

Tipos de domínio em `src/data/types.ts`.

### Mudanças obrigatórias no contrato antes de usar backend real

1. **Não enviar gabarito junto com a questão.** `Question` hoje inclui `answer`, `explanation`, `distractors`, `tip`. Separar em "questão para responder" e "questão corrigida"; a resposta só volta depois de `answer()`. Senão o banco inteiro é copiável pela aba Rede do navegador.
2. **Checkout sem dados de cartão.** `startCheckout(..., card?)` recebe número do cartão. Em produção usar checkout hospedado/tokenização do gateway; o nosso backend nunca vê o cartão.
3. **Remover o modo demonstração da produção:** `DemoPanel`, `IS_DEMO`, contas `demo@`/`admin@` e senhas de teste.
4. **Trocar HashRouter por BrowserRouter** (caminhos normais).
5. **Mover para o servidor** a lógica hoje calculada no demoApi: pontos, níveis, desafios, conquistas, revisão espaçada (caixas 1, 3, 7, 15 dias), bloqueio de acesso.

### Regras de negócio que o backend precisa manter

- Acesso aos treinos decidido **no servidor** (erro `NO_ACCESS`), nunca pela tela.
- Assinatura só muda por **webhook do gateway**, assinado e idempotente por evento; reconciliação diária.
- Só questões `PUBLICADA` chegam ao candidato; questões **anuladas** ficam fora do desempenho.
- **Origem da questão sempre visível** (selo).
- Gabarito novo é sempre um registro novo (preliminar → definitivo → retificado), nunca edição.
- Acesso manual pelo admin exige motivo e gera registro de auditoria.
- Teste de 48 h a partir do cadastro; fim do teste bloqueia treinos e preserva o histórico.

## Fluxos de assinatura (estados)

`TRIAL` → `TRIAL_EXPIRED` → `PENDING` → `ACTIVE` → (`PAST_DUE` / `SUSPENDED` / `CANCELED` / `EXPIRED`).
Cancelar mantém acesso até o fim do período; reativar volta a `ACTIVE`.

## Entidades previstas (provisório, modelagem definitiva depois da validação)

user, profile, consent, modality, taxonomy/topic, question, option, passage, question_revision, training_session, attempt, review_item, favorite, question_report, simulado, simulado_answer, simulado_result, level, challenge_def, challenge_claim, achievement, achievement_unlock, plan, subscription, payment, payment_event, entitlement, exam, answer_key, answer_key_item, import_job, import_error, ai_job, ai_question, ai_review, notice, notice_version, source_file, radar_post, audit_log, daily_activity, user_topic_stats.

## Divisão de trabalho

| Nathan | Esposa |
|---|---|
| Repositório, Supabase, backend, deploy, domínio | Validar o protótipo e registrar ajustes de experiência |
| Pagamento e webhook | Banco de questões reais, gabaritos, explicações, bizus |
| Segurança e LGPD técnica | Regras do método (caixas de revisão, pontos, desafios, níveis) |
| Testes e manutenção | CNPJ, advogado (termos e privacidade), divulgação e venda |

Cada um usa o seu próprio Claude. O que ela produzir de conteúdo chega por **arquivos** (planilha no formato BANCO_MESTRE), importados pelo admin. Não compartilhar login de conta.

## Roteiro

- [ ] **0. Base:** repositório privado no GitHub; `npm install`, `npm run build`, `npm run lint` rodando.
- [ ] **1.** Esposa valida o protótipo navegando e lista ajustes.
- [ ] **2.** Supabase: tabelas, RLS, autenticação real.
- [ ] **3.** Refazer o contrato (pontos acima) e implementar `supabaseApi.ts` (leitura e treino primeiro).
- [ ] **4.** Conteúdo real entrando pelo admin (importação).
- [ ] **5.** Pagamento (gateway depende do CNPJ).
- [ ] **6.** Textos jurídicos e deploy.

## Pendências e decisões em aberto

- Receber e analisar o código do **Operação Cognitiva** (reaproveitamento de stack, auth, pagamento, IA, testes).
- Escolher o **gateway de pagamento** (depende do CNPJ e da conta existente).
- Definir o **revisor de Português** das questões inéditas.
- Revisar as 31 questões demo antes de qualquer reuso (foram escritas só para a demonstração).
- Retomar o **Lote 02** documental (anexos dos editais, provas anteriores).
- Confirmar se militar da ativa pode exercer essa atividade comercial (normas da Marinha / Estatuto dos Militares) **antes** de abrir CNPJ e cobrar.
- Termos de uso e privacidade: hoje só a estrutura, sem texto. Redação por advogado.
- Preço: plano mensal demo a R$ 19,90 (valor de teste, não decidido).

## Segurança — regras do repositório

- Nunca commitar `.env`, chaves de API, chaves do gateway ou `service_role` do Supabase. Chaves de IA e de pagamento ficam **só no servidor**.
- Usar variáveis `VITE_*` apenas para valores públicos (URL do Supabase e chave `anon`).

## Documentos que faltam trazer para `docs/`

- Documento de arquitetura v0.1 e dicionário de dados.
- Modelo da planilha BANCO_MESTRE.
- Taxonomia dos 16 assuntos e regras do método.
- PDFs do Lote 01 (editais).
