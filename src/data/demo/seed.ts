import type { AiQuestion, AnswerKey, ImportJob, Level, NoticeDoc, Plan, RadarPost, Achievement } from '../types'

export const LEVELS: Level[] = [
  { n: 1, name: 'Ponto de partida', min: 0 },
  { n: 2, name: 'Rota traçada', min: 150 },
  { n: 3, name: 'Navegação costeira', min: 400 },
  { n: 4, name: 'Mar aberto', min: 800 },
  { n: 5, name: 'Travessia', min: 1400 },
  { n: 6, name: 'Longo curso', min: 2200 },
  { n: 7, name: 'Comando da rota', min: 3200 },
]

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', title: 'Primeiro passo', description: 'Responda a sua primeira questão.', icon: 'Flag' },
  { id: 'combo10', title: 'Sequência firme', description: 'Acerte 10 questões seguidas.', icon: 'Zap' },
  { id: 'q100', title: '100 questões', description: 'Responda 100 questões.', icon: 'Target' },
  { id: 'sim1', title: 'Primeiro simulado', description: 'Conclua um simulado.', icon: 'Timer' },
  { id: 'sim80', title: 'Acima de 80%', description: 'Faça 80% ou mais em um simulado.', icon: 'Award' },
  { id: 'streak7', title: '7 dias em rota', description: 'Treine 7 dias seguidos.', icon: 'Flame' },
  { id: 'topics8', title: 'Cobertura ampla', description: 'Treine 8 assuntos diferentes.', icon: 'Compass' },
  { id: 'review10', title: 'Revisão em dia', description: 'Conclua 10 revisões.', icon: 'RotateCcw' },
]

export const PLANS: Plan[] = [
  { id: 'mensal', name: 'Plano Mensal', price: 19.9, period: 'mês', highlight: true, active: true, features: ['Banco de questões completo', 'Treinos ilimitados e desafios', 'Simulados cronometrados', 'Revisão inteligente e caderno de erros', 'Painel de desempenho por assunto', 'Cancele quando quiser'] },
  { id: 'mensal-teste', name: 'Plano Mensal (teste de preço)', price: 24.9, period: 'mês', active: false, features: ['Mesmo conteúdo do Plano Mensal', 'Usado só em teste A/B'] },
]

export const RADAR: RadarPost[] = [
  { id: 'R-1', kind: 'PLATAFORMA', title: 'Bem-vindo à demonstração da OPERAÇÃO RM2', body: 'Este é um aviso de exemplo. No produto, o Radar Naval publica editais, retificações e comunicados com fonte, data e processo seletivo.', date: '2026-11-30', source: 'Equipe OPERAÇÃO RM2', process: 'Plataforma', demo: true, published: true },
  { id: 'R-2', kind: 'COMUNICADO', title: '[Exemplo] Comunicado de processo seletivo', body: 'Aviso fictício para mostrar o formato. Comunicados reais só serão publicados com link para a fonte oficial.', date: '2026-11-28', source: 'Fonte fictícia (demonstração)', process: 'Processo de demonstração', demo: true, published: true },
  { id: 'R-3', kind: 'CRONOGRAMA', title: '[Exemplo] Alteração de cronograma', body: 'Rascunho não publicado, visível só no painel administrativo.', date: '2026-11-27', source: 'Fonte fictícia (demonstração)', process: 'Processo de demonstração', demo: true, published: false },
]

// Editais: metadados REAIS dos dois documentos recebidos no Lote 01 + um exemplo fictício.
export const NOTICES: NoticeDoc[] = [
  { id: 'N-1', real: true, title: 'AC nº 05/2026 — Oficiais RM2 (demais áreas)', modality: 'OFICIAL', district: '1º DN', number: '05/2026', date: '2026-10-16', status: 'EM ANDAMENTO',
    versions: [{ id: 'V-1', label: 'Corpo do aviso (versão de 24/11/2026)', date: '2026-11-24', file: '00 - ANEXO 00 - Aviso de Convocação n° 05-2026-demais áreas- 24NOV2026.pdf', note: 'Inscrições encerradas em 11/11/2026. Anexos não recebidos.' }] },
  { id: 'N-2', real: true, title: 'AC nº 8/2025 — Praças RM2', modality: 'PRACA', district: '1º DN', number: '8/2025', date: '2025-12-08', status: 'NÃO VIGENTE',
    versions: [{ id: 'V-2', label: 'Corpo do aviso (ALT 27NOV)', date: '2025-12-08', file: '00-ACP-PR-RM2 ALT 27NOV.pdf', note: 'Ciclo anterior. Apêndices não recebidos.' }] },
  { id: 'N-3', real: false, title: '[Exemplo] Aviso de convocação de demonstração', modality: 'PRACA', district: '3º DN', number: 'DEMO', date: '2026-11-01', status: 'VIGENTE',
    versions: [{ id: 'V-3', label: 'Versão de exemplo', date: '2026-11-01', file: 'exemplo.pdf', note: 'Registro fictício para demonstrar o versionamento.' }] },
]

