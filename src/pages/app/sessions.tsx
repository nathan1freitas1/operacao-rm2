import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { X, Star, Flag, Lightbulb, CheckCircle2, XCircle, ChevronDown, ChevronLeft, ChevronRight, Bookmark, Clock, Timer, Trophy, RotateCcw, Home, BookOpen, AlertTriangle, Play } from 'lucide-react'
import { api, type AnswerResult, type Letter, type Passage, type Question, type Simulado } from '../../data'
import { useAsync, useNow } from '../../lib/hooks'
import { Async, Badge, Button, Card, Modal, PageHeader, Progress, Ring, useToast, useConfirm, EmptyState, Field, ErrorState, LoadingBlock } from '../../components/ui'
import { BarList } from '../../components/charts'
import { Options, QMeta, useStartTraining, Paywall } from './shared'
import { TOPICS, topicName } from '../../data/demo/content'
import { useAuth } from '../../lib/auth'
import { clock, cn, dateBR, duration, MOD_LABEL } from '../../lib/format'

type FullQ = Question & { passage?: Passage }

// ============================================================ Sessão de treino (questão individual + correção)
export function Sessao() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const toast = useToast()
  const confirm = useConfirm()
  const sess = useAsync(() => api.getTraining(id), [id])
  const [idx, setIdx] = useState<number | null>(null)
  const [q, setQ] = useState<FullQ | null>(null)
  const [qErr, setQErr] = useState<Error | null>(null)
  const [chosen, setChosen] = useState<Letter | null>(null)
  const [result, setResult] = useState<AnswerResult | null>(null)
  const [sending, setSending] = useState(false)
  const [fav, setFav] = useState(false)
  const [report, setReport] = useState(false)
  const t0 = useRef(Date.now())
  const now = useNow(1000)

  useEffect(() => { if (sess.data && idx === null) { const first = sess.data.questionIds.findIndex((qid) => !sess.data!.answers[qid]); setIdx(first < 0 ? sess.data.questionIds.length : first) } }, [sess.data, idx])
  const qid = sess.data && idx !== null ? sess.data.questionIds[idx] : undefined
  const loadQ = () => { if (!qid) return; setQ(null); setQErr(null); api.getQuestion(qid).then((x) => { setQ(x); t0.current = Date.now() }).catch(setQErr); api.isFavorite(qid).then(setFav).catch(() => {}) }
  useEffect(() => { setChosen(null); setResult(null); loadQ() /* eslint-disable-next-line */ }, [qid])
  useEffect(() => { if (sess.data && idx !== null && idx >= sess.data.questionIds.length) { api.finishTraining(id).then(() => nav(`/app/sessao/${id}/resultado`, { replace: true })) } }, [idx, sess.data, id, nav])

  if (sess.error) return <div className="p-6"><ErrorState error={sess.error} onRetry={sess.reload} /></div>
  if (!sess.data || idx === null) return <div className="mx-auto max-w-3xl p-6"><LoadingBlock rows={4} /></div>
  const s = sess.data, total = s.questionIds.length

  const confirmAnswer = async () => {
    if (!chosen || !q) return
    setSending(true)
    try {
      const r = await api.answer(s.id, q.id, chosen, Date.now() - t0.current)
      setResult(r)
      const wins = [
        ...r.completedChallenges.map((c) => `Desafio “${c.title}” (+${c.reward})`),
        ...r.newAchievements.map((a) => `Conquista “${a.title}”`),
        ...(r.levelUp ? [`Nível ${r.levelUp.n}: ${r.levelUp.name}`] : []),
      ]
      if (wins.length === 1) toast({ tone: 'gold', title: wins[0] })
      else if (wins.length > 1) toast({ tone: 'gold', title: `${wins.length} recompensas desbloqueadas`, text: wins.join(' · ') })
    } catch (e) {
      const err = e as Error & { code?: string }
      if (err.code === 'NO_ACCESS') { toast({ tone: 'bad', title: 'Acesso premium inativo' }); nav('/app/assinatura') }
      else toast({ tone: 'bad', title: 'Resposta não enviada', text: `${err.message} Sua escolha continua marcada; tente de novo.` })
    } finally { setSending(false) }
  }
  const exit = async () => { if (await confirm.ask('Sair do treino?', 'As questões já respondidas ficam salvas no seu histórico.')) { await api.finishTraining(s.id); nav('/app') } }
  const answeredCount = Object.keys(s.answers).length + (result ? 1 : 0)

  return (
    <div className="min-h-screen bg-off">
      {confirm.node}
      <header className="sticky top-0 z-20 border-b border-steel-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <button onClick={exit} className="rounded-lg p-1.5 hover:bg-steel-100" aria-label="Sair do treino"><X className="h-5 w-5" /></button>
          <div className="flex-1"><div className="flex justify-between text-xs font-semibold text-steel-500"><span className="truncate">{s.title}</span><span>{Math.min(idx + 1, total)} de {total}</span></div><Progress className="mt-1.5" value={answeredCount} max={total} /></div>
          <span className="chip bg-steel-50 text-steel-600"><Clock className="h-3.5 w-3.5" />{result ? '—' : clock(now - t0.current)}</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-40 pt-5">
        {qErr ? <ErrorState error={qErr} onRetry={loadQ} /> : !q ? <LoadingBlock rows={3} /> : (
          <div key={q.id} className="animate-fade-up space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <QMeta q={q} />
              <div className="flex gap-1.5">
                <Button size="sm" variant="secondary" aria-pressed={fav} icon={<Star className={cn('h-4 w-4', fav && 'fill-gold-500 text-gold-500')} />} onClick={async () => { try { const v = await api.toggleFavorite(q.id); setFav(v); toast({ tone: 'ok', title: v ? 'Adicionada às favoritas' : 'Removida das favoritas' }) } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } }}>{fav ? 'Favorita' : 'Favoritar'}</Button>
                <Button size="sm" variant="secondary" icon={<Flag className="h-4 w-4" />} onClick={() => setReport(true)}>Reportar problema</Button>
              </div>
            </div>
            {q.passage && <PassageBox p={q.passage} />}
            <h1 className="font-sans text-lg font-semibold leading-relaxed text-navy-900">{q.stem}</h1>
            <Options q={q} chosen={result ? chosen : chosen} onChoose={setChosen} reveal={!!result} />
            {result && <Feedback q={q} chosen={chosen!} r={result} />}
          </div>
        )}
      </main>

      <footer className="safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-steel-100 bg-white">
        <div className="mx-auto flex max-w-3xl gap-3 px-4 py-3">
          {!result
            ? <Button size="lg" className="flex-1" disabled={!chosen || !q} loading={sending} onClick={confirmAnswer}>Confirmar resposta</Button>
            : <Button size="lg" variant="gold" className="flex-1" onClick={() => setIdx(idx + 1)} icon={idx + 1 >= total ? <Trophy className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}>{idx + 1 >= total ? 'Ver resultado' : 'Próxima questão'}</Button>}
        </div>
      </footer>
      {q && <ReportModal open={report} onClose={() => setReport(false)} questionId={q.id} />}
    </div>
  )
}

