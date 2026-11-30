import type {
  AdminKpis, AdminQuestionRow, AdminUserRow, AiQuestion, AnswerKey, AnswerResult, AuditEntry, Achievement, Challenge,
  Dashboard, ImportJob, Letter, Level, Modality, ModalityRow, NoticeDoc, Origin, Passage, Payment, Performance, Plan,
  Question, RadarPost, ReviewItem, Simulado, SimuladoConfig, Subscription, SubscriptionStatus, Topic, TrainingFilters,
  TrainingMode, TrainingSession, User,
} from './types'

/**
 * CONTRATO DE DADOS DA INTERFACE
 * ------------------------------------------------------------
 * Toda tela fala apenas com este contrato. Hoje ele é implementado por `demoApi`
 * (dados fictícios em localStorage). A implementação definitiva (ex.: Supabase/Postgres
 * ou uma API própria) só precisa cumprir esta mesma interface — nenhuma tela muda.
 */
export interface DataApi {
  // Autenticação e perfil
  getSession(): Promise<User | null>
  signIn(email: string, password: string): Promise<User>
  signUp(input: { name: string; email: string; password: string; acceptTerms: boolean }): Promise<User>
  requestPasswordReset(email: string): Promise<void>
  signOut(): Promise<void>
  updateProfile(patch: Partial<Pick<User, 'name' | 'modality' | 'district' | 'dailyGoal'>>): Promise<User>
  completeOnboarding(input: { modality: Modality; district: string; dailyGoal: number }): Promise<User>
  deleteAccount(): Promise<void>

  // Catálogo
  listTopics(): Promise<(Topic & { available: number; answered: number; accuracy: number | null })[]>
  getQuestion(id: string): Promise<Question & { passage?: Passage }>
  countAvailable(filters: TrainingFilters): Promise<number>

  // Treino
  startTraining(mode: TrainingMode, filters: TrainingFilters, title: string): Promise<TrainingSession>
  getTraining(id: string): Promise<TrainingSession>
  answer(sessionId: string, questionId: string, chosen: Letter, timeMs: number): Promise<AnswerResult>
  finishTraining(id: string): Promise<TrainingSession>
  listTrainingHistory(): Promise<TrainingSession[]>

  // Caderno de erros, favoritos, revisão, reportes
  toggleFavorite(questionId: string): Promise<boolean>
  isFavorite(questionId: string): Promise<boolean>
  listFavorites(): Promise<Question[]>
  listWrong(): Promise<{ question: Question; times: number; lastAt: string; lastChosen: Letter }[]>
  listReview(): Promise<{ item: ReviewItem; question: Question; due: boolean }[]>
  reportProblem(questionId: string, reason: string, details: string): Promise<void>

  // Gamificação
  getGamification(): Promise<{ points: number; level: Level; nextLevel?: Level; streak: number; bestStreak: number; challenges: Challenge[]; achievements: Achievement[]; levels: Level[]; week: { day: string; answered: number; goalMet: boolean }[] }>

  // Simulados
  listSimulados(): Promise<Simulado[]>
  startSimulado(config: SimuladoConfig): Promise<Simulado>
  getSimulado(id: string): Promise<Simulado>
  saveSimuladoAnswer(id: string, questionId: string, letter: Letter | null): Promise<void>
  toggleSimuladoMark(id: string, questionId: string): Promise<string[]>
  finishSimulado(id: string): Promise<Simulado>

  // Painéis
  getDashboard(): Promise<Dashboard>
  getPerformance(): Promise<Performance>

  // Assinatura
  getBilling(): Promise<{ subscription: Subscription; plans: Plan[]; payments: Payment[]; hasAccess: boolean; trialMsLeft: number | null }>
  startCheckout(planId: string, method: 'PIX' | 'CARD', card?: { number: string; name: string }): Promise<{ paymentId: string; pixCode?: string }>
  /** Em produção é o gateway que chama o backend. Aqui é um botão do modo demonstração. */
  simulateWebhook(paymentId: string, outcome: 'PAID' | 'FAILED'): Promise<Subscription>
  cancelSubscription(): Promise<Subscription>
  reactivate(): Promise<Subscription>

  // Radar e planos públicos
  listRadar(): Promise<RadarPost[]>
  listPlans(): Promise<Plan[]>

  admin: AdminApi
  demo: DemoControls
}

export interface AdminApi {
  kpis(): Promise<AdminKpis>
  audit(): Promise<AuditEntry[]>
  users(q?: { search?: string; status?: SubscriptionStatus | 'ALL' }): Promise<AdminUserRow[]>
  grantAccess(userId: string, days: number, reason: string): Promise<void>
  modalities(): Promise<ModalityRow[]>
  updateModality(id: Modality, patch: Partial<ModalityRow>): Promise<void>
  questions(q?: { search?: string; status?: string; origin?: Origin | 'ALL'; topicId?: string }): Promise<AdminQuestionRow[]>
  saveQuestion(row: AdminQuestionRow): Promise<void>
  setQuestionStatus(id: string, status: AdminQuestionRow['status']): Promise<void>
  imports(): Promise<ImportJob[]>
  previewImport(fileName: string): Promise<ImportJob>
  confirmImport(jobId: string): Promise<ImportJob>
  answerKeys(): Promise<AnswerKey[]>
  addAnswerKey(key: Omit<AnswerKey, 'id'>): Promise<void>
  classificationQueue(): Promise<(AdminQuestionRow & { suggestion: { topicId: string; confidence: number } })[]>
  classify(id: string, topicId: string | null, needsReview: boolean): Promise<void>
  aiQuestions(): Promise<AiQuestion[]>
  reviewAi(id: string, decision: 'APROVADA' | 'REJEITADA', note?: string): Promise<void>
  generateAiBatch(input: { topicId: string; difficulty: number; count: number; modality: Modality }): Promise<AiQuestion[]>
  notices(): Promise<NoticeDoc[]>
  addNoticeVersion(noticeId: string, v: { label: string; date: string; file: string; note: string }): Promise<void>
  setNoticeStatus(noticeId: string, status: NoticeDoc['status']): Promise<void>
  radar(): Promise<RadarPost[]>
  saveRadar(post: Omit<RadarPost, 'id'> & { id?: string }): Promise<void>
  reports(): Promise<{ answersByTopic: { topicId: string; total: number; accuracy: number }[]; reportsByReason: { reason: string; n: number }[]; funnel: { stage: string; n: number }[]; openReports: { id: string; questionId: string; reason: string; details: string; at: string; user: string }[] }>
  resolveReport(id: string): Promise<void>
  plans(): Promise<Plan[]>
  savePlan(plan: Plan): Promise<void>
}

export interface DemoControls {
  reset(): Promise<void>
  /** Simula a rede fora do ar: enquanto ligado, toda chamada falha. */
  setOffline(on: boolean): void
  getOffline(): boolean
  setLatency(ms: number): void
  getLatency(): number
  expireTrial(): Promise<void>
  setSubscriptionStatus(s: SubscriptionStatus): Promise<void>
  quickLogin(role: 'candidate' | 'admin' | 'new'): Promise<User>
}

export class ApiError extends Error {
  code: string
  constructor(code: string, message: string) { super(message); this.code = code }
}
