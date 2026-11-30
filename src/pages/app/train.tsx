import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Target, SlidersHorizontal, GraduationCap, Wrench, Shuffle, Sparkles, BookX, RotateCcw, Star, Zap, ChevronRight, Loader2 } from 'lucide-react'
import { api, type Difficulty, type Origin } from '../../data'
import { useAsync } from '../../lib/hooks'
import { useAuth } from '../../lib/auth'
import { Async, Badge, Button, Card, PageHeader, Segmented, Toggle, EmptyState } from '../../components/ui'
import { useStartTraining, Paywall } from './shared'
import { TOPICS } from '../../data/demo/content'
import { cn, MOD_LABEL, ORIGIN_LABEL } from '../../lib/format'

export function Treinar() {
  const { user } = useAuth()
  const { start, busy } = useStartTraining()
  const [quick, setQuick] = useState(10)
  const mod = user?.modality ?? 'OFICIAL'
  const modes = [
    { k: 'assunto', icon: Target, t: 'Treino por assunto', d: 'Escolha um conteúdo de Português.', to: '/app/treinar/assunto' },
    { k: 'pers', icon: SlidersHorizontal, t: 'Treino personalizado', d: 'Combine assuntos, origem, dificuldade e quantidade.', to: '/app/treinar/personalizado' },
    { k: 'mod', icon: mod === 'OFICIAL' ? GraduationCap : Wrench, t: `Específico ${MOD_LABEL[mod]}`, d: 'Questões no formato da sua modalidade.', run: () => start('MODALIDADE', { count: 10 }, `Treino ${MOD_LABEL[mod]}`, 'mod') },
    { k: 'misto', icon: Shuffle, t: 'Treino misto', d: 'Assuntos variados, como na prova.', run: () => start('MISTO', { count: 10 }, 'Treino misto', 'misto') },
    { k: 'ined', icon: Sparkles, t: 'Questões inéditas', d: 'Elaboradas com apoio de IA e revisadas pela equipe.', run: () => start('INEDITAS', { count: 10, origins: ['IA_INEDITA'] }, 'Questões inéditas', 'ined') },
    { k: 'err', icon: BookX, t: 'Só as erradas', d: 'Refaça as questões que você errou.', run: () => start('ERRADAS', { count: 10 }, 'Treino de erradas', 'err') },
    { k: 'rev', icon: RotateCcw, t: 'Revisão inteligente', d: 'O que está programado para revisar hoje.', to: '/app/revisao' },
    { k: 'fav', icon: Star, t: 'Favoritas', d: 'Treine as questões que você marcou.', run: () => start('FAVORITAS', { count: 15 }, 'Treino de favoritas', 'fav') },
  ]
  return (
    <div>
      <PageHeader eyebrow="Treinamento" title="Como você quer treinar hoje?" />
      <Paywall />
      <Card className="compass-bg mb-6 flex flex-col gap-4 bg-navy-900 p-5 text-white sm:flex-row sm:items-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500 text-navy-950"><Zap /></span>
        <div className="flex-1"><div className="font-display text-lg font-bold">Desafio rápido</div><p className="text-sm text-steel-300">Questões mistas valendo pontos para a sua sequência.</p></div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-xl bg-white/10 p-1">{[5, 10, 15].map((n) => <button key={n} onClick={() => setQuick(n)} className={cn('rounded-lg px-3 py-1.5 text-sm font-bold', quick === n ? 'bg-white text-navy-900' : 'text-steel-200')}>{n}</button>)}</div>
          <Button variant="gold" loading={busy === 'quick'} onClick={() => start('DESAFIO', { count: quick }, `Desafio rápido · ${quick} questões`, 'quick')}>Começar</Button>
        </div>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2">
        {modes.map((m) => {
          const inner = <><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-steel-50 text-navy-800">{busy === m.k ? <Loader2 className="h-5 w-5 animate-spin" /> : <m.icon className="h-5 w-5" />}</span><span className="flex-1"><span className="block font-semibold">{m.t}</span><span className="text-sm text-steel-500">{m.d}</span></span><ChevronRight className="h-5 w-5 text-steel-300" /></>
          const cls = 'card flex items-center gap-4 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lift'
          return m.to ? <Link key={m.k} to={m.to} className={cls}>{inner}</Link> : <button key={m.k} onClick={m.run} disabled={!!busy} className={cls}>{inner}</button>
        })}
      </div>
    </div>
  )
}

