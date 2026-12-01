# OPERAÇÃO RM2 — Contexto do projeto

> Leia este arquivo primeiro. Resume onde o projeto está, o que foi decidido e o que falta.
> Atualize sempre que uma decisão mudar. Última atualização: 30/11/2026.
>
> **Hierarquia em caso de divergência:** `docs/pacote/07_complementares/BIBLIA_DO_PROJETO.pdf` > `docs/pacote/03_metodo/REGRAS_DO_METODO.md` > documentos v0.1/v0.2. Este arquivo é só o resumo técnico para quem programa.

## O que é

App de **treino gamificado por questões de Língua Portuguesa** para candidatos ao **RM2 Oficial** e **RM2 Praça** da Marinha do Brasil. Não é cursinho, não é canal oficial, não promete aprovação.

- Idealizadora, método e conteúdo: **esposa** (Tenente RM2; nutrição e neurociência).
- Programação, infraestrutura e deploy: **Nathan**.
- Divulgação: Instagram @operacaorm2 (~830 seguidores).
- Mobile-first, instalável (PWA), lançamento nacional (9 Distritos Navais).

## Escopo da prova (define o produto)

As duas modalidades fazem a mesma prova objetiva: **40 questões só de Português**, 5 alternativas, 2,5 pontos cada (100), 3 horas. Elimina nota < 40 ou fora de 3× o número de vagas. Um único motor de treino atende as duas.

- **Oficial 2027:** inscrições até 11/01/2027, prova em 21/02/2027, 374 vagas (fonte: Agência Marinha, 19/09 e 10/11/2026; não verificado por nós).
- **Praça 2027:** ainda não abriu. O ciclo anterior abriu em 08 e 09/12/2025.
- Cada Distrito Naval publica o próprio aviso. O Distrito Naval é dado central (prova, edital, perfil).

## Acesso e preços (decidido em 30/11/2026, substitui R$ 19,90)

| Opção | Preço | Cobrança |
|---|---|---|
| Teste | R$ 0 | 48 h, sem cartão |
| Mensal | R$ 29,99 | recorrente (Pix ou cartão) |
| Pacote 2 meses | R$ 54,99 | pagamento único, expira |
| Pacote 3 meses | R$ 74,99 | pagamento único, expira |

Regras: acesso tem início e fim gravados no servidor; pacote comprado durante acesso ativo **soma** dias; avisos de fim em 7 dias e 1 dia; mensal tem carência de 3 dias se a renovação falhar (proposta); histórico nunca é apagado por fim de acesso. Gateway precisa de assinatura **e** cobrança avulsa parcelável (candidatos: Asaas ou Mercado Pago).

## Estado atual (esqueleto v0.2)

- Front-end navegável: 42 telas (7 site, 3 acesso, 20 candidato, 12 admin) + `/design-system`.
- **Sem backend.** Dados em `localStorage`, tudo fictício (31 questões DEMO, 3 de IA de exemplo, 36 usuários).
- Verificado em 30/11/2026: `npm install`, `npm run build` e `npm run lint` rodam (0 erros, 21 avisos).
- Testes: `tests/e2e.cjs` (Playwright, 62 passos). Playwright **não está** no `package.json`.
- **Nenhuma questão real recebida.** Só 2 editais (corpo do AC 05/2026 Oficial e do AC 8/2025 Praça, este do ciclo anterior).

## Stack

- Atual: Vite + React 19 + TypeScript + Tailwind 3 + React Router 7 + lucide-react.
- Alvo recomendado: **Next.js + Supabase** (Postgres, Auth, RLS, Edge Functions), a confirmar após ver o código do Operação Cognitiva (ainda não recebido).

## Arquitetura (ponto mais importante)

Toda tela fala só com a interface `DataApi` (`src/data/api.ts`), hoje implementada por `src/data/demo/demoApi.ts`. Para produção: criar `src/data/supabaseApi.ts` e trocar `export const api = demoApi` em `src/data/index.ts`.

Banco proposto (DDL inicial, enums, RLS e entidades): `docs/pacote/01_arquitetura/DICIONARIO_DE_DADOS.md`, seções C e D. Princípio: **acervo** (o que a Marinha publicou) separado de **classificação** (o que decidimos). Gabarito retificado é registro novo, nunca edição. Gabarito vigente = view `question_current_key`.

### Mudanças obrigatórias no contrato/código antes do backend real

1. **Não enviar gabarito com a questão.** `Question` hoje inclui `answer`, `explanation`, `distractors`, `tip`. Separar "questão para responder" de "questão corrigida"; a resposta só volta em `answer()`.
2. **Checkout sem cartão no nosso backend.** `startCheckout(..., card?)` recebe número do cartão. Usar checkout hospedado/tokenização do gateway.
3. **Planos: recorrente vs pacote.** `Plan` só tem `period: 'mês'`. Criar tipo (recorrente | pacote), duração em dias e regra de soma de dias; `entitlement` com início e fim. Atualizar os preços do seed (hoje R$ 19,90).
4. **Corrigir a revisão espaçada.** O protótipo usa `steps = [0,1,3,7,15]` indexado pela caixa de destino e pula o intervalo de 1 dia. Correto: 1 · 3 · 7 · 15 (`steps[novaCaixa-1]`), e acerto na caixa 5 = dominada. Só conta como revisão a resposta no modo Revisão inteligente. Detalhe em `REGRAS_DO_METODO.md` seção 2.
5. **Remover o modo DEMO da produção:** `DemoPanel`, `IS_DEMO`, contas de teste.
6. **Trocar HashRouter por BrowserRouter.**
7. **Lógica no servidor:** pontos, níveis, desafios, conquistas, revisão, bloqueio de acesso.
8. **Valores configuráveis pelo admin** (pontos, níveis, desafios, intervalos): nada fixo no código.

