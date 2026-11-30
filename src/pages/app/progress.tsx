import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Flag, Zap, Target, Timer, Award, Compass, Flame, Lock, RotateCcw, BookX, Star, ChevronRight, Radio, Trophy, Clock, Info } from 'lucide-react'
import { api } from '../../data'
import { useAsync } from '../../lib/hooks'
import { Async, Badge, Button, Card, EmptyState, PageHeader, Progress, Stat, Tabs, useToast } from '../../components/ui'
import { BarList, Columns, TopicMap } from '../../components/charts'
import { useStartTraining, Paywall } from './shared'
import { TOPICS, topicName } from '../../data/demo/content'
import { cn, dateBR, ORIGIN_LABEL } from '../../lib/format'

// ============================================================ Desafios e gamificação
export function Desafios() {
  const st = useAsync(() => api.getGamification(), [])
  return (
    <div>
      <PageHeader eyebrow="Gamificação" title="Desafios e conquistas" subtitle="Pontos por questão: 10 no acerto, 2 no erro (o esforço conta). Desafios e simulados dão bônus." />
      <Async state={st} rows={5}>{(g) => (
        <div className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="compass-bg bg-navy-900 p-5 text-white lg:col-span-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-gold-400">Nível {g.level.n}</div>
              <div className="font-display text-2xl font-bold">{g.level.name}</div>
              <div className="mt-1 text-sm text-steel-300">{g.points} pontos{g.nextLevel ? ` · próximo: ${g.nextLevel.name} em ${g.nextLevel.min} pts` : ' · nível máximo'}</div>
              {g.nextLevel && <Progress className="mt-3 bg-white/10" value={g.points - g.level.min} max={g.nextLevel.min - g.level.min} />}
              <div className="mt-5 flex gap-1 overflow-x-auto">{g.levels.map((l) => <div key={l.n} className={cn('min-w-[90px] flex-1 rounded-xl px-2 py-2 text-center text-[11px]', l.n <= g.level.n ? 'bg-gold-500/20 text-gold-200' : 'bg-white/5 text-steel-400')}><div className="font-bold">{l.n}</div>{l.name}</div>)}</div>
            </Card>
            <Card className="p-5">
              <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><Flame /></span><div><div className="font-display text-2xl font-bold">{g.streak} dias</div><div className="text-xs text-steel-500">sequência atual · melhor: {g.bestStreak}</div></div></div>
              <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">{g.week.map((d, i) => <div key={i}><div className={cn('mx-auto grid h-9 w-9 place-items-center rounded-full text-xs font-bold', d.goalMet ? 'bg-gold-500 text-navy-950' : d.answered ? 'bg-steel-200 text-navy-800' : 'bg-steel-50 text-steel-300')}>{d.answered || '·'}</div><div className="mt-1 text-[10px] uppercase text-steel-500">{d.day}</div></div>)}</div>
              <p className="mt-3 text-xs text-steel-500">Dourado = meta diária cumprida.</p>
            </Card>
          </div>

          {(['DIÁRIO', 'SEMANAL'] as const).map((p) => (
            <section key={p}>
              <h2 className="mb-3 font-display text-lg font-bold">Desafios {p === 'DIÁRIO' ? 'de hoje' : 'da semana'}</h2>
              <div className="grid gap-3 sm:grid-cols-3">{g.challenges.filter((c) => c.period === p).map((c) => (
                <Card key={c.id} className={cn('p-4', c.done && 'ring-1 ring-ok-500/40')}>
                  <div className="flex items-start justify-between gap-2"><div className="font-semibold">{c.title}</div><Badge tone={c.done ? 'ok' : 'gold'}>{c.done ? 'Concluído' : `+${c.reward}`}</Badge></div>
                  <p className="mt-1 text-sm text-steel-500">{c.description}</p>
                  <Progress className="mt-3" value={c.progress} max={c.target} tone={c.done ? 'ok' : 'gold'} /><div className="mt-1 text-xs text-steel-500">{c.progress}/{c.target}</div>
                </Card>
              ))}</div>
            </section>
          ))}

          <section>
            <h2 className="mb-3 font-display text-lg font-bold">Conquistas</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{g.achievements.map((a) => {
              const I = ({ Flag, Zap, Target, Timer, Award, Flame, Compass, RotateCcw } as Record<string, React.ComponentType<{ className?: string }>>)[a.icon] ?? Trophy
              return (
                <Card key={a.id} className={cn('p-4 text-center', !a.unlockedAt && 'opacity-60')}>
                  <div className={cn('mx-auto grid h-12 w-12 place-items-center rounded-2xl', a.unlockedAt ? 'bg-navy-900 text-gold-400' : 'bg-steel-100 text-steel-400')}>{a.unlockedAt ? <I className="h-6 w-6" /> : <Lock className="h-5 w-5" />}</div>
                  <div className="mt-2 text-sm font-semibold">{a.title}</div><div className="text-xs text-steel-500">{a.description}</div>
                  {a.unlockedAt && <div className="mt-1 text-[11px] text-gold-700">{dateBR(a.unlockedAt)}</div>}
                </Card>
              )
            })}</div>
          </section>
        </div>
      )}</Async>
    </div>
  )
}