export const ANSWER_KEYS: AnswerKey[] = [
  { id: 'K-1', examId: 'PRV-DEMO-A', examName: 'Prova de demonstração A (fictícia)', type: 'PRELIMINAR', date: '2026-10-20',
    items: Array.from({ length: 10 }, (_, i) => ({ n: i + 1, letter: (['A', 'C', 'B', 'E', 'D', 'B', 'A', 'C', 'E', 'D'] as const)[i] })) },
  { id: 'K-2', examId: 'PRV-DEMO-A', examName: 'Prova de demonstração A (fictícia)', type: 'DEFINITIVO', date: '2026-11-05',
    items: Array.from({ length: 10 }, (_, i) => ({ n: i + 1, letter: (['A', 'C', 'D', 'E', 'D', 'B', 'ANULADA', 'C', 'E', 'D'] as const)[i] })) },
]

export const IMPORTS: ImportJob[] = [
  { id: 'IMP-001', fileName: 'prova_demo_A.xlsx', examId: 'PRV-DEMO-A', date: '2026-11-20', rows: 10, ok: 10, errors: [], status: 'IMPORTADO' },
]

export const AI_QUESTIONS: AiQuestion[] = [
  { id: 'Q-IA-000001', topicId: 'POR-12', difficulty: 2, stem: '[Exemplo de IA] Assinale a frase em que o acento grave está correto.', options: { A: 'Saiu à cavalo.', B: 'Referiu-se à ela.', C: 'Chegou à reunião atrasado.', D: 'Ficou cara à cara.', E: 'Voltou à casa cedo.' }, answer: 'C', rationale: '"Chegar a" + "a reunião" = à reunião.', rubric: { Ambiguidade: 5, Gramática: 5, Coerência: 5, Programa: 4, Distratores: 4, Dificuldade: 4 }, blindSolve: ['C', 'C', 'C'], similarity: 0.31, status: 'AGUARDANDO_REVISAO', createdAt: '2026-11-29', model: 'modelo-gerador (demo)' },
  { id: 'Q-IA-000002', topicId: 'POR-08', difficulty: 3, stem: '[Exemplo de IA] Assinale a concordância correta.', options: { A: 'Haviam dúvidas.', B: 'Faziam anos.', C: 'Deve haver vagas.', D: 'Devem existir vaga.', E: 'Existe problemas.' }, answer: 'C', rationale: 'Haver impessoal: auxiliar no singular.', rubric: { Ambiguidade: 5, Gramática: 4, Coerência: 5, Programa: 5, Distratores: 3, Dificuldade: 3 }, blindSolve: ['C', 'C', 'D'], similarity: 0.12, status: 'AGUARDANDO_REVISAO', createdAt: '2026-11-29', model: 'modelo-gerador (demo)' },
  { id: 'Q-IA-000003', topicId: 'POR-14', difficulty: 1, stem: '[Exemplo de IA] "Portanto" indica:', options: { A: 'conclusão', B: 'causa', C: 'tempo', D: 'adição', E: 'oposição' }, answer: 'A', rationale: 'Conjunção conclusiva.', rubric: { Ambiguidade: 5, Gramática: 5, Coerência: 5, Programa: 5, Distratores: 5, Dificuldade: 5 }, blindSolve: ['A', 'A', 'A'], similarity: 0.82, status: 'AGUARDANDO_REVISAO', createdAt: '2026-11-28', model: 'modelo-gerador (demo)' },
]