function PassageBox({ p }: { p: Passage }) {
  const [open, setOpen] = useState(true)
  return (
    <Card className="overflow-hidden">
      <button className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold" onClick={() => setOpen(!open)} aria-expanded={open}><span className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-gold-600" />Texto-base · {p.title}</span><ChevronDown className={cn('h-4 w-4 transition', open && 'rotate-180')} /></button>
      {open && <div className="border-t border-steel-100 px-4 py-4"><p className="font-serif text-[15px] leading-relaxed text-navy-900">{p.text}</p><p className="mt-3 text-xs text-steel-500">{p.source}</p></div>}
    </Card>
  )
}

function Feedback({ q, chosen, r, neutral }: { q: Question; chosen: Letter; r?: AnswerResult; neutral?: boolean }) {
  const [openD, setOpenD] = useState(false)
  const correct = chosen === q.answer
  return (
    <div className="animate-pop space-y-3">
      {neutral ? <div className="rounded-2xl bg-steel-50 px-4 py-3 text-sm">Gabarito: <b>{q.answer}</b></div> : <div className={cn('flex items-center gap-3 rounded-2xl px-4 py-3', correct ? 'bg-ok-50 text-ok-700' : 'bg-bad-50 text-bad-700')} role="status">
        {correct ? <CheckCircle2 className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
        <div className="flex-1"><div className="font-display font-bold">{correct ? 'Resposta correta!' : 'Resposta incorreta'}</div><div className="text-sm">Gabarito: <b>{q.answer}</b>{!correct && <> · você marcou {chosen}. A questão foi para a sua revisão inteligente.</>}</div></div>
        {r && <span className="chip bg-white text-gold-700">+{r.pointsEarned} pts</span>}
      </div>}
      <Card className="p-4"><h3 className="label">Explicação</h3><p className="text-sm leading-relaxed">{q.explanation}</p></Card>
      {q.distractors && (
        <Card className="overflow-hidden">
          <button className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold" onClick={() => setOpenD(!openD)} aria-expanded={openD}>Comentário das alternativas<ChevronDown className={cn('h-4 w-4 transition', openD && 'rotate-180')} /></button>
          {openD && <ul className="space-y-2 border-t border-steel-100 px-4 py-3 text-sm">{(Object.keys(q.distractors) as Letter[]).map((l) => <li key={l}><b className={cn(l === chosen && 'text-bad-700')}>{l})</b> {q.distractors![l]}</li>)}</ul>}
        </Card>
      )}
      {q.tip && <div className="flex gap-3 rounded-2xl bg-navy-900 p-4 text-sm text-white"><Lightbulb className="h-5 w-5 shrink-0 text-gold-400" /><div><b className="text-gold-300">Bizu:</b> {q.tip}</div></div>}
    </div>
  )
}