// ============================================================ Meu desempenho
export function Desempenho() {
  const st = useAsync(() => api.getPerformance(), [])
  const [tab, setTab] = useState<'geral' | 'assunto' | 'simulados'>('geral')
  const { start } = useStartTraining()
  return (
    <div>
      <PageHeader eyebrow="Análise" title="Meu desempenho" subtitle="Calculado a partir das suas respostas. Não é previsão de aprovação." />
      <Tabs value={tab} onChange={setTab} tabs={[{ value: 'geral', label: 'Visão geral' }, { value: 'assunto', label: 'Por assunto' }, { value: 'simulados', label: 'Simulados' }]} />
      <Async state={st} rows={4} empty={(p) => !p.totalAnswered && <EmptyState title="Ainda sem dados" text="Responda algumas questões para ver seu desempenho aqui." action={<Link to="/app/treinar"><Button>Começar a treinar</Button></Link>} />}>{(p) => (
        <>
          {tab === 'geral' && (
            <div className="space-y-6 animate-fade-up">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <Stat label="Respondidas" value={p.totalAnswered} />
                <Stat label="Acerto" value={`${p.accuracy}%`} />
                <Stat label="Tempo médio" value={`${Math.round(p.avgTimeMs / 1000)}s`} hint="por questão" icon={<Clock className="h-4 w-4" />} />
                <Stat label="Simulados" value={p.simulados.length} />
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                <Card className="p-5"><h2 className="font-display text-lg font-bold">Evolução semanal</h2><p className="mb-2 text-xs text-steel-500">Colunas: questões respondidas · linha: % de acerto</p><Columns data={p.weekly.map((w) => ({ label: w.label, value: w.total, line: w.total ? w.accuracy : null }))} lineKey="line" /></Card>
                <Card className="p-5"><h2 className="font-display text-lg font-bold">Evolução mensal</h2><p className="mb-2 text-xs text-steel-500">Colunas: questões respondidas · linha: % de acerto</p><Columns data={p.monthly.map((w) => ({ label: w.label, value: w.total, line: w.total ? w.accuracy : null }))} lineKey="line" /></Card>
              </div>
              <Card className="p-5"><h2 className="mb-4 font-display text-lg font-bold">Desempenho por origem</h2><BarList items={p.byOrigin.map((o) => ({ label: ORIGIN_LABEL[o.origin], value: Math.round((o.correct / o.total) * 100), sub: `(${o.total})` }))} /><p className="mt-3 text-xs text-steel-500">Quando o banco real entrar, aqui aparecem separados: provas antigas, outros concursos e questões inéditas.</p></Card>
            </div>
          )}
          {tab === 'assunto' && (
            <div className="space-y-6 animate-fade-up">
              <Card className="p-5"><h2 className="font-display text-lg font-bold">Mapa por assunto</h2><p className="mb-4 text-xs text-steel-500">Verde ≥ 75% · amarelo 55–74% · vermelho &lt; 55%. Toque para treinar o assunto.</p>
                <TopicMap items={TOPICS.map((t) => { const s = p.byTopic.find((b) => b.topicId === t.id); return { id: t.id, label: t.short, total: s?.total ?? 0, accuracy: s ? Math.round((s.correct / s.total) * 100) : null } })} onPick={(tid) => start('ASSUNTO', { topicIds: [tid], count: 10 }, `Treino · ${topicName(tid)}`, tid)} />
              </Card>
              <Card className="p-5"><h2 className="mb-4 font-display text-lg font-bold">Acertos e erros por assunto</h2>
                <div className="overflow-x-auto"><table className="w-full min-w-[480px]"><thead><tr><th className="table-th">Assunto</th><th className="table-th">Acertos</th><th className="table-th">Erros</th><th className="table-th">%</th><th className="table-th">Tempo médio</th></tr></thead>
                  <tbody>{[...p.byTopic].sort((a, b) => a.correct / a.total - b.correct / b.total).map((b) => <tr key={b.topicId}><td className="table-td font-medium">{topicName(b.topicId)}</td><td className="table-td text-ok-700">{b.correct}</td><td className="table-td text-bad-700">{b.total - b.correct}</td><td className="table-td">{Math.round((b.correct / b.total) * 100)}%</td><td className="table-td">{Math.round(b.avgTimeMs / 1000)}s</td></tr>)}</tbody></table></div>
              </Card>
            </div>
          )}
          {tab === 'simulados' && (
            <div className="animate-fade-up">{p.simulados.length ? (
              <Card className="p-5"><h2 className="mb-2 font-display text-lg font-bold">Histórico de simulados</h2><Columns data={p.simulados.map((s) => ({ label: dateBR(s.date).slice(0, 5), value: s.percent }))} />
                <ul className="mt-4 divide-y divide-steel-100">{p.simulados.map((s) => <li key={s.id}><Link to={`/app/simulados/${s.id}/resultado`} className="flex items-center justify-between py-3 text-sm hover:bg-steel-50"><span>{s.title} · {dateBR(s.date)}</span><span className="flex items-center gap-2 font-semibold">{s.percent}%<ChevronRight className="h-4 w-4 text-steel-300" /></span></Link></li>)}</ul></Card>
            ) : <EmptyState title="Nenhum simulado concluído" action={<Link to="/app/simulados"><Button>Fazer simulado</Button></Link>} />}</div>
          )}
        </>
      )}</Async>
    </div>
  )
}

