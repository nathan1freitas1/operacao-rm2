// Tipos de domínio usados pela interface.
// A interface depende SOMENTE destes tipos e do contrato `DataApi` (api.ts).
// A modelagem definitiva do banco virá depois; basta que a nova implementação devolva estes formatos.

export type Modality = 'OFICIAL' | 'PRACA'
export type Origin = 'RM2_OFICIAL' | 'RM2_PRACA' | 'OUTRO_MB' | 'IA_INEDITA' | 'DEMO'
export type Letter = 'A' | 'B' | 'C' | 'D' | 'E'
export type Difficulty = 1 | 2 | 3

export interface Topic {
  id: string // ex.: POR-12
  name: string
  short: string
  subtopics: { id: string; name: string }[]
}

export interface Question {
  id: string
  origin: Origin
  /** Para dados de demonstração: formato de prova que a questão imita (nunca é questão oficial). */
  formatLike?: Modality
  modalities: Modality[]
  topicId: string
  subtopicId?: string
  difficulty: Difficulty
  passageId?: string
  stem: string
  options: Record<Letter, string>
  answer: Letter
  explanation: string
  distractors?: Partial<Record<Letter, string>>
  tip?: string
  source: string // texto exibido no selo de origem
  year?: number
  district?: string
  annulled?: boolean
}

export interface Passage { id: string; title: string; text: string; source: string }

export interface User {
  id: string
  name: string
  email: string
  role: 'candidate' | 'admin'
  modality?: Modality
  district?: string
  dailyGoal: number
  onboarded: boolean
  createdAt: string
}

export type SubscriptionStatus =
  | 'TRIAL' | 'TRIAL_EXPIRED' | 'PENDING' | 'ACTIVE' | 'PAST_DUE' | 'SUSPENDED' | 'CANCELED' | 'EXPIRED'

export interface Subscription {
  status: SubscriptionStatus
  trialEndsAt?: string
  planId?: string
  currentPeriodEnd?: string
  paymentMethod?: 'PIX' | 'CARD'
  pendingPaymentId?: string
}

export interface Payment { id: string; date: string; amount: number; method: 'PIX' | 'CARD'; status: 'PAGO' | 'PENDENTE' | 'FALHOU' | 'ESTORNADO'; description: string }

export interface Plan { id: string; name: string; price: number; period: 'mês'; highlight?: boolean; features: string[]; active: boolean }

export interface Attempt {
  id: string
  questionId: string
  sessionId?: string
  chosen: Letter
  correct: boolean
  timeMs: number
  at: string
  mode: TrainingMode
}

export type TrainingMode = 'ASSUNTO' | 'PERSONALIZADO' | 'MISTO' | 'ERRADAS' | 'FAVORITAS' | 'DESAFIO' | 'REVISAO' | 'DIAGNOSTICO' | 'MODALIDADE' | 'INEDITAS'

export interface TrainingFilters {
  topicIds?: string[]
  origins?: Origin[]
  difficulty?: Difficulty[]
  count: number
  onlyUnseen?: boolean
}

export interface TrainingSession {
  id: string
  mode: TrainingMode
  title: string
  questionIds: string[]
  answers: Record<string, { chosen: Letter; correct: boolean; timeMs: number }>
  startedAt: string
  finishedAt?: string
  pointsEarned: number
}

export interface AnswerResult {
  correct: boolean
  answer: Letter
  pointsEarned: number
  newAchievements: Achievement[]
  completedChallenges: Challenge[]
  levelUp?: Level
}

export interface SimuladoConfig { title: string; count: number; durationMin: number; topicIds?: string[]; origins?: Origin[]; modality: Modality }

export interface Simulado {
  id: string
  config: SimuladoConfig
  questionIds: string[]
  answers: Record<string, Letter>
  marked: string[]
  startedAt: string
  endsAt: string
  finishedAt?: string
  result?: SimuladoResult
}