function ReportModal({ open, onClose, questionId }: { open: boolean; onClose: () => void; questionId: string }) {
  const [reason, setReason] = useState('Gabarito parece errado')
  const [details, setDetails] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const send = async () => {
    setBusy(true)
    try { await api.reportProblem(questionId, reason, details); toast({ tone: 'ok', title: 'Obrigado! Problema reportado', text: 'A equipe vai revisar esta questão.' }); setDetails(''); onClose() }
    catch (e) { toast({ tone: 'bad', title: 'Não enviado', text: (e as Error).message }) } finally { setBusy(false) }
  }
  return (
    <Modal open={open} onClose={onClose} title="Reportar problema" footer={<><Button variant="secondary" onClick={onClose}>Cancelar</Button><Button onClick={send} loading={busy}>Enviar</Button></>}>
      <div className="space-y-4">
        <Field label="Motivo"><div className="grid gap-2">{['Gabarito parece errado', 'Enunciado confuso', 'Erro de digitação', 'Questão desatualizada', 'Outro'].map((r) => <label key={r} className={cn('flex items-center gap-2 rounded-xl border px-3 py-2 text-sm', reason === r ? 'border-navy-800' : 'border-steel-100')}><input type="radio" className="accent-navy-900" checked={reason === r} onChange={() => setReason(r)} />{r}</label>)}</div></Field>
        <Field label="Detalhes (opcional)"><textarea className="input min-h-[90px]" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Conte o que você encontrou." /></Field>
        <p className="text-xs text-steel-500">Questão {questionId}</p>
      </div>
    </Modal>
  )
}

