import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Play, Flame, Target, RotateCcw, BookX, Timer, Zap, ChevronRight, Radio, GraduationCap, Wrench, Check, ArrowRight } from 'lucide-react'
import { api, type Modality } from '../../data'
import { useAsync } from '../../lib/hooks'
import { useAuth } from '../../lib/auth'
import { Async, Badge, Button, Card, Progress, Ring, Stat, PageHeader, useToast, Field } from '../../components/ui'
import { Emblem } from '../../components/brand'
import { useStartTraining, Paywall } from './shared'
import { topicName } from '../../data/demo/content'
import { cn, DISTRICTS, MOD_LABEL, dateBR } from '../../lib/format'

// ============================================================ Painel de bordo
export function Painel() {
  const st = useAsync(() => api.getDashboard(), [])
  const { start, busy } = useStartTraining()
  return (
    <Async state={st} rows={5}>{(d) => {
      const goalPct = Math.round((d.todayAnswered / d.user.dailyGoal) * 100)
      const rec = d.recommendation
      return (
        <div className="space-y-6">
          <Paywall />
          {/* Hero */}
          <Card className="compass-bg overflow-hidden bg-navy-900 p-0 text-white animate-fade-up">
            <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs"><Badge tone="onDark">{d.user.modality ? MOD_LABEL[d.user.modality] : 'Modalidade não definida'}</Badge>{d.user.district && <span className="text-steel-300">{d.user.district}</span>}</div>
                <h1 className="mt-3 text-2xl font-bold sm:text-3xl">Painel de bordo</h1>
                <p className="mt-1 text-steel-200">Nível {d.level.n} · <b className="text-gold-300">{d.level.name}</b> · {d.points} pontos{d.nextLevel && <> · faltam {d.nextLevel.min - d.points} para {d.nextLevel.name}</>}</p>
                {d.nextLevel && <Progress className="mt-3 max-w-md bg-white/10" value={d.points - d.level.min} max={d.nextLevel.min - d.level.min} />}
                <div className="mt-5 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="text-xs font-semibold uppercase tracking-wider text-gold-400">Treino recomendado</div>
                  <div className="mt-1 font-display text-lg font-bold">{rec.title}</div>
                  <p className="text-sm text-steel-300">{rec.reason}</p>
                </div>
                <Button variant="gold" size="lg" className="mt-5 w-full sm:w-auto" icon={<Play className="h-5 w-5" />} loading={busy === 'rec'}
                  onClick={() => start(rec.topicIds.length ? 'ASSUNTO' : 'MISTO', { topicIds: rec.topicIds, count: 10 }, rec.title, 'rec')}>INICIAR TREINAMENTO</Button>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-white/5 p-5">
                <div className="rounded-full bg-white p-1"><Ring value={goalPct} size={120} label={`${d.todayAnswered}/${d.user.dailyGoal}`} sub="meta do dia" /></div>
                <span className="text-sm text-steel-200">{goalPct >= 100 ? 'Meta cumprida hoje' : `${d.user.dailyGoal - d.todayAnswered} para a meta`}</span>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="Acerto geral" value={`${d.accuracy}%`} hint={`${d.totalAnswered} questões no total`} icon={<Target className="h-4 w-4" />} />
            <Stat label="Hoje" value={`${d.todayCorrect}/${d.todayAnswered}`} hint="acertos / respondidas" icon={<Check className="h-4 w-4" />} />
            <Stat label="Sequência" value={`${d.streak} dia${d.streak === 1 ? '' : 's'}`} hint="dias seguidos em rota" icon={<Flame className="h-4 w-4" />} />
            <Link to="/app/revisao"><Stat label="Revisões pendentes" value={d.reviewsDue} hint="toque para revisar" icon={<RotateCcw className="h-4 w-4" />} /></Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="p-5 lg:col-span-2">
              <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-lg font-bold">Acesso rápido</h2></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <QuickAction icon={<Zap className="h-5 w-5" />} title="Desafio rápido" text="5, 10 ou 15 questões mistas" onClick={() => start('DESAFIO', { count: 10 }, 'Desafio rápido · 10 questões', 'des')} loading={busy === 'des'} />
                <QuickAction icon={<Timer className="h-5 w-5" />} title="Simulado" text="Prova cronometrada" to="/app/simulados" />
                <QuickAction icon={<BookX className="h-5 w-5" />} title="Caderno de erros" text={`${d.wrongCount} questões para rever`} to="/app/erros" />
                <QuickAction icon={<Target className="h-5 w-5" />} title="Treinar por assunto" text="Escolha o conteúdo" to="/app/treinar/assunto" />
              </div>
            </Card>
            <Card className="p-5">
              <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-lg font-bold">Desafios de hoje</h2><Link to="/app/desafios" className="link text-xs">ver todos</Link></div>
              <div className="space-y-4">{d.challenges.map((c) => (
                <div key={c.id}><div className="flex justify-between text-sm"><span className={cn('font-medium', c.done && 'text-ok-700')}>{c.done && '✓ '}{c.title}</span><span className="text-xs text-steel-500">+{c.reward} pts</span></div><Progress className="mt-1.5" value={c.progress} max={c.target} tone={c.done ? 'ok' : 'gold'} /><div className="mt-1 text-xs text-steel-500">{c.progress}/{c.target}</div></div>
              ))}</div>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-5">
              <h2 className="mb-3 font-display text-lg font-bold">Pontos de atenção</h2>
              {d.weak.length ? <ul className="divide-y divide-steel-100">{d.weak.map((w) => (
                <li key={w.topicId} className="flex items-center justify-between gap-3 py-3"><div><div className="font-medium">{topicName(w.topicId)}</div><div className="text-xs text-steel-500">{Math.round((w.correct / w.total) * 100)}% de acerto em {w.total} respostas</div></div><Button size="sm" variant="secondary" loading={busy === w.topicId} onClick={() => start('ASSUNTO', { topicIds: [w.topicId], count: 10 }, `Treino · ${topicName(w.topicId)}`, w.topicId)}>Treinar</Button></li>
              ))}</ul> : <p className="text-sm text-steel-500">Responda pelo menos 3 questões de um assunto para ver seus pontos de atenção.</p>}
            </Card>
            <Card className="p-5">
              <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-lg font-bold">Avisos</h2><Link to="/app/radar" className="link text-xs">Radar</Link></div>
              {d.notices.length ? <ul className="space-y-3">{d.notices.map((n) => <li key={n.id} className="flex gap-3"><Radio className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" /><div><div className="text-sm font-semibold">{n.title}</div><div className="text-xs text-steel-500">{dateBR(n.date)} · {n.source}{n.demo && ' · exemplo'}</div></div></li>)}</ul> : <p className="text-sm text-steel-500">Nenhum aviso no momento.</p>}
            </Card>
          </div>
        </div>
      )
    }}</Async>
  )
}

function QuickAction({ icon, title, text, to, onClick, loading }: { icon: React.ReactNode; title: string; text: string; to?: string; onClick?: () => void; loading?: boolean }) {
  const inner = <><span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-900 text-gold-400">{icon}</span><span className="flex-1"><span className="block font-semibold">{title}</span><span className="text-xs text-steel-500">{loading ? 'Preparando…' : text}</span></span><ChevronRight className="h-4 w-4 text-steel-300" /></>
  const cls = 'flex items-center gap-3 rounded-2xl border border-steel-100 p-3 text-left transition hover:border-gold-500/50 hover:shadow-card'
  return to ? <Link to={to} className={cls}>{inner}</Link> : <button onClick={onClick} disabled={loading} className={cls}>{inner}</button>
}

// ============================================================ Onboarding
export function Onboarding() {
  const { user, setUser } = useAuth()
  const [step, setStep] = useState(0)
  const [mod, setMod] = useState<Modality | null>(user?.modality ?? null)
  const [dn, setDn] = useState(user?.district ?? '')
  const [goal, setGoal] = useState(20)
  const [busy, setBusy] = useState(false)
  const nav = useNavigate()
  const toast = useToast()
  const { start, busy: starting } = useStartTraining()
  const steps = ['Boas-vindas', 'Modalidade', 'Distrito Naval', 'Meta diária', 'Diagnóstico']

  const finish = async () => {
    if (!mod) return
    setBusy(true)
    try { const u = await api.completeOnboarding({ modality: mod, district: dn || 'Ainda não sei', dailyGoal: goal }); setUser(u); setStep(4) }
    catch (e) { toast({ tone: 'bad', title: 'Não foi possível salvar', text: (e as Error).message }) } finally { setBusy(false) }
  }

  return (
    <div className="min-h-screen bg-off">
      <div className="mx-auto max-w-xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between"><Emblem className="h-10 w-10" /><span className="text-xs font-semibold text-steel-500">Etapa {step + 1} de {steps.length} · {steps[step]}</span></div>
        <Progress value={step + 1} max={steps.length} className="mb-8" />

        {step === 0 && (
          <div className="animate-fade-up text-center">
            <h1 className="text-3xl font-bold">Bem-vindo à OPERAÇÃO RM2</h1>
            <p className="mt-3 text-steel-600">Em 1 minuto vamos ajustar o app para você. Depois, um diagnóstico curto mostra seu ponto de partida em Português.</p>
            <div className="mt-6 grid gap-3 text-left">{['Treino por questões com correção na hora', 'Metas, desafios e sequência de dias', 'Simulados e revisão inteligente'].map((x) => <div key={x} className="card flex items-center gap-3 p-3 text-sm"><Check className="h-4 w-4 text-ok-500" />{x}</div>)}</div>
            <Button size="lg" className="mt-8 w-full" onClick={() => setStep(1)} icon={<ArrowRight className="h-5 w-5" />}>Começar</Button>
          </div>
        )}

        {step === 1 && (
          <div className="animate-fade-up">
            <h1 className="text-2xl font-bold">Para qual processo você vai se preparar?</h1>
            <p className="mt-1 text-sm text-steel-600">Você pode trocar depois, no seu perfil.</p>
            <div className="mt-6 grid gap-3">{(['OFICIAL', 'PRACA'] as Modality[]).map((m) => (
              <button key={m} onClick={() => setMod(m)} className={cn('card flex items-start gap-4 p-5 text-left transition', mod === m ? 'ring-2 ring-gold-500' : 'hover:shadow-lift')}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-gold-400">{m === 'OFICIAL' ? <GraduationCap /> : <Wrench />}</span>
                <span><span className="block font-display text-lg font-bold">{MOD_LABEL[m]}</span><span className="text-sm text-steel-600">{m === 'OFICIAL' ? 'Oficial da Reserva de 2ª Classe — profissionais de nível superior.' : 'Praça da Reserva de 2ª Classe — níveis fundamental e médio.'}</span></span>
              </button>
            ))}</div>
            <Nav onBack={() => setStep(0)} onNext={() => setStep(2)} disabled={!mod} />
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-up">
            <h1 className="text-2xl font-bold">Qual Distrito Naval te interessa?</h1>
            <p className="mt-1 text-sm text-steel-600">Cada Distrito Naval publica o próprio aviso de convocação. Usamos isso para mostrar avisos relevantes.</p>
            <div className="mt-6 grid grid-cols-3 gap-2">{[...DISTRICTS, 'Ainda não sei'].map((d) => <button key={d} onClick={() => setDn(d)} className={cn('rounded-xl border-2 px-3 py-3 text-sm font-semibold transition', dn === d ? 'border-gold-500 bg-white' : 'border-steel-100 bg-white hover:border-steel-300', d === 'Ainda não sei' && 'col-span-3')}>{d}</button>)}</div>
            <Nav onBack={() => setStep(1)} onNext={() => setStep(3)} disabled={!dn} />
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-up">
            <h1 className="text-2xl font-bold">Qual será a sua meta diária?</h1>
            <p className="mt-1 text-sm text-steel-600">Número de questões por dia. Constância vale mais que volume.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">{[{ n: 10, t: 'Leve', d: '≈ 15 min' }, { n: 20, t: 'Regular', d: '≈ 30 min' }, { n: 30, t: 'Intenso', d: '≈ 45 min' }, { n: 40, t: 'Reta final', d: '≈ 1 h' }].map((g) => (
              <button key={g.n} onClick={() => setGoal(g.n)} className={cn('card p-4 text-left transition', goal === g.n ? 'ring-2 ring-gold-500' : 'hover:shadow-lift')}><div className="font-display text-2xl font-bold">{g.n}</div><div className="text-sm font-semibold">{g.t}</div><div className="text-xs text-steel-500">{g.d}</div></button>
            ))}</div>
            <Nav onBack={() => setStep(2)} onNext={finish} nextLabel="Salvar e continuar" loading={busy} />
          </div>
        )}

        {step === 4 && (
          <div className="animate-fade-up text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ok-50 text-ok-500"><Check className="h-8 w-8" /></div>
            <h1 className="mt-4 text-2xl font-bold">Tudo pronto!</h1>
            <p className="mt-2 text-steel-600">Agora o diagnóstico: 8 questões de assuntos variados. Ele monta seu mapa inicial e define a sua primeira missão.</p>
            <Card className="mt-6 p-4 text-left text-sm"><b>Teste grátis ativo:</b> 48 horas com todas as funções liberadas.</Card>
            <Button size="lg" variant="gold" className="mt-6 w-full" loading={starting === 'DIAGNOSTICO'} onClick={() => start('DIAGNOSTICO', { count: 8 }, 'Diagnóstico de Português')}>Fazer diagnóstico agora</Button>
            <Button variant="ghost" className="mt-2 w-full" onClick={() => nav('/app')}>Pular por enquanto</Button>
          </div>
        )}
      </div>
    </div>
  )
}
const Nav = ({ onBack, onNext, disabled, nextLabel = 'Continuar', loading }: { onBack: () => void; onNext: () => void; disabled?: boolean; nextLabel?: string; loading?: boolean }) => (
  <div className="mt-8 flex gap-3"><Button variant="secondary" onClick={onBack}>Voltar</Button><Button className="flex-1" onClick={onNext} disabled={disabled} loading={loading}>{nextLabel}</Button></div>
)

