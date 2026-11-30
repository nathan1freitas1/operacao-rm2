import { ApiError, type DataApi } from '../api'
import type {
  AdminQuestionRow, AdminUserRow, AiQuestion, AnswerKey, Attempt, AuditEntry, Challenge, ImportJob, Letter, Modality,
  ModalityRow, NoticeDoc, Origin, Payment, Plan, Question, RadarPost, ReviewItem, Simulado, Subscription,
  SubscriptionStatus, TrainingFilters, TrainingSession, User, TopicStat,
} from '../types'
import { PASSAGES, QUESTIONS, TOPICS } from './content'
import { ACHIEVEMENTS, AI_QUESTIONS, ANSWER_KEYS, IMPORTS, LEVELS, NOTICES, PLANS, RADAR } from './seed'

// ============================================================================
// Implementação DEMONSTRATIVA do contrato DataApi.
// Persistência: localStorage do navegador. Latência e falhas simuladas.
// Substituir por uma implementação real (ex.: supabaseApi.ts) sem alterar telas.
// ============================================================================

const KEY = 'rm2-demo-v1'
const DAY = 86400000
const TRIAL_MS = 48 * 3600 * 1000

interface UserData {
  attempts: Attempt[]
  favorites: string[]
  review: ReviewItem[]
  sessions: TrainingSession[]
  simulados: Simulado[]
  sub: Subscription
  payments: Payment[]
  unlocked: Record<string, string>
  claimed: Record<string, number> // challengeId+período -> pontos
  bonus: number
}
interface DB {
  v: 1
  users: (User & { password: string })[]
  current: string | null
  data: Record<string, UserData>
  questions: AdminQuestionRow[]
  modalities: ModalityRow[]
  imports: ImportJob[]
  keys: AnswerKey[]
  ai: AiQuestion[]
  notices: NoticeDoc[]
  radar: RadarPost[]
  plans: Plan[]
  audit: AuditEntry[]
  reports: { id: string; questionId: string; reason: string; details: string; at: string; user: string; open: boolean }[]
  crowd: AdminUserRow[]
}