// ============================================================ Revisão inteligente
export function Revisao() {
  const st = useAsync(() => api.listReview(), [])
  const { start, busy } = useStartTraining()
  return (
    <div>
      <PageHeader eyebrow="Revisão" title="Revisão inteligente" subtitle="Cada questão errada volta para revisão. Acertou na revisão? Ela volta em 1, 3, 7 e 15 dias. Errou? Recomeça." />
      <Paywall />
      <Async state={st} empty={(xs) => !xs.length && <EmptyState title="Nada para revisar" text="Quando você errar uma questão, ela aparece aqui no momento certo de rever." icon={<RotateCcw className="h-6 w-6" />} action={<Link to="/app/treinar"><Button>Treinar agora</Button></Link>} />}>{(xs) => {
        const due = xs.filter((x) => x.due)
        return (
          <div className="space-y-6">
            <Card className="flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center">
              <div className="flex-1"><div className="font-display text-3xl font-bold">{due.length}</div><div className="text-sm text-steel-600">questões para revisar hoje · {xs.length - due.length} programadas</div></div>
              <Button size="lg" variant="gold" disabled={!due.length} loading={busy === 'REVISAO'} onClick={() => start('REVISAO', { count: due.length }, 'Revisão inteligente')}>Revisar agora</Button>
            </Card>
            <div className="flex items-start gap-2 rounded-xl bg-steel-50 p-3 text-xs text-steel-600"><Info className="h-4 w-4 shrink-0" />Caixa = etapa da revisão (1 a 4). Na caixa 5 a questão sai da revisão.</div>
            <Card className="divide-y divide-steel-100">{xs.map(({ item, question, due }) => (
              <Link key={item.questionId} to={`/app/questao/${question.id}`} className="flex items-center gap-3 p-4 hover:bg-steel-50">
                <span className={cn('grid h-9 w-9 place-items-center rounded-xl text-xs font-bold', due ? 'bg-gold-500 text-navy-950' : 'bg-steel-100 text-steel-500')}>{item.box}</span>
                <span className="flex-1"><span className="block text-sm font-medium">{topicName(question.topicId)} · {question.id}</span><span className="line-clamp-1 text-xs text-steel-500">{question.stem}</span></span>
                <Badge tone={due ? 'gold' : 'steel'}>{due ? 'Hoje' : dateBR(item.dueAt)}</Badge>
              </Link>
            ))}</Card>
          </div>
        )
      }}</Async>
    </div>
  )
}