export function TreinoAssunto() {
  const st = useAsync(() => api.listTopics(), [])
  const [count, setCount] = useState(10)
  const { start, busy } = useStartTraining()
  return (
    <div>
      <PageHeader eyebrow="Treinamento" title="Treino por assunto" subtitle="Escolha o conteúdo. Assuntos sem questões ainda aparecem desativados." actions={<Segmented value={count} onChange={setCount} options={[5, 10, 15].map((n) => ({ value: n, label: `${n} questões` }))} />} />
      <Paywall />
      <Async state={st} rows={6}>{(topics) => (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <Card key={t.id} className={cn('flex flex-col p-4', !t.available && 'opacity-60')}>
              <div className="flex items-start justify-between gap-2"><div className="font-display font-bold leading-tight">{t.name}</div>{t.accuracy !== null && <Badge tone={t.accuracy >= 75 ? 'ok' : t.accuracy >= 55 ? 'warn' : 'bad'}>{t.accuracy}%</Badge>}</div>
              <div className="mt-1 text-xs text-steel-500">{t.available ? `${t.available} questões disponíveis` : 'Sem questões ainda'} · {t.answered} respondidas</div>
              {t.subtopics.length > 0 && <div className="mt-2 flex flex-wrap gap-1">{t.subtopics.map((s) => <span key={s.id} className="rounded-md bg-steel-50 px-1.5 py-0.5 text-[11px] text-steel-600">{s.name}</span>)}</div>}
              <Button className="mt-4" size="sm" variant={t.available ? 'primary' : 'secondary'} disabled={!t.available} loading={busy === t.id} onClick={() => start('ASSUNTO', { topicIds: [t.id], count }, `Treino · ${t.short}`, t.id)}>{t.available ? 'Treinar' : 'Em breve'}</Button>
            </Card>
          ))}
        </div>
      )}</Async>
    </div>
  )
}

export function TreinoPersonalizado() {
  const [topics, setTopics] = useState<string[]>([])
  const [diff, setDiff] = useState<Difficulty[]>([])
  const [origins, setOrigins] = useState<Origin[]>([])
  const [count, setCount] = useState(10)
  const [unseen, setUnseen] = useState(false)
  const [avail, setAvail] = useState<number | null>(null)
  const { start, busy } = useStartTraining()
  const tog = <T,>(xs: T[], x: T) => (xs.includes(x) ? xs.filter((y) => y !== x) : [...xs, x])
  useEffect(() => {
    setAvail(null)
    const t = setTimeout(() => api.countAvailable({ topicIds: topics, difficulty: diff, origins, count: 999, onlyUnseen: unseen }).then(setAvail).catch(() => setAvail(-1)), 250)
    return () => clearTimeout(t)
  }, [topics, diff, origins, unseen])
  const chip = (on: boolean) => cn('rounded-full border px-3 py-1.5 text-sm font-medium transition', on ? 'border-navy-900 bg-navy-900 text-white' : 'border-steel-200 bg-white text-steel-700 hover:border-steel-300')
  return (
    <div className="max-w-3xl">
      <PageHeader eyebrow="Treinamento" title="Treino personalizado" subtitle="Deixe um grupo vazio para incluir todos." />
      <Paywall />
      <Card className="space-y-6 p-5">
        <section><h2 className="label">Assuntos</h2><div className="flex flex-wrap gap-2">{TOPICS.map((t) => <button key={t.id} className={chip(topics.includes(t.id))} onClick={() => setTopics(tog(topics, t.id))}>{t.short}</button>)}</div></section>
        <section><h2 className="label">Dificuldade</h2><div className="flex flex-wrap gap-2">{([1, 2, 3] as Difficulty[]).map((d) => <button key={d} className={chip(diff.includes(d))} onClick={() => setDiff(tog(diff, d))}>{['', 'Fácil', 'Média', 'Difícil'][d]}</button>)}</div></section>
        <section><h2 className="label">Origem</h2><div className="flex flex-wrap gap-2">{(['RM2_OFICIAL', 'RM2_PRACA', 'OUTRO_MB', 'IA_INEDITA', 'DEMO'] as Origin[]).map((o) => <button key={o} className={chip(origins.includes(o))} onClick={() => setOrigins(tog(origins, o))}>{ORIGIN_LABEL[o]}</button>)}</div><p className="mt-2 text-xs text-steel-500">No protótipo só existem questões de demonstração (e inéditas que o admin aprovar).</p></section>
        <section><h2 className="label">Quantidade: {count}</h2><input type="range" min={5} max={30} step={5} value={count} onChange={(e) => setCount(+e.target.value)} className="w-full accent-gold-500" /></section>
        <Toggle checked={unseen} onChange={setUnseen} label="Somente questões que ainda não respondi" />
      </Card>
      <div className="sticky bottom-20 mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-lift lg:bottom-4">
        <span className="text-sm">{avail === null ? <span className="text-steel-400">Contando…</span> : avail < 0 ? <span className="text-bad-500">Erro ao contar</span> : <><b>{avail}</b> questões disponíveis{avail < count && avail > 0 && <span className="text-steel-500"> · o treino terá {avail}</span>}</>}</span>
        <Button disabled={!avail || avail < 1} loading={busy === 'p'} onClick={() => start('PERSONALIZADO', { topicIds: topics, difficulty: diff, origins, count, onlyUnseen: unseen }, 'Treino personalizado', 'p')}>Iniciar treino</Button>
      </div>
      {avail === 0 && <div className="mt-4"><EmptyState title="Nenhuma questão com esses filtros" text="Remova algum filtro para ampliar a seleção." /></div>}
    </div>
  )
}