// ============================================================ Resultado do treino
export function SessaoResultado() {
  const { id = '' } = useParams()
  const st = useAsync(() => api.getTraining(id), [id])
  const { start, busy } = useStartTraining()
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-off">
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Async state={st}>{(s) => {
          const ans = Object.entries(s.answers); const ok = ans.filter(([, a]) => a.correct).length; const pct = ans.length ? Math.round((ok / ans.length) * 100) : 0
          const wrongIds = ans.filter(([, a]) => !a.correct).map(([qid]) => qid)
          return (
            <div className="space-y-6 animate-fade-up">
              <Card className="compass-bg bg-navy-900 p-6 text-center text-white">
                <div className="text-xs font-semibold uppercase tracking-[.2em] text-gold-400">{s.title}</div>
                <div className="mx-auto mt-4 w-fit rounded-full bg-white p-1"><Ring value={pct} size={130} label={`${pct}%`} sub="de acerto" /></div>
                <h1 className="mt-4 text-2xl font-bold">{pct >= 80 ? 'Excelente rota!' : pct >= 60 ? 'Bom treino!' : 'Treino concluído'}</h1>
                <p className="mt-1 text-steel-200">{ok} acertos em {ans.length} questões · <b className="text-gold-300">+{s.pointsEarned} pontos</b></p>
                {s.mode === 'DIAGNOSTICO' && <p className="mx-auto mt-3 max-w-md rounded-xl bg-white/10 px-3 py-2 text-sm">Diagnóstico concluído. Seu mapa por assunto já está em Meu desempenho, e a primeira missão aparece no Painel de bordo.</p>}
              </Card>
              <Card className="p-5">
                <h2 className="mb-3 font-display text-lg font-bold">Questões do treino</h2>
                <ul className="divide-y divide-steel-100">{ans.map(([qid, a], i) => (
                  <li key={qid}><Link to={`/app/questao/${qid}`} className="flex items-center gap-3 py-3 hover:bg-steel-50">{a.correct ? <CheckCircle2 className="h-5 w-5 text-ok-500" /> : <XCircle className="h-5 w-5 text-bad-500" />}<span className="flex-1 text-sm">Questão {i + 1} <span className="text-steel-400">· {qid}</span></span><span className="text-xs text-steel-500">{Math.round(a.timeMs / 1000)}s</span><ChevronRight className="h-4 w-4 text-steel-300" /></Link></li>
                ))}</ul>
              </Card>
              <div className="grid gap-3 sm:grid-cols-3">
                <Button variant="gold" icon={<Home className="h-4 w-4" />} onClick={() => nav('/app')}>Painel de bordo</Button>
                <Button variant="secondary" disabled={!wrongIds.length} loading={busy === 'err'} icon={<RotateCcw className="h-4 w-4" />} onClick={() => start('ERRADAS', { count: wrongIds.length }, 'Refazer erradas', 'err')}>Refazer erradas</Button>
                <Button variant="secondary" icon={<Play className="h-4 w-4" />} onClick={() => nav('/app/treinar')}>Novo treino</Button>
              </div>
            </div>
          )
        }}</Async>
      </div>
    </div>
  )
}

// ============================================================ Visualizar questão (caderno de erros / favoritas)
export function QuestaoView() {
  const { id = '' } = useParams()
  const st = useAsync(() => Promise.all([api.getQuestion(id), api.listWrong(), api.isFavorite(id)]), [id])
  const [fav, setFav] = useState<boolean | null>(null)
  const [report, setReport] = useState(false)
  const nav = useNavigate()
  return (
    <div className="max-w-3xl">
      <button onClick={() => nav(-1)} className="mb-4 flex items-center gap-1 text-sm text-steel-600 hover:text-navy-900"><ChevronLeft className="h-4 w-4" />Voltar</button>
      <Async state={st}>{([q, wrong, isFav]) => {
        const w = wrong.find((x) => x.question.id === q.id)
        const f = fav ?? isFav
        return (
          <div className="space-y-5">
            <QMeta q={q} />
            {q.passage && <PassageBox p={q.passage} />}
            <h1 className="font-sans text-lg font-semibold leading-relaxed">{q.stem}</h1>
            <Options q={q} chosen={w?.lastChosen ?? null} reveal />
            <Feedback q={q} chosen={w?.lastChosen ?? q.answer} neutral={!w} />
            {w && <p className="text-xs text-steel-500">Você errou esta questão {w.times} vez(es). Último erro em {dateBR(w.lastAt)}.</p>}
            <div className="flex gap-2"><Button size="sm" variant="secondary" icon={<Star className={cn('h-4 w-4', f && 'fill-gold-500 text-gold-500')} />} onClick={async () => setFav(await api.toggleFavorite(q.id))}>{f ? 'Favorita' : 'Favoritar'}</Button><Button size="sm" variant="secondary" icon={<Flag className="h-4 w-4" />} onClick={() => setReport(true)}>Reportar problema</Button></div>
            <ReportModal open={report} onClose={() => setReport(false)} questionId={q.id} />
          </div>
        )
      }}</Async>
    </div>
  )
}