// ============================================================ Caderno de erros
export function Erros() {
  const st = useAsync(() => api.listWrong(), [])
  const [topic, setTopic] = useState('ALL')
  const { start, busy } = useStartTraining()
  return (
    <div>
      <PageHeader eyebrow="Revisão" title="Caderno de erros" subtitle="Todas as questões que você errou, com a sua última resposta." />
      <Async state={st} empty={(xs) => !xs.length && <EmptyState title="Caderno vazio" text="Nenhum erro registrado ainda. Bom sinal, ou hora de treinar." icon={<BookX className="h-6 w-6" />} action={<Link to="/app/treinar"><Button>Treinar</Button></Link>} />}>{(xs) => {
        const topics = [...new Set(xs.map((x) => x.question.topicId))]
        const list = xs.filter((x) => topic === 'ALL' || x.question.topicId === topic)
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <select className="input w-auto" value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Filtrar por assunto"><option value="ALL">Todos os assuntos ({xs.length})</option>{topics.map((t) => <option key={t} value={t}>{topicName(t)}</option>)}</select>
              <Button loading={busy === 'ERRADAS'} onClick={() => start('ERRADAS', { count: Math.min(15, list.length), topicIds: topic === 'ALL' ? [] : [topic] }, 'Treino de erradas')}>Treinar só as erradas</Button>
            </div>
            <Card className="divide-y divide-steel-100">{list.map((w) => (
              <Link key={w.question.id} to={`/app/questao/${w.question.id}`} className="flex items-center gap-3 p-4 hover:bg-steel-50">
                <span className="flex-1"><span className="block text-sm font-medium">{topicName(w.question.topicId)} <span className="text-steel-400">· {w.question.id}</span></span><span className="line-clamp-1 text-xs text-steel-500">{w.question.stem}</span></span>
                <span className="text-right text-xs"><span className="block text-bad-700">marcou {w.lastChosen} · certa {w.question.answer}</span><span className="text-steel-400">{w.times}× · {dateBR(w.lastAt)}</span></span><ChevronRight className="h-4 w-4 text-steel-300" />
              </Link>
            ))}</Card>
          </div>
        )
      }}</Async>
    </div>
  )
}

// ============================================================ Favoritas
export function Favoritas() {
  const st = useAsync(() => api.listFavorites(), [])
  const toast = useToast()
  const { start, busy } = useStartTraining()
  return (
    <div>
      <PageHeader eyebrow="Revisão" title="Questões favoritas" actions={st.data?.length ? <Button loading={busy === 'FAVORITAS'} onClick={() => start('FAVORITAS', { count: 15 }, 'Treino de favoritas')}>Treinar favoritas</Button> : undefined} />
      <Async state={st} empty={(xs) => !xs.length && <EmptyState title="Nenhuma favorita" text="Toque na estrela durante um treino para guardar uma questão aqui." icon={<Star className="h-6 w-6" />} />}>{(xs) => (
        <Card className="divide-y divide-steel-100">{xs.map((q) => (
          <div key={q.id} className="flex items-center gap-3 p-4">
            <Link to={`/app/questao/${q.id}`} className="flex-1"><span className="block text-sm font-medium">{topicName(q.topicId)} <span className="text-steel-400">· {q.id}</span></span><span className="line-clamp-1 text-xs text-steel-500">{q.stem}</span></Link>
            <Button size="sm" variant="ghost" aria-label="Remover das favoritas" onClick={async () => { await api.toggleFavorite(q.id); st.setData(xs.filter((x) => x.id !== q.id)); toast({ tone: 'ok', title: 'Removida das favoritas' }) }}><Star className="h-4 w-4 fill-gold-500 text-gold-500" /></Button>
          </div>
        ))}</Card>
      )}</Async>
    </div>
  )
}

// ============================================================ Radar
export function Radar() {
  const st = useAsync(() => api.listRadar(), [])
  return (
    <div className="max-w-3xl">
      <PageHeader eyebrow="Radar Naval" title="Avisos e atualizações" subtitle="Cada aviso traz fonte, data e processo seletivo. Confira sempre o documento oficial." />
      <Async state={st} empty={(xs) => !xs.length && <EmptyState title="Sem avisos" icon={<Radio className="h-6 w-6" />} />}>{(xs) => (
        <div className="space-y-3">{xs.map((r) => (
          <Card key={r.id} className="p-5">
            <div className="flex flex-wrap items-center gap-2"><Badge tone="navy">{r.kind}</Badge>{r.demo && <Badge tone="demo">Exemplo</Badge>}<span className="text-xs text-steel-500">{dateBR(r.date)}</span></div>
            <h2 className="mt-2 font-display font-bold">{r.title}</h2><p className="mt-1 text-sm text-steel-600">{r.body}</p>
            <p className="mt-3 text-xs text-steel-500">Fonte: {r.source} · Processo: {r.process}</p>
          </Card>
        ))}</div>
      )}</Async>
    </div>
  )
}
