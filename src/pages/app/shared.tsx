import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { api, type TrainingFilters, type TrainingMode, type Question, type Letter } from '../../data'
import { Button, Card, useToast, OriginBadge, Badge } from '../../components/ui'
import { topicName } from '../../data/demo/content'
import { cn, STATUS_LABEL } from '../../lib/format'
import { useBilling } from '../../layouts/AppLayout'
import { useState } from 'react'

/** Inicia uma sessão de treino e trata os erros previstos (sem acesso, sem questões, rede). */
export function useStartTraining() {
  const nav = useNavigate()
  const toast = useToast()
  const [busy, setBusy] = useState<string | null>(null)
  const start = async (mode: TrainingMode, filters: TrainingFilters, title: string, key: string = mode) => {
    setBusy(key)
    try {
      const s = await api.startTraining(mode, filters, title)
      nav(`/app/sessao/${s.id}`)
    } catch (e) {
      const err = e as Error & { code?: string }
      if (err.code === 'NO_ACCESS') { toast({ tone: 'bad', title: 'Acesso premium inativo', text: 'Assine para continuar treinando.' }); nav('/app/assinatura') }
      else toast({ tone: 'bad', title: err.code === 'EMPTY' ? 'Sem questões para este treino' : 'Não foi possível iniciar', text: err.message })
    } finally { setBusy(null) }
  }
  return { start, busy }
}

export function Paywall() {
  const { billing } = useBilling()
  const nav = useNavigate()
  if (!billing || billing.hasAccess) return null
  return (
    <Card className="mb-6 flex flex-col items-start gap-4 border-gold-500/40 bg-gradient-to-br from-white to-gold-300/10 p-5 sm:flex-row sm:items-center">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy-900 text-gold-400"><Lock className="h-5 w-5" /></div>
      <div className="flex-1"><div className="font-display font-bold">Seu acesso aos treinos está bloqueado</div><p className="text-sm text-steel-600">Situação da assinatura: <b>{STATUS_LABEL[billing.subscription.status]}</b>. Seu histórico continua salvo.</p></div>
      <Button variant="gold" onClick={() => nav('/app/assinatura')}>Ver planos</Button>
    </Card>
  )
}

/** Alternativas: modo seleção, modo correção ou modo revisão (gabarito visível). */
export function Options({ q, chosen, onChoose, reveal, disabled }: { q: Question; chosen: Letter | null; onChoose?: (l: Letter) => void; reveal?: boolean; disabled?: boolean }) {
  return (
    <div className="space-y-2.5" role="radiogroup" aria-label="Alternativas">
      {(Object.keys(q.options) as Letter[]).map((l) => {
        const isAns = reveal && l === q.answer
        const isWrong = reveal && chosen === l && l !== q.answer
        const sel = !reveal && chosen === l
        return (
          <button key={l} role="radio" aria-checked={chosen === l} disabled={disabled || reveal} onClick={() => onChoose?.(l)}
            className={cn('flex w-full items-start gap-3 rounded-2xl border-2 bg-white px-4 py-3.5 text-left text-[15px] leading-snug transition',
              sel ? 'border-navy-800 bg-navy-900/[.03] shadow-card' : 'border-steel-100 hover:border-steel-300',
              isAns && 'border-ok-500 bg-ok-50', isWrong && 'border-bad-500 bg-bad-50', reveal && !isAns && !isWrong && 'opacity-70')}>
            <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold', sel ? 'bg-navy-900 text-white' : isAns ? 'bg-ok-500 text-white' : isWrong ? 'bg-bad-500 text-white' : 'bg-steel-100 text-steel-600')}>{l}</span>
            <span className="pt-0.5">{q.options[l]}</span>
          </button>
        )
      })}
    </div>
  )
}

export const QMeta = ({ q }: { q: Question }) => (
  <div className="flex flex-wrap items-center gap-1.5">
    <OriginBadge origin={q.origin} formatLike={q.formatLike} />
    <Badge tone="steel">{topicName(q.topicId)}</Badge>
    <Badge tone="steel">{['', 'Fácil', 'Média', 'Difícil'][q.difficulty]}</Badge>
    <span className="text-[11px] text-steel-400">{q.id}</span>
  </div>
)