// ============================================================ Escolha da modalidade
export function Modalidade() {
  const { user, setUser } = useAuth()
  const [mod, setMod] = useState<Modality | undefined>(user?.modality)
  const [dn, setDn] = useState(user?.district ?? '')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const nav = useNavigate()
  const save = async () => {
    setBusy(true)
    try { const u = await api.updateProfile({ modality: mod, district: dn }); setUser(u); toast({ tone: 'ok', title: 'Modalidade atualizada', text: `${MOD_LABEL[mod!]} · ${dn}` }); nav('/app') }
    catch (e) { toast({ tone: 'bad', title: 'Erro ao salvar', text: (e as Error).message }) } finally { setBusy(false) }
  }
  return (
    <div className="max-w-2xl">
      <PageHeader eyebrow="Configuração" title="Escolha da modalidade" subtitle="A modalidade define o treino específico, os simulados sugeridos e os avisos que aparecem para você." />
      <div className="grid gap-3 sm:grid-cols-2">{(['OFICIAL', 'PRACA'] as Modality[]).map((m) => (
        <button key={m} onClick={() => setMod(m)} className={cn('card p-5 text-left transition', mod === m ? 'ring-2 ring-gold-500' : 'hover:shadow-lift')}><div className="font-display text-lg font-bold">{MOD_LABEL[m]}</div><p className="mt-1 text-sm text-steel-600">{m === 'OFICIAL' ? 'Nível superior.' : 'Níveis fundamental e médio.'}</p>{mod === m && <Badge tone="gold" className="mt-3">Selecionada</Badge>}</button>
      ))}</div>
      <div className="mt-6 max-w-xs"><Field label="Distrito Naval de interesse" htmlFor="dn"><select id="dn" className="input" value={dn} onChange={(e) => setDn(e.target.value)}>{[...DISTRICTS, 'Ainda não sei'].map((d) => <option key={d}>{d}</option>)}</select></Field></div>
      <Button className="mt-6" onClick={save} loading={busy} disabled={!mod}>Salvar</Button>
    </div>
  )
}
