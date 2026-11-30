# OPERAÇÃO RM2 — esqueleto navegável (v0.2)

Protótipo funcional do app do candidato, do painel administrativo e do site institucional.
**Todos os dados são fictícios.** Nenhuma questão é oficial; nada aqui deve ir para produção sem revisão.

## Rodar

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # gera dist/ (HashRouter, qualquer hospedagem estática)
VITE_ROUTER=memory npx vite build --outDir dist-artifact   # versão publicada como artefato
```

Contas de teste: `demo@operacaorm2.app` / `demo1234` (candidato com histórico) · `admin@operacaorm2.app` / `admin1234`.
O botão **DEMO** (canto inferior direito) troca de perfil, muda o estado da assinatura, simula rede fora do ar e restaura os dados.

## Stack do esqueleto (provisória)

Vite + React 19 + TypeScript + Tailwind 3 + React Router 7 + lucide-react. Sem backend.
A escolha é neutra: os componentes e telas migram para Next.js sem reescrita (mesmo React/Tailwind).
A stack definitiva depende da análise do Operação Cognitiva (ainda não recebido).

## Estrutura

```
src/
  data/
    types.ts          tipos de domínio usados pelas telas
    api.ts            CONTRATO DataApi (candidato, admin, controles de demo)
    index.ts          ponto único de troca: export const api = demoApi
    demo/
      content.ts      16 assuntos + 31 questões FICTÍCIAS + 1 texto-base fictício
      seed.ts         níveis, conquistas, planos, radar, editais (2 reais do Lote 01 + 1 exemplo), gabaritos, IA
      demoApi.ts      implementação em localStorage com latência e falhas simuladas
  components/         ui.tsx (design system), charts.tsx (SVG), brand.tsx, DemoPanel.tsx
  layouts/            PublicLayout, AppLayout (sidebar + barra inferior), AdminLayout
  pages/
    public.tsx        landing, produto, como funciona, planos, FAQ, termos, privacidade
    auth.tsx          entrar, cadastro, recuperar senha
    app/              painel, onboarding, modalidade, treinos, sessão, simulados, desafios,
                      desempenho, revisão, erros, favoritas, radar, perfil, assinatura
    admin/            12 telas administrativas
    DesignSystem.tsx  referência viva dos componentes (/design-system)
```

## Como trocar os dados fictícios pelo backend real

1. Implemente `DataApi` (src/data/api.ts) com o backend definitivo (ex.: `supabaseApi.ts`).
2. Troque a linha `export const api = demoApi` em `src/data/index.ts`.
3. Nenhuma tela importa `demoApi` diretamente; todas usam `api`.

Regras que o backend real precisa manter (hoje simuladas no demoApi):
- acesso aos treinos decidido no servidor (`NO_ACCESS`), nunca pela tela;
- assinatura só muda com webhook do gateway (idempotente por evento);
- só questões `PUBLICADA` chegam ao candidato; anuladas ficam fora do desempenho;
- origem da questão sempre exibida (selo).

## Testes

`tests/e2e.cjs` (Playwright) percorre 62 passos: cadastro → onboarding → diagnóstico, treinos, simulado
(incluindo encerramento automático), revisão, assinatura (Pix, cartão recusado, webhook), bloqueio por
teste expirado, rede fora do ar, e as 12 telas do admin com suas ações. Rodar com o preview ativo:

```bash
npm run build && npx vite preview --port 4173 &
node tests/e2e.cjs
```