### Regras de negócio que o backend mantém

- Acesso decidido no servidor (`NO_ACCESS`), liberado só após confirmação do gateway (webhook assinado e idempotente por evento + reconciliação diária).
- Só questões `PUBLICADA` chegam ao candidato; anuladas ficam fora do desempenho e da revisão.
- Origem da questão sempre visível: RM2 Oficial | RM2 Praça | Outro concurso MB | Inédita IA. Nunca misturar.
- Questão de IA só publica após revisão humana (resolução cega 3×, rubrica de 6 critérios, similaridade).
- Edital antigo ou de outro DN nunca aparece como regra vigente.
- Acesso manual do admin exige motivo e gera auditoria. Quem altera gabarito não aprova a própria alteração.
- Papéis: Admin, Editor, Revisor, Suporte.
- Teste: um por e-mail verificado e por dispositivo. Sem dados pessoais enviados à IA.

## Método (resumo; fonte: REGRAS_DO_METODO.md)

- Revisão em 5 caixas (Leitner): erro entra no mesmo dia; acertos espaçam 1·3·7·15 dias.
- Pontos: 10 por acerto, 2 por erro; simulado +10 por acerto e +20 ao concluir.
- 7 níveis náuticos (a curva atual chega ao nível 7 em ~18 dias; há PROPOSTA mais lenta), 6 desafios, 8 conquistas, meta diária 10/20/30/40, sequência.
- Simulados: prova (40 q, 3 h), curto (10 q, 25 min), personalizado (5 a 30).
- Sem ranking público e sem previsão de aprovação.
- Taxonomia v0.1: 16 assuntos + POR-17 técnica (17 categorias, 32 subcategorias, 73 habilidades), códigos `POR-cc.ss.hh`. **Proposta, não validada** contra os programas oficiais.

## Divisão de trabalho

| Nathan | Esposa |
|---|---|
| Repositório, Supabase, backend, deploy, domínio | Validar o protótipo e registrar ajustes |
| Pagamento e webhook | Provas anteriores e gabaritos; revisor de Português |
| Segurança e LGPD técnica | Regras do método e conteúdo (planilha BANCO_MESTRE) |
| Testes e manutenção | CNPJ, parecer jurídico, divulgação e venda |

Cada um usa o seu próprio Claude. Conteúdo chega por **arquivos** (planilha BANCO_MESTRE), importados pelo admin. Não compartilhar login.

## Cronograma e realismo

- A própria Bíblia estima o MVP completo em **~12 semanas com 1 engenheiro dedicado**, o que terminaria perto da prova do Oficial (21/02/2027). Aqui o desenvolvimento é em tempo parcial, então mirar essa prova exige **beta enxuto com escopo cortado**. Decisão em aberto.
- O gargalo é **conteúdo e revisão**, não código: zero questões reais, sem revisor, e a produção de conteúdo de divulgação está prevista em ~2 h/mês.

## Roteiro

- [x] **0. Base:** repositório privado no GitHub; build e lint rodando.
- [ ] **1.** Esposa valida o protótipo e lista ajustes.
- [ ] **2.** Supabase: tabelas (a partir do DDL do dicionário), RLS, autenticação.
- [ ] **3.** Refazer o contrato (itens acima) e implementar `supabaseApi.ts` (leitura e treino primeiro).
- [ ] **4.** Conteúdo real entrando pelo admin (importação BANCO_MESTRE).
- [ ] **5.** Pagamento (assinatura + pacotes avulsos).
- [ ] **6.** Textos jurídicos e deploy.

## Pendências e decisões em aberto

- **Confirmar se militar da ativa pode exercer essa atividade comercial** (normas da Marinha) antes de cobrar. A pergunta 17 da lista ainda está sem resposta.
- **Parecer jurídico** sobre uso comercial das provas e dos textos-base de terceiros (direito autoral), termos de uso, reembolso e LGPD.
- CNPJ; escolha do gateway (Asaas ou Mercado Pago) e taxas de parcelamento.
- Programas de Português: Anexo IV do AC 05/2026 e Apêndice V do AC 8/2025; avisos do 2º ao 9º DN.
- Provas anteriores e gabaritos (Lote 02). Revisor de Português.
- Meta de conteúdo proposta: ≥15 questões validadas por assunto (~240 no mínimo). A confirmar.
- Código do Operação Cognitiva (decide a stack final).
- Decidir se o beta mira a prova do Oficial de 21/02/2027.
- Unificar paleta (app #0B1F3A/#B08D57; Instagram #07182B/#C2A36B) e slogan.
- Módulo "Aprender" (microaulas/cartões): fora do MVP; decidir depois.

## Segurança — regras do repositório

- Nunca commitar `.env`, chaves de API, chaves do gateway ou `service_role` do Supabase. Chaves de IA e de pagamento só no servidor.
- `VITE_*` apenas para valores públicos (URL do Supabase e chave `anon`).
- Os editais em PDF e o zip do código do esqueleto não entram no Git (direito de reprodução pendente; o código já está aqui).

## Documentos

Cópia do pacote da esposa em `docs/pacote/` (Bíblia, arquitetura v0.1, dicionário de dados, planilhas modelo, regras do método, taxonomia, prompt de contexto). Originais dos editais ficam fora do repositório.