export interface SimuladoResult {
  correct: number
  wrong: number
  blank: number
  total: number
  percent: number
  timeSpentSec: number
  byTopic: { topicId: string; correct: number; total: number }[]
  previousPercent?: number
  pointsEarned: number
}

export interface Level { n: number; name: string; min: number }

export interface Challenge {
  id: string
  title: string
  description: string
  period: 'DIÁRIO' | 'SEMANAL'
  target: number
  progress: number
  reward: number
  done: boolean
}

export interface Achievement { id: string; title: string; description: string; icon: string; unlockedAt?: string }

export interface ReviewItem { questionId: string; box: number; dueAt: string; lastResult?: boolean }

export interface TopicStat { topicId: string; correct: number; total: number; avgTimeMs: number }

export interface Dashboard {
  user: User
  todayAnswered: number
  todayCorrect: number
  totalAnswered: number
  accuracy: number
  streak: number
  points: number
  level: Level
  nextLevel?: Level
  reviewsDue: number
  wrongCount: number
  weak: TopicStat[]
  recommendation: { title: string; reason: string; topicIds: string[] }
  notices: RadarPost[]
  challenges: Challenge[]
}

export interface Performance {
  totalAnswered: number
  accuracy: number
  avgTimeMs: number
  byTopic: TopicStat[]
  byOrigin: { origin: Origin; correct: number; total: number }[]
  weekly: { label: string; total: number; accuracy: number }[]
  monthly: { label: string; total: number; accuracy: number }[]
  simulados: { id: string; title: string; date: string; percent: number }[]
}

export interface RadarPost { id: string; title: string; body: string; date: string; source: string; process: string; kind: 'EDITAL' | 'RETIFICAÇÃO' | 'INSCRIÇÕES' | 'COMUNICADO' | 'RESULTADO' | 'CRONOGRAMA' | 'PLATAFORMA'; demo: boolean; published: boolean }

// ---------- Admin
export interface AdminKpis { users: number; trials: number; active: number; conversion: number; mrr: number; answersToday: number; reportsOpen: number; aiPending: number; series: { label: string; signups: number; conversions: number }[] }
export interface AdminUserRow { id: string; name: string; email: string; modality: Modality | '-'; status: SubscriptionStatus; createdAt: string; answered: number; lastSeen: string }
export interface ModalityRow { id: Modality; name: string; description: string; active: boolean; questions: number; users: number }
export interface AdminQuestionRow extends Question { status: 'EXTRAIDA' | 'CLASSIFICADA' | 'EM_REVISAO' | 'VALIDADA' | 'PUBLICADA' | 'ANULADA' | 'DESCARTADA'; reports: number; updatedAt: string }
export interface ImportJob { id: string; fileName: string; examId: string; date: string; rows: number; ok: number; errors: { row: number; field: string; message: string }[]; status: 'PRÉ-VISUALIZAÇÃO' | 'IMPORTADO' | 'COM ERROS' }
export interface AnswerKey { id: string; examId: string; examName: string; type: 'PRELIMINAR' | 'DEFINITIVO' | 'RETIFICADO'; date: string; items: { n: number; letter: Letter | 'ANULADA' }[] }
export interface AiQuestion { id: string; topicId: string; difficulty: Difficulty; stem: string; options: Record<Letter, string>; answer: Letter; rationale: string; rubric: Record<string, number>; blindSolve: Letter[]; similarity: number; status: 'AGUARDANDO_REVISAO' | 'APROVADA' | 'REJEITADA'; createdAt: string; model: string }
export interface NoticeDoc { id: string; title: string; modality: Modality; district: string; number: string; date: string; status: 'VIGENTE' | 'EM ANDAMENTO' | 'ENCERRADO' | 'NÃO VIGENTE'; versions: { id: string; label: string; date: string; file: string; note: string }[]; real: boolean }
export interface AuditEntry { id: string; at: string; actor: string; action: string; entity: string }