// ---------------------------------------------------------------- utilidades
let latency = 350
let offline = false
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const uid = (p: string) => `${p}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
const now = () => Date.now()
const iso = (t = now()) => new Date(t).toISOString()
const dayKey = (t: number | string) => new Date(t).toLocaleDateString('sv-SE') // AAAA-MM-DD local
function weekKey(t: number) { const d = new Date(t); const day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day); return dayKey(d.getTime()) }
function rng(seed: number) { return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 } }
function shuffle<T>(arr: T[], r = Math.random): T[] { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

function emptyData(createdAt: number): UserData {
  return { attempts: [], favorites: [], review: [], sessions: [], simulados: [], sub: { status: 'TRIAL', trialEndsAt: iso(createdAt + TRIAL_MS) }, payments: [], unlocked: {}, claimed: {}, bonus: 0 }
}

// ---------------------------------------------------------------- semente
function seedDB(): DB {
  const t0 = now()
  const demoUser: User & { password: string } = { id: 'U-DEMO', name: 'Candidato Demo', email: 'demo@operacaorm2.app', password: 'demo1234', role: 'candidate', modality: 'OFICIAL', district: '1º DN', dailyGoal: 20, onboarded: true, createdAt: iso(t0 - 20 * DAY) }
  const admin: User & { password: string } = { id: 'U-ADMIN', name: 'Admin Demo', email: 'admin@operacaorm2.app', password: 'admin1234', role: 'admin', dailyGoal: 20, onboarded: true, createdAt: iso(t0 - 60 * DAY) }

  // histórico fictício de 16 dias para o candidato demo
  const r = rng(42)
  const d = emptyData(t0 - 20 * DAY)
  d.sub = { status: 'TRIAL', trialEndsAt: iso(t0 + 31 * 3600 * 1000) }
  const skill: Record<string, number> = { 'POR-12': 0.45, 'POR-08': 0.55, 'POR-10': 0.5, 'POR-03': 0.8, 'POR-04': 0.7, 'POR-01': 0.85, 'POR-14': 0.75, 'POR-07': 0.6, 'POR-09': 0.65, 'POR-02': 0.8, 'POR-13': 0.85, 'POR-16': 0.9, 'POR-11': 0.6 }
  for (let back = 16; back >= 1; back--) {
    if (back === 9 || back === 13) continue // dias sem treino
    const n = 8 + Math.floor(r() * 18)
    for (let i = 0; i < n; i++) {
      const qq = QUESTIONS[Math.floor(r() * QUESTIONS.length)]
      const p = Math.min(0.95, (skill[qq.topicId] ?? 0.6) + (16 - back) * 0.012)
      const correct = r() < p
      const wrongLetters = (['A', 'B', 'C', 'D', 'E'] as Letter[]).filter((l) => l !== qq.answer)
      const at = t0 - back * DAY + 9 * 3600 * 1000 + i * 90000
      d.attempts.push({ id: uid('A'), questionId: qq.id, chosen: correct ? qq.answer : wrongLetters[Math.floor(r() * 4)], correct, timeMs: 30000 + Math.floor(r() * 90000), at: iso(at), mode: 'ASSUNTO' })
    }
  }
  // revisões pendentes a partir dos erros mais recentes
  const wrongIds = [...new Set(d.attempts.filter((a) => !a.correct).map((a) => a.questionId))].slice(-6)
  d.review = wrongIds.map((id, i) => ({ questionId: id, box: 1, dueAt: iso(t0 - (i < 4 ? 3600000 : -2 * DAY)), lastResult: false }))
  d.favorites = ['DEMO-002', 'DEMO-013', 'DEMO-025']
  d.simulados = [mkFinishedSim('SIM-H1', t0 - 12 * DAY, 0.55, r), mkFinishedSim('SIM-H2', t0 - 5 * DAY, 0.65, r)]
  d.unlocked = { first: iso(t0 - 16 * DAY), q100: iso(t0 - 8 * DAY), sim1: iso(t0 - 12 * DAY) }

  const questions: AdminQuestionRow[] = QUESTIONS.map((q, i) => ({ ...q, status: 'PUBLICADA', reports: i % 9 === 0 ? 1 : 0, updatedAt: iso(t0 - (i % 7) * DAY) }))
  // itens extras no fluxo editorial (sem conteúdo de prova real)
  for (let i = 1; i <= 4; i++) {
    questions.push({ id: `DEMO-IMP-00${i}`, origin: 'DEMO', source: 'Importação de demonstração', modalities: ['OFICIAL'], topicId: i % 2 ? 'POR-07' : 'POR-12', difficulty: 2, stem: `[Exemplo importado ${i}] Enunciado fictício aguardando classificação.`, options: { A: 'Alternativa A', B: 'Alternativa B', C: 'Alternativa C', D: 'Alternativa D', E: 'Alternativa E' }, answer: 'A', explanation: 'Explicação pendente.', status: i < 3 ? 'EXTRAIDA' : 'EM_REVISAO', reports: 0, updatedAt: iso(t0 - DAY) })
  }

  const statuses: SubscriptionStatus[] = ['TRIAL', 'TRIAL', 'ACTIVE', 'ACTIVE', 'ACTIVE', 'TRIAL_EXPIRED', 'PAST_DUE', 'CANCELED', 'ACTIVE', 'TRIAL_EXPIRED', 'PENDING', 'ACTIVE']
  const crowd: AdminUserRow[] = Array.from({ length: 36 }, (_, i) => ({
    id: `U-${String(i + 1).padStart(3, '0')}`, name: `Usuário demo ${String(i + 1).padStart(2, '0')}`, email: `usuario${i + 1}@exemplo.demo`,
    modality: i % 3 === 0 ? 'PRACA' : 'OFICIAL', status: statuses[i % statuses.length], createdAt: iso(t0 - (i * 0.8 + 1) * DAY),
    answered: Math.floor(r() * 600), lastSeen: iso(t0 - Math.floor(r() * 5) * DAY),
  }))

  return {
    v: 1, users: [demoUser, admin], current: null, data: { 'U-DEMO': d, 'U-ADMIN': emptyData(t0) }, questions,
    modalities: [
      { id: 'OFICIAL', name: 'RM2 Oficial', description: 'Oficial da Reserva de 2ª Classe — nível superior.', active: true, questions: 0, users: 0 },
      { id: 'PRACA', name: 'RM2 Praça', description: 'Praça da Reserva de 2ª Classe — níveis fundamental e médio.', active: true, questions: 0, users: 0 },
    ],
    imports: structuredClone(IMPORTS), keys: structuredClone(ANSWER_KEYS), ai: structuredClone(AI_QUESTIONS), notices: structuredClone(NOTICES),
    radar: structuredClone(RADAR), plans: structuredClone(PLANS), crowd,
    audit: [
      { id: 'L-3', at: iso(t0 - 3600000), actor: 'Admin Demo', action: 'Publicou aviso no Radar', entity: 'R-1' },
      { id: 'L-2', at: iso(t0 - 5 * 3600000), actor: 'Admin Demo', action: 'Registrou gabarito definitivo', entity: 'K-2' },
      { id: 'L-1', at: iso(t0 - DAY), actor: 'Admin Demo', action: 'Importou planilha', entity: 'IMP-001' },
    ],
    reports: [
      { id: 'RP-1', questionId: 'DEMO-010', reason: 'Gabarito parece errado', details: 'Acho que "ao qual" também serve.', at: iso(t0 - 2 * DAY), user: 'Usuário demo 04', open: true },
      { id: 'RP-2', questionId: 'DEMO-019', reason: 'Enunciado confuso', details: 'Exemplo de reporte fictício.', at: iso(t0 - DAY), user: 'Usuário demo 11', open: true },
    ],
  }
}

function mkFinishedSim(id: string, at: number, p: number, r: () => number): Simulado {
  const ids = shuffle(QUESTIONS.map((q) => q.id), r).slice(0, 20)
  const answers: Record<string, Letter> = {}
  ids.forEach((qid) => { const q = QUESTIONS.find((x) => x.id === qid)!; answers[qid] = r() < p ? q.answer : (['A', 'B', 'C', 'D', 'E'] as Letter[]).find((l) => l !== q.answer)! })
  const s: Simulado = { id, config: { title: 'Simulado demo (20 questões)', count: 20, durationMin: 90, modality: 'OFICIAL' }, questionIds: ids, answers, marked: [], startedAt: iso(at), endsAt: iso(at + 90 * 60000), finishedAt: iso(at + 55 * 60000) }
  s.result = gradeSim(s, undefined)
  s.result.timeSpentSec = 55 * 60
  return s
}

function gradeSim(s: Simulado, prev?: number) {
  const byTopic: Record<string, { correct: number; total: number }> = {}
  let correct = 0, blank = 0
  for (const qid of s.questionIds) {
    const q = QUESTIONS.find((x) => x.id === qid)!
    byTopic[q.topicId] ??= { correct: 0, total: 0 }
    byTopic[q.topicId].total++
    const a = s.answers[qid]
    if (!a) blank++
    else if (a === q.answer) { correct++; byTopic[q.topicId].correct++ }
  }
  const total = s.questionIds.length
  const percent = Math.round((correct / total) * 100)
  return {
    correct, wrong: total - correct - blank, blank, total, percent,
    timeSpentSec: Math.round(((s.finishedAt ? Date.parse(s.finishedAt) : now()) - Date.parse(s.startedAt)) / 1000),
    byTopic: Object.entries(byTopic).map(([topicId, v]) => ({ topicId, ...v })),
    previousPercent: prev, pointsEarned: correct * 10 + 20,
  }
}

// ---------------------------------------------------------------- persistência
let db: DB = load()
function load(): DB {
  try { const raw = localStorage.getItem(KEY); if (raw) { const parsed = JSON.parse(raw); if (parsed.v === 1) return parsed } } catch { /* ignora */ }
  const fresh = seedDB(); try { localStorage.setItem(KEY, JSON.stringify(fresh)) } catch { /* modo privado */ }
  return fresh
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* ignora */ } }

async function call<T>(fn: () => T): Promise<T> {
  await sleep(latency + Math.random() * latency * 0.4)
  if (offline) throw new ApiError('NETWORK', 'Não foi possível conectar. Esta é uma falha simulada pelo modo demonstração (rede fora do ar).')
  const out = fn()
  save()
  return structuredClone(out)
}

function me(): User & { password: string } {
  const u = db.users.find((x) => x.id === db.current)
  if (!u) throw new ApiError('AUTH', 'Sessão expirada. Entre novamente.')
  return u
}
function data(): UserData { const u = me(); db.data[u.id] ??= emptyData(Date.parse(u.createdAt)); return db.data[u.id] }
const publicUser = (u: User & { password?: string }): User => { const { password: _p, ...rest } = u; return rest }
const published = () => db.questions.filter((q) => q.status === 'PUBLICADA' && !q.annulled)
const qById = (id: string) => db.questions.find((q) => q.id === id)
const strip = (q: AdminQuestionRow): Question => { const { status: _s, reports: _r, updatedAt: _u, ...rest } = q; return rest }

function audit(action: string, entity: string) { db.audit.unshift({ id: uid('L'), at: iso(), actor: me().name, action, entity }) }

// ---------------------------------------------------------------- assinatura
function refreshSub(d: UserData) {
  const s = d.sub
  if (s.status === 'TRIAL' && s.trialEndsAt && Date.parse(s.trialEndsAt) < now()) s.status = 'TRIAL_EXPIRED'
  if ((s.status === 'ACTIVE' || s.status === 'CANCELED') && s.currentPeriodEnd && Date.parse(s.currentPeriodEnd) < now()) s.status = s.status === 'CANCELED' ? 'EXPIRED' : 'PAST_DUE'
}
const ACCESS: SubscriptionStatus[] = ['TRIAL', 'ACTIVE', 'PAST_DUE', 'CANCELED']
function requireAccess() {
  const u = me(); if (u.role === 'admin') return
  const d = data(); refreshSub(d)
  if (!ACCESS.includes(d.sub.status)) throw new ApiError('NO_ACCESS', 'Seu acesso premium não está ativo.')
}

// ---------------------------------------------------------------- estatísticas
function streakOf(attempts: Attempt[]) {
  const days = new Set(attempts.map((a) => dayKey(a.at)))
  let s = 0; let t = now()
  if (!days.has(dayKey(t))) t -= DAY // a sequência continua se treinou ontem
  while (days.has(dayKey(t))) { s++; t -= DAY }
  // melhor sequência
  const sorted = [...days].sort(); let best = 0, run = 0, prev = ''
  for (const k of sorted) { run = prev && Date.parse(k) - Date.parse(prev) <= DAY * 1.1 ? run + 1 : 1; best = Math.max(best, run); prev = k }
  return { streak: s, best }
}
function topicStats(attempts: Attempt[]): TopicStat[] {
  const m: Record<string, TopicStat> = {}
  for (const a of attempts) {
    const q = qById(a.questionId); if (!q) continue
    m[q.topicId] ??= { topicId: q.topicId, correct: 0, total: 0, avgTimeMs: 0 }
    const s = m[q.topicId]; s.avgTimeMs = (s.avgTimeMs * s.total + a.timeMs) / (s.total + 1); s.total++; if (a.correct) s.correct++
  }
  return Object.values(m)
}
function pointsOf(d: UserData) {
  const fromAttempts = d.attempts.reduce((s, a) => s + (a.correct ? 10 : 2), 0)
  const fromSims = d.simulados.filter((s) => s.result).reduce((s, x) => s + (x.result!.pointsEarned || 0), 0)
  const fromChallenges = Object.values(d.claimed).reduce((a, b) => a + b, 0)
  return fromAttempts + fromSims + fromChallenges + d.bonus
}
const levelOf = (p: number) => [...LEVELS].reverse().find((l) => p >= l.min)!
const nextLevelOf = (p: number) => LEVELS.find((l) => l.min > p)

function challengesOf(d: UserData, u: User): Challenge[] {
  const today = dayKey(now()), wk = weekKey(now())
  const todays = d.attempts.filter((a) => dayKey(a.at) === today)
  const weeks = d.attempts.filter((a) => weekKey(Date.parse(a.at)) === wk)
  const topicsWeek = new Set(weeks.map((a) => qById(a.questionId)?.topicId)).size
  const simsWeek = d.simulados.filter((s) => s.finishedAt && weekKey(Date.parse(s.finishedAt)) === wk).length
  const reviewsToday = todays.filter((a) => a.mode === 'REVISAO').length
  const { streak } = streakOf(d.attempts)
  const list: Omit<Challenge, 'done'>[] = [
    { id: `meta:${today}`, title: 'Meta do dia', description: `Responda ${u.dailyGoal} questões hoje.`, period: 'DIÁRIO', target: u.dailyGoal, progress: todays.length, reward: 30 },
    { id: `precisao:${today}`, title: 'Mira certeira', description: 'Acerte 8 questões hoje.', period: 'DIÁRIO', target: 8, progress: todays.filter((a) => a.correct).length, reward: 20 },
    { id: `revisao:${today}`, title: 'Revisão do dia', description: 'Responda 3 questões da revisão inteligente.', period: 'DIÁRIO', target: 3, progress: reviewsToday, reward: 15 },
    { id: `simulado:${wk}`, title: 'Simulado da semana', description: 'Conclua 1 simulado nesta semana.', period: 'SEMANAL', target: 1, progress: simsWeek, reward: 50 },
    { id: `sequencia:${wk}`, title: '5 dias em rota', description: 'Treine 5 dias seguidos.', period: 'SEMANAL', target: 5, progress: streak, reward: 40 },
    { id: `cobertura:${wk}`, title: 'Cobertura', description: 'Treine 5 assuntos diferentes nesta semana.', period: 'SEMANAL', target: 5, progress: topicsWeek, reward: 30 },
  ]
  return list.map((c) => ({ ...c, progress: Math.min(c.progress, c.target), done: c.progress >= c.target }))
}
function checkRewards(d: UserData, u: User) {
  const done: Challenge[] = []
  for (const c of challengesOf(d, u)) if (c.done && !(c.id in d.claimed)) { d.claimed[c.id] = c.reward; done.push(c) }
  const newly = []
  const total = d.attempts.length
  let combo = 0, bestCombo = 0; for (const a of d.attempts) { combo = a.correct ? combo + 1 : 0; bestCombo = Math.max(bestCombo, combo) }
  const tests: Record<string, boolean> = {
    first: total >= 1, combo10: bestCombo >= 10, q100: total >= 100, sim1: d.simulados.some((s) => s.result),
    sim80: d.simulados.some((s) => (s.result?.percent ?? 0) >= 80), streak7: streakOf(d.attempts).streak >= 7,
    topics8: new Set(d.attempts.map((a) => qById(a.questionId)?.topicId)).size >= 8, review10: d.attempts.filter((a) => a.mode === 'REVISAO').length >= 10,
  }
  for (const a of ACHIEVEMENTS) if (tests[a.id] && !d.unlocked[a.id]) { d.unlocked[a.id] = iso(); newly.push({ ...a, unlockedAt: d.unlocked[a.id] }) }
  return { done, newly }
}

function pickQuestions(f: TrainingFilters, d: UserData, mode: string): string[] {
  let pool = published()
  const u = me()
  if (mode === 'ERRADAS') { const wrong = new Set(d.attempts.filter((a) => !a.correct).map((a) => a.questionId)); pool = pool.filter((q) => wrong.has(q.id)) }
  if (mode === 'FAVORITAS') pool = pool.filter((q) => d.favorites.includes(q.id))
  if (mode === 'REVISAO') { const due = new Set(d.review.filter((r) => Date.parse(r.dueAt) <= now()).map((r) => r.questionId)); pool = pool.filter((q) => due.has(q.id)) }
  if (mode === 'MODALIDADE' && u.modality) pool = pool.filter((q) => q.formatLike === u.modality)
  if (f.topicIds?.length) pool = pool.filter((q) => f.topicIds!.includes(q.topicId))
  if (f.origins?.length) pool = pool.filter((q) => f.origins!.includes(q.origin))
  if (f.difficulty?.length) pool = pool.filter((q) => f.difficulty!.includes(q.difficulty))
  if (f.onlyUnseen) { const seen = new Set(d.attempts.map((a) => a.questionId)); pool = pool.filter((q) => !seen.has(q.id)) }
  return shuffle(pool.map((q) => q.id)).slice(0, f.count)
}

function scheduleReview(d: UserData, qid: string, correct: boolean, inReview: boolean) {
  const steps = [0, 1, 3, 7, 15]
  const item = d.review.find((r) => r.questionId === qid)
  if (!correct) {
    if (item) { item.box = 1; item.dueAt = iso(); item.lastResult = false }
    else d.review.push({ questionId: qid, box: 1, dueAt: iso(), lastResult: false })
  } else if (item && inReview) {
    item.box = Math.min(item.box + 1, 5); item.lastResult = true
    if (item.box >= 5) d.review = d.review.filter((r) => r !== item)
    else item.dueAt = iso(now() + steps[item.box] * DAY)
  }
}

// ============================================================================
export const demoApi: DataApi = {
  // ---------------------------------------------------------------- auth
  getSession: () => call(() => { const u = db.users.find((x) => x.id === db.current); return u ? publicUser(u) : null }),
  signIn: (email, password) => call(() => {
    const u = db.users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase())
    if (!u || u.password !== password) throw new ApiError('INVALID', 'E-mail ou senha incorretos.')
    db.current = u.id; return publicUser(u)
  }),
  signUp: ({ name, email, password, acceptTerms }) => call(() => {
    if (!acceptTerms) throw new ApiError('TERMS', 'É preciso aceitar os termos de uso e a política de privacidade.')
    if (db.users.some((x) => x.email.toLowerCase() === email.trim().toLowerCase())) throw new ApiError('EXISTS', 'Já existe uma conta com este e-mail.')
    const u = { id: uid('U'), name: name.trim(), email: email.trim(), password, role: 'candidate' as const, dailyGoal: 20, onboarded: false, createdAt: iso() }
    db.users.push(u); db.data[u.id] = emptyData(now()); db.current = u.id
    return publicUser(u)
  }),
  requestPasswordReset: (email) => call(() => { if (!/.+@.+\..+/.test(email)) throw new ApiError('EMAIL', 'Informe um e-mail válido.') }),
  signOut: () => call(() => { db.current = null }),
  updateProfile: (patch) => call(() => { const u = me(); Object.assign(u, patch); return publicUser(u) }),
  completeOnboarding: (input) => call(() => { const u = me(); Object.assign(u, input, { onboarded: true }); return publicUser(u) }),
  deleteAccount: () => call(() => { const u = me(); db.users = db.users.filter((x) => x.id !== u.id); delete db.data[u.id]; db.current = null }),

  // ---------------------------------------------------------------- catálogo
  listTopics: () => call(() => {
    const st = topicStats(data().attempts)
    return TOPICS.map((t) => {
      const s = st.find((x) => x.topicId === t.id)
      return { ...t, available: published().filter((q) => q.topicId === t.id).length, answered: s?.total ?? 0, accuracy: s ? Math.round((s.correct / s.total) * 100) : null }
    })
  }),
  getQuestion: (id) => call(() => {
    const q = qById(id); if (!q) throw new ApiError('NOT_FOUND', 'Questão não encontrada.')
    return { ...strip(q), passage: q.passageId ? PASSAGES.find((p) => p.id === q.passageId) : undefined }
  }),
  countAvailable: (f) => call(() => pickQuestions({ ...f, count: 9999 }, data(), 'PERSONALIZADO').length),

  // ---------------------------------------------------------------- treino
  startTraining: (mode, filters, title) => call(() => {
    requireAccess()
    const d = data()
    const ids = pickQuestions(filters, d, mode)
    if (!ids.length) throw new ApiError('EMPTY', 'Nenhuma questão disponível com esses filtros.')
    const s: TrainingSession = { id: uid('S'), mode, title, questionIds: ids, answers: {}, startedAt: iso(), pointsEarned: 0 }
    d.sessions.unshift(s); return s
  }),
  getTraining: (id) => call(() => { const s = data().sessions.find((x) => x.id === id); if (!s) throw new ApiError('NOT_FOUND', 'Sessão não encontrada.'); return s }),
  answer: (sessionId, questionId, chosen, timeMs) => call(() => {
    requireAccess()
    const d = data(), u = me()
    const s = d.sessions.find((x) => x.id === sessionId); const q = qById(questionId)
    if (!s || !q) throw new ApiError('NOT_FOUND', 'Sessão ou questão não encontrada.')
    if (s.answers[questionId]) throw new ApiError('DUP', 'Questão já respondida nesta sessão.')
    const correct = chosen === q.answer
    const before = levelOf(pointsOf(d))
    s.answers[questionId] = { chosen, correct, timeMs }
    d.attempts.push({ id: uid('A'), questionId, sessionId, chosen, correct, timeMs, at: iso(), mode: s.mode })
    scheduleReview(d, questionId, correct, s.mode === 'REVISAO')
    const pts = correct ? 10 : 2
    s.pointsEarned += pts
    const { done, newly } = checkRewards(d, u)
    const after = levelOf(pointsOf(d))
    return { correct, answer: q.answer, pointsEarned: pts, newAchievements: newly, completedChallenges: done, levelUp: after.n > before.n ? after : undefined }
  }),
  finishTraining: (id) => call(() => { const s = data().sessions.find((x) => x.id === id)!; s.finishedAt ??= iso(); return s }),
  listTrainingHistory: () => call(() => data().sessions.filter((s) => s.finishedAt).slice(0, 20)),

  // ---------------------------------------------------------------- erros/favoritos/revisão
  toggleFavorite: (qid) => call(() => { const d = data(); const has = d.favorites.includes(qid); d.favorites = has ? d.favorites.filter((x) => x !== qid) : [...d.favorites, qid]; return !has }),
  isFavorite: (qid) => call(() => data().favorites.includes(qid)),
  listFavorites: () => call(() => data().favorites.map((id) => qById(id)).filter(Boolean).map((q) => strip(q!))),
  listWrong: () => call(() => {
    const m: Record<string, { times: number; lastAt: string; lastChosen: Letter }> = {}
    for (const a of data().attempts) if (!a.correct) m[a.questionId] = { times: (m[a.questionId]?.times ?? 0) + 1, lastAt: a.at, lastChosen: a.chosen }
    return Object.entries(m).map(([id, v]) => ({ question: strip(qById(id)!), ...v })).sort((a, b) => b.lastAt.localeCompare(a.lastAt))
  }),
  listReview: () => call(() => data().review.map((item) => ({ item, question: strip(qById(item.questionId)!), due: Date.parse(item.dueAt) <= now() })).sort((a, b) => a.item.dueAt.localeCompare(b.item.dueAt))),
  reportProblem: (qid, reason, details) => call(() => { db.reports.unshift({ id: uid('RP'), questionId: qid, reason, details, at: iso(), user: me().name, open: true }); const q = qById(qid); if (q) q.reports++ }),

  // ---------------------------------------------------------------- gamificação
  getGamification: () => call(() => {
    const d = data(), u = me(); const p = pointsOf(d); const { streak, best } = streakOf(d.attempts)
    const week = Array.from({ length: 7 }, (_, i) => { const t = now() - (6 - i) * DAY; const n = d.attempts.filter((a) => dayKey(a.at) === dayKey(t)).length; return { day: new Date(t).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''), answered: n, goalMet: n >= u.dailyGoal } })
    return { points: p, level: levelOf(p), nextLevel: nextLevelOf(p), streak, bestStreak: best, challenges: challengesOf(d, u), achievements: ACHIEVEMENTS.map((a) => ({ ...a, unlockedAt: d.unlocked[a.id] })), levels: LEVELS, week }
  }),

  // ---------------------------------------------------------------- simulados
  listSimulados: () => call(() => data().simulados),
  startSimulado: (config) => call(() => {
    requireAccess()
    const d = data()
    let pool = published()
    if (config.topicIds?.length) pool = pool.filter((q) => config.topicIds!.includes(q.topicId))
    if (config.origins?.length) pool = pool.filter((q) => config.origins!.includes(q.origin))
    const ids = shuffle(pool.map((q) => q.id)).slice(0, config.count)
    if (ids.length < 3) throw new ApiError('EMPTY', 'Questões insuficientes para montar o simulado com esses filtros.')
    const s: Simulado = { id: uid('SIM'), config: { ...config, count: ids.length }, questionIds: ids, answers: {}, marked: [], startedAt: iso(), endsAt: iso(now() + config.durationMin * 60000) }
    d.simulados.unshift(s); return s
  }),
  getSimulado: (id) => call(() => { const s = data().simulados.find((x) => x.id === id); if (!s) throw new ApiError('NOT_FOUND', 'Simulado não encontrado.'); return s }),
  saveSimuladoAnswer: (id, qid, letter) => call(() => { const s = data().simulados.find((x) => x.id === id)!; if (s.finishedAt) throw new ApiError('CLOSED', 'Simulado encerrado.'); if (letter) s.answers[qid] = letter; else delete s.answers[qid] }),
  toggleSimuladoMark: (id, qid) => call(() => { const s = data().simulados.find((x) => x.id === id)!; s.marked = s.marked.includes(qid) ? s.marked.filter((x) => x !== qid) : [...s.marked, qid]; return s.marked }),
  finishSimulado: (id) => call(() => {
    const d = data(), u = me(); const s = d.simulados.find((x) => x.id === id)!
    if (!s.finishedAt) {
      s.finishedAt = iso(Math.min(now(), Date.parse(s.endsAt)))
      const prev = d.simulados.find((x) => x.id !== id && x.result)?.result?.percent
      s.result = gradeSim(s, prev)
      for (const qid of s.questionIds) { const q = qById(qid)!; const a = s.answers[qid]; if (a && a !== q.answer) scheduleReview(d, qid, false, false) }
      checkRewards(d, u)
    }
    return s
  }),

  // ---------------------------------------------------------------- painéis
  getDashboard: () => call(() => {
    const d = data(), u = me(); refreshSub(d)
    const today = dayKey(now()); const todays = d.attempts.filter((a) => dayKey(a.at) === today)
    const p = pointsOf(d); const st = topicStats(d.attempts)
    const weak = st.filter((s) => s.total >= 3).sort((a, b) => a.correct / a.total - b.correct / b.total).slice(0, 3)
    const rec = weak.length
      ? { title: `Reforço em ${TOPICS.find((t) => t.id === weak[0].topicId)?.short}`, reason: `Seu acerto neste assunto está em ${Math.round((weak[0].correct / weak[0].total) * 100)}%, o mais baixo entre os assuntos com pelo menos 3 respostas.`, topicIds: [weak[0].topicId] }
      : { title: 'Treino de reconhecimento', reason: 'Ainda não há respostas suficientes para identificar pontos fracos. Comece por um treino misto.', topicIds: [] }
    return {
      user: publicUser(u), todayAnswered: todays.length, todayCorrect: todays.filter((a) => a.correct).length, totalAnswered: d.attempts.length,
      accuracy: d.attempts.length ? Math.round((d.attempts.filter((a) => a.correct).length / d.attempts.length) * 100) : 0,
      streak: streakOf(d.attempts).streak, points: p, level: levelOf(p), nextLevel: nextLevelOf(p),
      reviewsDue: d.review.filter((r) => Date.parse(r.dueAt) <= now()).length,
      wrongCount: new Set(d.attempts.filter((a) => !a.correct).map((a) => a.questionId)).size,
      weak, recommendation: rec, notices: db.radar.filter((r) => r.published).slice(0, 2), challenges: challengesOf(d, u).filter((c) => c.period === 'DIÁRIO'),
    }
  }),
  getPerformance: () => call(() => {
    const d = data(); const at = d.attempts
    const byOrigin: Record<string, { correct: number; total: number }> = {}
    for (const a of at) { const o = qById(a.questionId)?.origin ?? 'DEMO'; byOrigin[o] ??= { correct: 0, total: 0 }; byOrigin[o].total++; if (a.correct) byOrigin[o].correct++ }
    const bucket = (from: number, to: number) => { const xs = at.filter((a) => { const t = Date.parse(a.at); return t >= from && t < to }); return { total: xs.length, accuracy: xs.length ? Math.round((xs.filter((a) => a.correct).length / xs.length) * 100) : 0 } }
    const wk0 = Date.parse(weekKey(now()))
    const weekly = Array.from({ length: 6 }, (_, i) => { const from = wk0 - (5 - i) * 7 * DAY; return { label: new Date(from).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }), ...bucket(from, from + 7 * DAY) } })
    const monthly = Array.from({ length: 4 }, (_, i) => { const dt = new Date(); dt.setDate(1); dt.setHours(0, 0, 0, 0); dt.setMonth(dt.getMonth() - (3 - i)); const from = dt.getTime(); const end = new Date(dt); end.setMonth(end.getMonth() + 1); return { label: dt.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''), ...bucket(from, end.getTime()) } })
    return {
      totalAnswered: at.length, accuracy: at.length ? Math.round((at.filter((a) => a.correct).length / at.length) * 100) : 0,
      avgTimeMs: at.length ? at.reduce((s, a) => s + a.timeMs, 0) / at.length : 0,
      byTopic: topicStats(at), byOrigin: Object.entries(byOrigin).map(([origin, v]) => ({ origin: origin as Origin, ...v })), weekly, monthly,
      simulados: d.simulados.filter((s) => s.result).map((s) => ({ id: s.id, title: s.config.title, date: s.finishedAt!, percent: s.result!.percent })).reverse(),
    }
  }),

  // ---------------------------------------------------------------- assinatura
  getBilling: () => call(() => {
    const d = data(); refreshSub(d)
    return { subscription: d.sub, plans: db.plans.filter((p) => p.active), payments: d.payments, hasAccess: ACCESS.includes(d.sub.status) || me().role === 'admin', trialMsLeft: d.sub.status === 'TRIAL' && d.sub.trialEndsAt ? Math.max(0, Date.parse(d.sub.trialEndsAt) - now()) : null }
  }),
  startCheckout: (planId, method, card) => call(() => {
    const d = data(); const plan = db.plans.find((p) => p.id === planId)
    if (!plan) throw new ApiError('PLAN', 'Plano não encontrado.')
    if (method === 'CARD' && card && card.number.replace(/\D/g, '').endsWith('0000')) throw new ApiError('DECLINED', 'Pagamento recusado pela operadora (cartão de teste terminado em 0000).')
    const pay: Payment = { id: uid('PAY'), date: iso(), amount: plan.price, method, status: 'PENDENTE', description: `${plan.name} — 1 mês` }
    d.payments.unshift(pay); d.sub = { ...d.sub, status: d.sub.status === 'ACTIVE' ? 'ACTIVE' : 'PENDING', planId, paymentMethod: method, pendingPaymentId: pay.id }
    return { paymentId: pay.id, pixCode: method === 'PIX' ? '00020126DEMO-PIX-COPIA-E-COLA-SEM-VALOR-' + pay.id : undefined }
  }),
  simulateWebhook: (paymentId, outcome) => call(() => {
    const d = data(); const pay = d.payments.find((p) => p.id === paymentId)
    if (!pay) throw new ApiError('NOT_FOUND', 'Pagamento não encontrado.')
    if (pay.status !== 'PENDENTE') return d.sub // idempotência: evento repetido não muda nada
    if (outcome === 'PAID') { pay.status = 'PAGO'; d.sub = { status: 'ACTIVE', planId: d.sub.planId, paymentMethod: pay.method, currentPeriodEnd: iso(now() + 30 * DAY) } }
    else { pay.status = 'FALHOU'; d.sub = { ...d.sub, status: d.sub.currentPeriodEnd ? 'PAST_DUE' : (d.sub.trialEndsAt && Date.parse(d.sub.trialEndsAt) > now() ? 'TRIAL' : 'TRIAL_EXPIRED'), pendingPaymentId: undefined } }
    return d.sub
  }),
  cancelSubscription: () => call(() => { const d = data(); if (d.sub.status !== 'ACTIVE') throw new ApiError('STATE', 'Só é possível cancelar uma assinatura ativa.'); d.sub.status = 'CANCELED'; return d.sub }),
  reactivate: () => call(() => { const d = data(); if (d.sub.status === 'CANCELED') d.sub.status = 'ACTIVE'; return d.sub }),

  listPlans: () => call(() => db.plans.filter((p) => p.active)),
  listRadar: () => call(() => db.radar.filter((r) => r.published).sort((a, b) => b.date.localeCompare(a.date))),

  // ============================================================== admin
  admin: {
    kpis: () => call(() => {
      const c = db.crowd; const trials = c.filter((x) => x.status === 'TRIAL').length; const active = c.filter((x) => x.status === 'ACTIVE').length
      const ended = c.filter((x) => x.status !== 'TRIAL').length
      return {
        users: c.length, trials, active, conversion: ended ? Math.round((active / ended) * 100) : 0, mrr: active * 19.9,
        answersToday: 412, reportsOpen: db.reports.filter((r) => r.open).length, aiPending: db.ai.filter((a) => a.status === 'AGUARDANDO_REVISAO').length,
        series: Array.from({ length: 8 }, (_, i) => ({ label: `S${i + 1}`, signups: 6 + ((i * 7) % 9) + i, conversions: 2 + ((i * 3) % 4) + Math.floor(i / 2) })),
      }
    }),
    audit: () => call(() => db.audit.slice(0, 30)),
    users: (q) => call(() => db.crowd.filter((u) => (!q?.search || (u.name + u.email).toLowerCase().includes(q.search.toLowerCase())) && (!q?.status || q.status === 'ALL' || u.status === q.status))),
    grantAccess: (userId, days, reason) => call(() => {
      if (!reason.trim()) throw new ApiError('REASON', 'Informe o motivo. Acesso manual é sempre registrado na auditoria.')
      const u = db.crowd.find((x) => x.id === userId); if (u) u.status = 'ACTIVE'; audit(`Concedeu acesso manual por ${days} dias — motivo: ${reason}`, userId)
    }),
    modalities: () => call(() => db.modalities.map((m) => ({ ...m, questions: published().filter((q) => q.modalities.includes(m.id)).length, users: db.crowd.filter((u) => u.modality === m.id).length }))),
    updateModality: (id, patch) => call(() => { const m = db.modalities.find((x) => x.id === id)!; Object.assign(m, patch); audit('Alterou modalidade', id) }),
    questions: (q) => call(() => db.questions.filter((x) => (!q?.search || (x.id + x.stem).toLowerCase().includes(q.search.toLowerCase())) && (!q?.status || q.status === 'ALL' || x.status === q.status) && (!q?.origin || q.origin === 'ALL' || x.origin === q.origin) && (!q?.topicId || q.topicId === 'ALL' || x.topicId === q.topicId))),
    saveQuestion: (row) => call(() => {
      if (!row.stem.trim()) throw new ApiError('VALID', 'O enunciado não pode ficar vazio.')
      if (Object.values(row.options).some((o) => !o.trim())) throw new ApiError('VALID', 'Preencha as cinco alternativas.')
      const i = db.questions.findIndex((x) => x.id === row.id); row.updatedAt = iso()
      if (i >= 0) db.questions[i] = row; else db.questions.unshift(row)
      audit(i >= 0 ? 'Editou questão (gerou revisão)' : 'Criou questão', row.id)
    }),
    setQuestionStatus: (id, status) => call(() => { const q = qById(id)!; q.status = status; q.annulled = status === 'ANULADA'; audit(`Mudou status para ${status}`, id) }),
    imports: () => call(() => db.imports),
    previewImport: (fileName) => call(() => {
      const job: ImportJob = { id: uid('IMP'), fileName, examId: 'PRV-DEMO-B', date: iso(), rows: 12, ok: 10, status: 'PRÉ-VISUALIZAÇÃO', errors: [
        { row: 5, field: 'GABARITO_DEFINITIVO', message: 'Valor "F" fora do vocabulário (A–E ou Anulada).' },
        { row: 9, field: 'ALT_E_ORIGINAL', message: 'Campo obrigatório vazio. Use PENDENTE se a informação não existe.' },
      ] }
      db.imports.unshift(job); return job
    }),
    confirmImport: (jobId) => call(() => {
      const j = db.imports.find((x) => x.id === jobId)!; j.status = j.errors.length ? 'COM ERROS' : 'IMPORTADO'
      for (let i = 1; i <= 2; i++) db.questions.unshift({ id: `DEMO-${jobId}-${i}`, origin: 'DEMO', source: 'Importação de demonstração', modalities: ['OFICIAL'], topicId: 'POR-07', difficulty: 2, stem: `[Importado de ${j.fileName}] Enunciado fictício ${i}.`, options: { A: 'Alternativa A', B: 'Alternativa B', C: 'Alternativa C', D: 'Alternativa D', E: 'Alternativa E' }, answer: 'A', explanation: 'Pendente.', status: 'EXTRAIDA', reports: 0, updatedAt: iso() })
      audit(`Importou ${j.ok} linhas válidas; ${j.errors.length} com erro ficaram fora`, j.id); return j
    }),
    answerKeys: () => call(() => db.keys),
    addAnswerKey: (k) => call(() => { db.keys.push({ ...k, id: uid('K') }); audit(`Registrou gabarito ${k.type.toLowerCase()}`, k.examId) }),
    classificationQueue: () => call(() => db.questions.filter((q) => q.status === 'EXTRAIDA' || q.status === 'EM_REVISAO').map((q) => ({ ...q, suggestion: { topicId: q.topicId, confidence: q.status === 'EM_REVISAO' ? 0.48 : 0.86 } }))),
    classify: (id, topicId, needsReview) => call(() => { const q = qById(id)!; if (topicId) q.topicId = topicId; q.status = needsReview ? 'EM_REVISAO' : 'CLASSIFICADA'; audit(needsReview ? 'Marcou classificação como revisão necessária' : 'Classificou questão', id) }),
    aiQuestions: () => call(() => db.ai),
    reviewAi: (id, decision) => call(() => {
      const a = db.ai.find((x) => x.id === id)!; a.status = decision
      if (decision === 'APROVADA') db.questions.unshift({ id: a.id, origin: 'IA_INEDITA', source: 'Questão inédita — elaborada com apoio de IA e revisada pela equipe (demonstração)', modalities: ['OFICIAL', 'PRACA'], topicId: a.topicId, difficulty: a.difficulty, stem: a.stem, options: a.options, answer: a.answer, explanation: a.rationale, status: 'PUBLICADA', reports: 0, updatedAt: iso() })
      audit(decision === 'APROVADA' ? 'Aprovou questão de IA' : 'Rejeitou questão de IA', id)
    }),
    generateAiBatch: (input) => call(() => {
      const made: AiQuestion[] = Array.from({ length: Math.min(input.count, 5) }, (_, i) => ({ id: `Q-IA-${String(db.ai.length + i + 1).padStart(6, '0')}`, topicId: input.topicId, difficulty: input.difficulty as 1 | 2 | 3, stem: `[Lote de demonstração] Questão gerada ${i + 1} — o conteúdo real virá da API de IA no backend.`, options: { A: 'Alternativa A', B: 'Alternativa B', C: 'Alternativa C', D: 'Alternativa D', E: 'Alternativa E' }, answer: 'B', rationale: 'Justificativa gerada (exemplo).', rubric: { Ambiguidade: 4 + (i % 2), Gramática: 5, Coerência: 4, Programa: 4, Distratores: 3 + (i % 3), Dificuldade: 4 }, blindSolve: i === 1 ? ['B', 'D', 'B'] : ['B', 'B', 'B'], similarity: 0.15 + i * 0.12, status: 'AGUARDANDO_REVISAO', createdAt: iso(), model: 'modelo-gerador (demo)' }))
      db.ai.unshift(...made); audit(`Gerou lote de ${made.length} questões (demonstração)`, input.topicId); return made
    }),
    notices: () => call(() => db.notices),
    addNoticeVersion: (id, v) => call(() => { const n = db.notices.find((x) => x.id === id)!; n.versions.unshift({ id: uid('V'), ...v }); audit('Adicionou versão de edital', id) }),
    setNoticeStatus: (id, status) => call(() => { const n = db.notices.find((x) => x.id === id)!; n.status = status; audit(`Marcou edital como ${status}`, id) }),
    radar: () => call(() => [...db.radar].sort((a, b) => b.date.localeCompare(a.date))),
    saveRadar: (p) => call(() => {
      if (!p.source.trim() || !p.process.trim() || !p.date) throw new ApiError('VALID', 'Fonte, data e processo seletivo são obrigatórios.')
      if (p.id) Object.assign(db.radar.find((x) => x.id === p.id)!, p); else db.radar.unshift({ ...p, id: uid('R') })
      audit(p.published ? 'Publicou aviso no Radar' : 'Salvou rascunho no Radar', p.id ?? 'novo')
    }),
    reports: () => call(() => ({
      answersByTopic: TOPICS.map((t, i) => ({ topicId: t.id, total: published().filter((q) => q.topicId === t.id).length ? 120 + ((i * 53) % 300) : 0, accuracy: 45 + ((i * 17) % 45) })).filter((x) => x.total),
      reportsByReason: [{ reason: 'Gabarito parece errado', n: 7 }, { reason: 'Enunciado confuso', n: 4 }, { reason: 'Erro de digitação', n: 3 }, { reason: 'Outro', n: 1 }],
      funnel: [{ stage: 'Cadastros', n: 36 }, { stage: 'Concluíram onboarding', n: 31 }, { stage: 'Responderam 10+ questões', n: 24 }, { stage: 'Assinaram', n: 13 }],
      openReports: db.reports.filter((r) => r.open),
    })),
    resolveReport: (id) => call(() => { const r = db.reports.find((x) => x.id === id)!; r.open = false; audit('Resolveu reporte', id) }),
    plans: () => call(() => db.plans),
    savePlan: (p) => call(() => { if (p.price <= 0) throw new ApiError('VALID', 'O preço deve ser maior que zero.'); const i = db.plans.findIndex((x) => x.id === p.id); if (i >= 0) db.plans[i] = p; else db.plans.push(p); audit('Alterou plano', p.id) }),
  },

  // ============================================================== demo
  demo: {
    reset: async () => { db = seedDB(); save() },
    setOffline: (on) => { offline = on },
    getOffline: () => offline,
    setLatency: (ms) => { latency = ms },
    getLatency: () => latency,
    expireTrial: () => call(() => { const d = data(); d.sub = { status: 'TRIAL_EXPIRED', trialEndsAt: iso(now() - 1000) } }),
    setSubscriptionStatus: (s) => call(() => { const d = data(); d.sub = { ...d.sub, status: s, currentPeriodEnd: s === 'ACTIVE' || s === 'CANCELED' || s === 'PAST_DUE' ? iso(now() + 20 * DAY) : d.sub.currentPeriodEnd, trialEndsAt: s === 'TRIAL' ? iso(now() + 30 * 3600000) : d.sub.trialEndsAt } }),
    quickLogin: (role) => call(() => {
      if (role === 'new') {
        const u = { id: uid('U'), name: 'Novo Candidato', email: `novo${Math.floor(Math.random() * 9999)}@exemplo.demo`, password: 'demo1234', role: 'candidate' as const, dailyGoal: 20, onboarded: false, createdAt: iso() }
        db.users.push(u); db.data[u.id] = emptyData(now()); db.current = u.id; return publicUser(u)
      }
      const u = db.users.find((x) => x.id === (role === 'admin' ? 'U-ADMIN' : 'U-DEMO'))!; db.current = u.id; return publicUser(u)
    }),
  },
}

export type { Modality }