// ============================================================ Simulados: lista + configuração
export function Simulados() {
  const { user } = useAuth()
  const st = useAsync(() => api.listSimulados(), [])
  const [cfg, setCfg] = useState({ count: 20, durationMin: 60, topicIds: [] as string[], preset: 'prova' as 'prova' | 'curto' | 'custom' })
  const [busy, setBusy] = useState(false)
  const nav = useNavigate()
  const toast = useToast()
  const presets = { prova: { count: 40, durationMin: 180, label: 'Formato prova', d: '40 questões · 3 h (no protótipo, limitado às questões demo disponíveis)' }, curto: { count: 10, durationMin: 25, label: 'Simulado curto', d: '10 questões · 25 min' }, custom: { count: cfg.count, durationMin: cfg.durationMin, label: 'Personalizado', d: 'Escolha quantidade, tempo e assuntos' } }
  const go = async () => {
    setBusy(true)
    const p = cfg.preset === 'custom' ? cfg : presets[cfg.preset]
    try {
      const s = await api.startSimulado({ title: `${presets[cfg.preset].label} · ${MOD_LABEL[user?.modality ?? 'OFICIAL']}`, count: p.count, durationMin: p.durationMin, topicIds: cfg.preset === 'custom' ? cfg.topicIds : [], modality: user?.modality ?? 'OFICIAL' })
      nav(`/app/simulados/executar/${s.id}`)
    } catch (e) { const err = e as Error & { code?: string }; toast({ tone: 'bad', title: 'Não foi possível montar o simulado', text: err.message }); if (err.code === 'NO_ACCESS') nav('/app/assinatura') } finally { setBusy(false) }
  }
  return (
    <div>
      <PageHeader eyebrow="Simulados" title="Simulados" subtitle="Cronômetro, navegação livre e gabarito só no final, como na prova." />
      <Paywall />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card className="p-5">
          <h2 className="mb-4 font-display text-lg font-bold">Novo simulado</h2>
          <div className="grid gap-2">{(Object.keys(presets) as (keyof typeof presets)[]).map((k) => (
            <label key={k} className={cn('flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3', cfg.preset === k ? 'border-gold-500 bg-gold-300/10' : 'border-steel-100')}><input type="radio" className="mt-1 accent-navy-900" checked={cfg.preset === k} onChange={() => setCfg({ ...cfg, preset: k })} /><span><span className="block font-semibold">{presets[k].label}</span><span className="text-sm text-steel-500">{presets[k].d}</span></span></label>
          ))}</div>
          {cfg.preset === 'custom' && (
            <div className="mt-4 space-y-4 animate-fade-up">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Questões"><select className="input" value={cfg.count} onChange={(e) => setCfg({ ...cfg, count: +e.target.value })}>{[5, 10, 15, 20, 30].map((n) => <option key={n}>{n}</option>)}</select></Field>
                <Field label="Duração (min)"><select className="input" value={cfg.durationMin} onChange={(e) => setCfg({ ...cfg, durationMin: +e.target.value })}>{[1, 15, 30, 45, 60, 90, 180].map((n) => <option key={n} value={n}>{n}{n === 1 ? ' (teste do fim do tempo)' : ''}</option>)}</select></Field>
              </div>
              <Field label="Conteúdos (vazio = todos)"><div className="flex flex-wrap gap-1.5">{TOPICS.map((t) => <button key={t.id} type="button" onClick={() => setCfg({ ...cfg, topicIds: cfg.topicIds.includes(t.id) ? cfg.topicIds.filter((x) => x !== t.id) : [...cfg.topicIds, t.id] })} className={cn('rounded-full border px-2.5 py-1 text-xs font-medium', cfg.topicIds.includes(t.id) ? 'border-navy-900 bg-navy-900 text-white' : 'border-steel-200')}>{t.short}</button>)}</div></Field>
            </div>
          )}
          <Button className="mt-5 w-full" size="lg" icon={<Timer className="h-5 w-5" />} loading={busy} onClick={go}>Iniciar simulado</Button>
        </Card>
        <div>
          <h2 className="mb-3 font-display text-lg font-bold">Histórico</h2>
          <Async state={st} empty={(xs) => !xs.length && <EmptyState title="Nenhum simulado ainda" text="Faça o primeiro para ter uma referência de tempo e de acerto." icon={<Timer className="h-6 w-6" />} />}>{(xs) => (
            <div className="space-y-2">{xs.map((s) => (
              <Card key={s.id} className="flex items-center gap-3 p-4">
                <div className="flex-1"><div className="font-semibold">{s.config.title}</div><div className="text-xs text-steel-500">{dateBR(s.startedAt)} · {s.questionIds.length} questões</div></div>
                {s.result ? <><Badge tone={s.result.percent >= 70 ? 'ok' : s.result.percent >= 50 ? 'warn' : 'bad'}>{s.result.percent}%</Badge><Link to={`/app/simulados/${s.id}/resultado`}><Button size="sm" variant="secondary">Ver</Button></Link></>
                  : <Link to={`/app/simulados/executar/${s.id}`}><Button size="sm">Retomar</Button></Link>}
              </Card>
            ))}</div>
          )}</Async>
        </div>
      </div>
    </div>
  )
}

// ============================================================ Simulado em execução
export function SimuladoExec() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const toast = useToast()
  const confirm = useConfirm()
  const st = useAsync(() => api.getSimulado(id), [id])
  const [sim, setSim] = useState<Simulado | null>(null)
  const [qs, setQs] = useState<Record<string, FullQ>>({})
  const [i, setI] = useState(0)
  const [grid, setGrid] = useState(false)
  const [saving, setSaving] = useState(false)
  const finishing = useRef(false)
  const now = useNow(1000)
  useEffect(() => { if (st.data) { if (st.data.finishedAt) nav(`/app/simulados/${id}/resultado`, { replace: true }); setSim(st.data) } }, [st.data, id, nav])
  useEffect(() => { const qid = sim?.questionIds[i]; if (qid && !qs[qid]) api.getQuestion(qid).then((q) => setQs((m) => ({ ...m, [qid]: q }))).catch(() => toast({ tone: 'bad', title: 'Falha ao carregar a questão', text: 'Toque em outra questão e volte.' })) /* eslint-disable-next-line */ }, [sim, i])
  const left = sim ? Date.parse(sim.endsAt) - now : 0
  const finish = async (auto = false) => {
    if (!sim || finishing.current) return
    finishing.current = true
    try { await api.finishSimulado(sim.id); if (auto) toast({ tone: 'info', title: 'Tempo esgotado', text: 'O simulado foi encerrado automaticamente.' }); nav(`/app/simulados/${sim.id}/resultado`, { replace: true }) }
    catch (e) { finishing.current = false; toast({ tone: 'bad', title: 'Não foi possível encerrar', text: (e as Error).message }) }
  }
  useEffect(() => { if (sim && left <= 0) finish(true) /* eslint-disable-next-line */ }, [left <= 0, sim])

  if (st.error) return <div className="p-6"><ErrorState error={st.error} onRetry={st.reload} /></div>
  if (!sim) return <div className="mx-auto max-w-3xl p-6"><LoadingBlock /></div>
  const qid = sim.questionIds[i]; const q = qs[qid]
  const answered = Object.keys(sim.answers).length
  const choose = async (l: Letter) => {
    const prev = sim.answers[qid]; const next = prev === l ? null : l
    setSim({ ...sim, answers: next ? { ...sim.answers, [qid]: next } : Object.fromEntries(Object.entries(sim.answers).filter(([k]) => k !== qid)) })
    setSaving(true)
    try { await api.saveSimuladoAnswer(sim.id, qid, next) } catch (e) { setSim((s) => s && { ...s, answers: prev ? { ...s.answers, [qid]: prev } : Object.fromEntries(Object.entries(s.answers).filter(([k]) => k !== qid)) }); toast({ tone: 'bad', title: 'Resposta não salva', text: (e as Error).message }) } finally { setSaving(false) }
  }
  const mark = async () => { try { const m = await api.toggleSimuladoMark(sim.id, qid); setSim({ ...sim, marked: m }) } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } }
  const ask = async () => { const blank = sim.questionIds.length - answered; if (await confirm.ask('Encerrar simulado?', `${answered} respondidas, ${blank} em branco, ${sim.marked.length} marcadas para revisão. Depois de encerrar não é possível alterar respostas.`)) finish() }
  const Grid = () => (
    <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">{sim.questionIds.map((x, k) => <button key={x} onClick={() => { setI(k); setGrid(false) }} className={cn('relative grid h-9 place-items-center rounded-lg text-xs font-bold', k === i ? 'ring-2 ring-gold-500' : '', sim.answers[x] ? 'bg-navy-900 text-white' : 'bg-steel-100 text-steel-600')}>{k + 1}{sim.marked.includes(x) && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold-500" />}</button>)}</div>
  )
  return (
    <div className="min-h-screen bg-off">
      {confirm.node}
      <header className="sticky top-0 z-20 bg-navy-900 text-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <div className="flex-1"><div className="truncate text-xs text-steel-300">{sim.config.title}</div><div className="text-sm font-semibold">Questão {i + 1} de {sim.questionIds.length} · {answered} respondidas{saving && <span className="ml-2 text-xs text-steel-300">salvando…</span>}</div></div>
          <span className={cn('chip px-3 py-1.5 font-mono text-sm', left < 60000 ? 'bg-bad-500 text-white' : left < 5 * 60000 ? 'bg-warn-500 text-navy-950' : 'bg-white/10 text-white')} aria-live="polite"><Clock className="h-4 w-4" />{clock(left)}</span>
          <Button size="sm" variant="gold" onClick={ask}>Encerrar</Button>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-40 pt-5">
        <div className="mb-4 hidden sm:block"><Card className="p-3"><Grid /></Card></div>
        {!q ? <LoadingBlock rows={3} /> : (
          <div key={q.id} className="animate-fade-up space-y-5">
            <div className="flex items-center justify-between gap-2"><QMeta q={q} /><Button size="sm" variant={sim.marked.includes(qid) ? 'gold' : 'secondary'} icon={<Bookmark className="h-4 w-4" />} onClick={mark}>{sim.marked.includes(qid) ? 'Marcada' : 'Marcar p/ revisão'}</Button></div>
            {q.passage && <PassageBox p={q.passage} />}
            <h1 className="font-sans text-lg font-semibold leading-relaxed">{q.stem}</h1>
            <Options q={q} chosen={sim.answers[qid] ?? null} onChoose={choose} />
            <p className="text-xs text-steel-500">Toque de novo na alternativa marcada para deixar em branco. O gabarito só aparece no fim.</p>
          </div>
        )}
      </main>
      <footer className="safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-steel-100 bg-white">
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3">
          <Button variant="secondary" disabled={i === 0} onClick={() => setI(i - 1)} icon={<ChevronLeft className="h-4 w-4" />}>Anterior</Button>
          <Button variant="ghost" className="flex-1 sm:hidden" onClick={() => setGrid(true)}>Ver todas</Button>
          <div className="hidden flex-1 sm:block" />
          <Button disabled={i >= sim.questionIds.length - 1} onClick={() => setI(i + 1)}>Próxima<ChevronRight className="h-4 w-4" /></Button>
        </div>
      </footer>
      <Modal open={grid} onClose={() => setGrid(false)} title="Navegar entre questões"><Grid /><p className="mt-3 text-xs text-steel-500">Escuro = respondida · ponto dourado = marcada para revisão.</p></Modal>
    </div>
  )
}

// ============================================================ Resultado do simulado
export function SimuladoResultado() {
  const { id = '' } = useParams()
  const st = useAsync(async () => { const s = await api.getSimulado(id); const qs = await Promise.all(s.questionIds.map((x) => api.getQuestion(x))); return { s, qs } }, [id])
  const { start, busy } = useStartTraining()
  const [open, setOpen] = useState<string | null>(null)
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-off"><div className="mx-auto max-w-4xl px-4 py-8">
      <Async state={st} rows={5}>{({ s, qs }) => {
        const r = s.result!
        const weak = [...r.byTopic].sort((a, b) => a.correct / a.total - b.correct / b.total).slice(0, 2)
        const delta = r.previousPercent !== undefined ? r.percent - r.previousPercent : null
        return (
          <div className="space-y-6 animate-fade-up">
            <button onClick={() => nav('/app/simulados')} className="flex items-center gap-1 text-sm text-steel-600"><ChevronLeft className="h-4 w-4" />Simulados</button>
            <Card className="compass-bg grid gap-6 bg-navy-900 p-6 text-white md:grid-cols-[auto_1fr] md:items-center">
              <div className="mx-auto rounded-full bg-white p-1"><Ring value={r.percent} size={140} label={`${r.percent}%`} sub="de acerto" /></div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[.2em] text-gold-400">{s.config.title}</div>
                <h1 className="mt-1 text-2xl font-bold">Resultado do simulado</h1>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{[['Acertos', r.correct], ['Erros', r.wrong], ['Em branco', r.blank], ['Tempo', duration(r.timeSpentSec * 1000)]].map(([k, v]) => <div key={k as string} className="rounded-xl bg-white/10 p-3"><div className="text-xs text-steel-300">{k}</div><div className="font-display text-xl font-bold">{v}</div></div>)}</div>
                {delta !== null && <p className="mt-3 text-sm text-steel-200">Comparado ao simulado anterior: <b className={delta >= 0 ? 'text-ok-500' : 'text-bad-500'}>{delta >= 0 ? '+' : ''}{delta} pontos percentuais</b></p>}
                <p className="mt-1 text-sm text-gold-300">+{r.pointsEarned} pontos</p>
              </div>
            </Card>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="p-5"><h2 className="mb-4 font-display text-lg font-bold">Desempenho por assunto</h2><BarList items={r.byTopic.map((b) => ({ label: topicName(b.topicId), value: Math.round((b.correct / b.total) * 100), sub: `(${b.correct}/${b.total})` }))} /></Card>
              <Card className="p-5"><h2 className="mb-2 font-display text-lg font-bold">Recomendação</h2><p className="text-sm text-steel-600">Os assuntos com menor acerto neste simulado:</p>
                <div className="mt-4 space-y-2">{weak.map((w) => <div key={w.topicId} className="flex items-center justify-between rounded-xl bg-steel-50 p-3"><span className="text-sm font-medium">{topicName(w.topicId)} · {w.correct}/{w.total}</span><Button size="sm" loading={busy === w.topicId} onClick={() => start('ASSUNTO', { topicIds: [w.topicId], count: 10 }, `Treino · ${topicName(w.topicId)}`, w.topicId)}>Treinar</Button></div>)}</div>
                <p className="mt-4 text-xs text-steel-500">As questões erradas foram para a revisão inteligente. O resultado não é uma previsão de aprovação.</p>
              </Card>
            </div>
            <Card className="p-5">
              <h2 className="mb-3 font-display text-lg font-bold">Gabarito e respostas</h2>
              <ul className="divide-y divide-steel-100">{qs.map((q, k) => {
                const a = s.answers[q.id]; const ok = a === q.answer
                return (
                  <li key={q.id} className="py-2">
                    <button className="flex w-full items-center gap-3 py-1 text-left" onClick={() => setOpen(open === q.id ? null : q.id)} aria-expanded={open === q.id}>
                      {!a ? <AlertTriangle className="h-5 w-5 text-warn-500" /> : ok ? <CheckCircle2 className="h-5 w-5 text-ok-500" /> : <XCircle className="h-5 w-5 text-bad-500" />}
                      <span className="flex-1 text-sm"><b>{k + 1}.</b> {topicName(q.topicId)} <span className="text-steel-400">· sua: {a ?? '—'} · gabarito: {q.answer}</span>{s.marked.includes(q.id) && <Badge tone="gold" className="ml-2">marcada</Badge>}</span>
                      <ChevronDown className={cn('h-4 w-4 text-steel-400 transition', open === q.id && 'rotate-180')} />
                    </button>
                    {open === q.id && <div className="space-y-3 py-3 animate-fade-up"><p className="text-sm font-medium">{q.stem}</p><Options q={q} chosen={a ?? null} reveal /><p className="rounded-xl bg-steel-50 p-3 text-sm">{q.explanation}</p></div>}
                  </li>
                )
              })}</ul>
            </Card>
          </div>
        )
      }}</Async>
    </div></div>
  )
}
