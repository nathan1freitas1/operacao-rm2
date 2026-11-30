import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Plus, Upload, FileSpreadsheet, CheckCircle2, AlertTriangle, Sparkles, ThumbsUp, ThumbsDown, FileText, Radio, Eye, EyeOff } from 'lucide-react'
import { api, type AdminQuestionRow, type AnswerKey, type Letter, type NoticeDoc, type RadarPost, type Modality } from '../../data'
import { useAsync } from '../../lib/hooks'
import { Async, Badge, Button, Card, EmptyState, Field, Modal, PageHeader, Tabs, Toggle, useToast, DemoNote, OriginBadge } from '../../components/ui'
import { TOPICS, topicName } from '../../data/demo/content'
import { cn, dateBR, MOD_LABEL, ORIGIN_LABEL } from '../../lib/format'

const QSTATUS: AdminQuestionRow['status'][] = ['EXTRAIDA', 'CLASSIFICADA', 'EM_REVISAO', 'VALIDADA', 'PUBLICADA', 'ANULADA', 'DESCARTADA']
const qTone = (s: string) => (s === 'PUBLICADA' ? 'ok' : s === 'ANULADA' || s === 'DESCARTADA' ? 'bad' : s === 'EM_REVISAO' ? 'warn' : 'steel') as 'ok' | 'bad' | 'warn' | 'steel'
const LETTERS: Letter[] = ['A', 'B', 'C', 'D', 'E']

// ============================================================ Questões
export function Questoes() {
  const [sp] = useSearchParams()
  const [f, setF] = useState({ search: sp.get('q') ?? '', status: 'ALL', origin: 'ALL', topicId: 'ALL' })
  const st = useAsync(() => api.admin.questions(f as never), [f.search, f.status, f.origin, f.topicId])
  const [edit, setEdit] = useState<AdminQuestionRow | null>(null)
  const blank = (): AdminQuestionRow => ({ id: `DEMO-NEW-${Date.now().toString().slice(-5)}`, origin: 'DEMO', source: 'Cadastro manual (demonstração)', modalities: ['OFICIAL', 'PRACA'], topicId: 'POR-12', difficulty: 2, stem: '', options: { A: '', B: '', C: '', D: '', E: '' }, answer: 'A', explanation: '', status: 'EXTRAIDA', reports: 0, updatedAt: new Date().toISOString() })
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Gestão de questões" subtitle="Inserir, editar, classificar e mudar a situação. Só questões PUBLICADAS chegam ao candidato." actions={<Button icon={<Plus className="h-4 w-4" />} onClick={() => setEdit(blank())}>Nova questão</Button>} />
      <Card className="mb-4 grid gap-3 p-4 md:grid-cols-4">
        <div className="relative md:col-span-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" /><input className="input pl-9" placeholder="ID ou texto" value={f.search} onChange={(e) => setF({ ...f, search: e.target.value })} /></div>
        <select className="input" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}><option value="ALL">Todas as situações</option>{QSTATUS.map((s) => <option key={s}>{s}</option>)}</select>
        <select className="input" value={f.origin} onChange={(e) => setF({ ...f, origin: e.target.value })}><option value="ALL">Todas as origens</option>{Object.entries(ORIGIN_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <select className="input" value={f.topicId} onChange={(e) => setF({ ...f, topicId: e.target.value })}><option value="ALL">Todos os assuntos</option>{TOPICS.map((t) => <option key={t.id} value={t.id}>{t.short}</option>)}</select>
      </Card>
      <Async state={st} empty={(xs) => !xs.length && <EmptyState title="Nenhuma questão encontrada" />}>{(xs) => (
        <Card className="overflow-x-auto"><table className="w-full min-w-[820px]"><thead><tr>{['ID', 'Enunciado', 'Assunto', 'Origem', 'Gab.', 'Situação', 'Reportes', ''].map((h) => <th key={h} className="table-th">{h}</th>)}</tr></thead>
          <tbody>{xs.map((q) => <tr key={q.id} className="hover:bg-steel-50"><td className="table-td whitespace-nowrap font-mono text-xs">{q.id}</td><td className="table-td max-w-sm"><span className="line-clamp-2">{q.stem}</span></td><td className="table-td">{topicName(q.topicId)}</td><td className="table-td"><OriginBadge origin={q.origin} /></td><td className="table-td font-bold">{q.annulled ? '—' : q.answer}</td><td className="table-td"><Badge tone={qTone(q.status)}>{q.status}</Badge></td><td className="table-td">{q.reports ? <Badge tone="bad">{q.reports}</Badge> : '0'}</td><td className="table-td"><Button size="sm" variant="secondary" onClick={() => setEdit(q)}>Editar</Button></td></tr>)}</tbody></table>
          <div className="px-4 py-3 text-xs text-steel-500">{xs.length} questões</div></Card>
      )}</Async>
      {edit && <QuestionEditor row={edit} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); st.reload() }} />}
    </div>
  )
}

function QuestionEditor({ row, onClose, onSaved }: { row: AdminQuestionRow; onClose: () => void; onSaved: () => void }) {
  const [q, setQ] = useState(row)
  const [tab, setTab] = useState<'conteudo' | 'class' | 'rastreio'>('conteudo')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const toast = useToast()
  const save = async () => { setBusy(true); setErr(null); try { await api.admin.saveQuestion(q); toast({ tone: 'ok', title: 'Questão salva', text: 'Revisão registrada na auditoria.' }); onSaved() } catch (e) { setErr((e as Error).message) } finally { setBusy(false) } }
  return (
    <Modal open wide onClose={onClose} title={`Questão ${q.id}`} footer={<><Button variant="secondary" onClick={onClose}>Cancelar</Button><Button loading={busy} onClick={save}>Salvar</Button></>}>
      <Tabs value={tab} onChange={setTab} tabs={[{ value: 'conteudo', label: 'Conteúdo' }, { value: 'class', label: 'Classificação e situação' }, { value: 'rastreio', label: 'Origem e rastreio' }]} />
      {tab === 'conteudo' && (
        <div className="space-y-4">
          <DemoNote>No banco definitivo haverá o texto ORIGINAL (imutável, como no PDF) e o texto TRATADO (este editor). Toda edição gera uma revisão.</DemoNote>
          <Field label="Enunciado"><textarea className="input min-h-[90px]" value={q.stem} onChange={(e) => setQ({ ...q, stem: e.target.value })} /></Field>
          {LETTERS.map((l) => (
            <div key={l} className="flex items-center gap-2"><button type="button" onClick={() => setQ({ ...q, answer: l })} className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold', q.answer === l ? 'bg-ok-500 text-white' : 'bg-steel-100 text-steel-600')} title="Marcar como gabarito">{l}</button><input className="input" value={q.options[l]} onChange={(e) => setQ({ ...q, options: { ...q.options, [l]: e.target.value } })} /></div>
          ))}
          <p className="text-xs text-steel-500">Toque na letra para marcar o gabarito. Gabarito atual: <b>{q.answer}</b>.</p>
          <Field label="Explicação da resposta"><textarea className="input min-h-[80px]" value={q.explanation} onChange={(e) => setQ({ ...q, explanation: e.target.value })} /></Field>
          <Field label="Bizu (opcional)"><input className="input" value={q.tip ?? ''} onChange={(e) => setQ({ ...q, tip: e.target.value })} /></Field>
        </div>
      )}
      {tab === 'class' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Assunto"><select className="input" value={q.topicId} onChange={(e) => setQ({ ...q, topicId: e.target.value })}>{TOPICS.map((t) => <option key={t.id} value={t.id}>{t.id} · {t.name}</option>)}</select></Field>
          <Field label="Dificuldade"><select className="input" value={q.difficulty} onChange={(e) => setQ({ ...q, difficulty: +e.target.value as 1 | 2 | 3 })}><option value={1}>Fácil</option><option value={2}>Média</option><option value={3}>Difícil</option></select></Field>
          <Field label="Modalidades"><div className="flex gap-3 pt-2">{(['OFICIAL', 'PRACA'] as Modality[]).map((m) => <label key={m} className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-navy-900" checked={q.modalities.includes(m)} onChange={(e) => setQ({ ...q, modalities: e.target.checked ? [...q.modalities, m] : q.modalities.filter((x) => x !== m) })} />{MOD_LABEL[m]}</label>)}</div></Field>
          <Field label="Situação"><select className="input" value={q.status} onChange={(e) => setQ({ ...q, status: e.target.value as AdminQuestionRow['status'], annulled: e.target.value === 'ANULADA' })}>{QSTATUS.map((s) => <option key={s}>{s}</option>)}</select></Field>
          <p className="text-xs text-steel-500 sm:col-span-2">Anulada continua no banco, fica fora do cálculo de desempenho e só aparece para estudo com aviso.</p>
        </div>
      )}
      {tab === 'rastreio' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Origem"><select className="input" value={q.origin} onChange={(e) => setQ({ ...q, origin: e.target.value as AdminQuestionRow['origin'] })}>{Object.entries(ORIGIN_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
          <Field label="Texto do selo de origem"><input className="input" value={q.source} onChange={(e) => setQ({ ...q, source: e.target.value })} /></Field>
          <Field label="Ano"><input className="input" type="number" value={q.year ?? ''} onChange={(e) => setQ({ ...q, year: +e.target.value || undefined })} /></Field>
          <Field label="Distrito Naval"><input className="input" value={q.district ?? ''} onChange={(e) => setQ({ ...q, district: e.target.value })} /></Field>
          <p className="text-xs text-steel-500 sm:col-span-2">Campos de rastreio completos (arquivo, página, gabarito-fonte) seguem a planilha BANCO_MESTRE_QUESTOES e entram na modelagem definitiva.</p>
        </div>
      )}
      {err && <p className="mt-4 rounded-xl bg-bad-50 px-3 py-2 text-sm text-bad-700" role="alert">{err}</p>}
    </Modal>
  )
}

// ============================================================ Importação de provas
export function Importacao() {
  const st = useAsync(() => api.admin.imports(), [])
  const [job, setJob] = useState<Awaited<ReturnType<typeof api.admin.previewImport>> | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const toast = useToast()
  const preview = async (name: string) => { setBusy('p'); try { setJob(await api.admin.previewImport(name)) } catch (e) { toast({ tone: 'bad', title: 'Falha na leitura', text: (e as Error).message }) } finally { setBusy(null) } }
  const confirm = async () => { if (!job) return; setBusy('c'); try { const j = await api.admin.confirmImport(job.id); toast({ tone: j.errors.length ? 'info' : 'ok', title: 'Importação concluída', text: `${j.ok} linhas importadas como EXTRAÍDAS; ${j.errors.length} com erro ficaram de fora.` }); setJob(null); st.reload() } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } finally { setBusy(null) } }
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Importação de provas" subtitle="Planilha no formato BANCO_MESTRE_QUESTOES → pré-visualização → relatório de erros por linha → confirmação." />
      <Card className="mb-6 flex flex-col items-center border-2 border-dashed border-steel-200 p-8 text-center" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) preview(f.name) }}>
        <FileSpreadsheet className="h-10 w-10 text-gold-600" />
        <p className="mt-3 font-semibold">Arraste a planilha aqui</p><p className="text-sm text-steel-500">.xlsx ou .csv · uma questão por linha</p>
        <input ref={input} type="file" accept=".xlsx,.csv" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) preview(f.name); e.target.value = '' }} />
        <div className="mt-4 flex flex-wrap justify-center gap-2"><Button icon={<Upload className="h-4 w-4" />} loading={busy === 'p'} onClick={() => input.current?.click()}>Escolher arquivo</Button><Button variant="secondary" onClick={() => preview('exemplo_prova_demo_B.xlsx')}>Usar arquivo de exemplo</Button></div>
        <p className="mt-3 text-xs text-steel-500">Demonstração: o conteúdo do arquivo não é lido; o sistema gera uma pré-visualização fictícia.</p>
      </Card>
      {job && (
        <Card className="mb-6 p-5 animate-fade-up">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><div className="font-display text-lg font-bold">Pré-visualização · {job.fileName}</div><div className="text-sm text-steel-600">Prova {job.examId} · {job.rows} linhas</div></div><div className="flex gap-2"><Badge tone="ok">{job.ok} válidas</Badge><Badge tone="bad">{job.errors.length} com erro</Badge></div></div>
          {job.errors.length > 0 && <div className="mt-4 overflow-x-auto"><table className="w-full"><thead><tr><th className="table-th">Linha</th><th className="table-th">Campo</th><th className="table-th">Problema</th></tr></thead><tbody>{job.errors.map((e) => <tr key={e.row + e.field}><td className="table-td">{e.row}</td><td className="table-td font-mono text-xs">{e.field}</td><td className="table-td">{e.message}</td></tr>)}</tbody></table></div>}
          <div className="mt-4 flex justify-end gap-2"><Button variant="secondary" onClick={() => setJob(null)}>Descartar</Button><Button loading={busy === 'c'} onClick={confirm}>Importar {job.ok} linhas válidas</Button></div>
        </Card>
      )}
      <h2 className="mb-3 font-display text-lg font-bold">Histórico de importações</h2>
      <Async state={st}>{(xs) => <Card className="divide-y divide-steel-100">{xs.map((j) => <div key={j.id} className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm"><div><b>{j.fileName}</b> <span className="text-steel-500">· {j.examId} · {dateBR(j.date)}</span></div><div className="flex items-center gap-2"><span className="text-xs text-steel-500">{j.ok}/{j.rows} linhas</span><Badge tone={j.status === 'IMPORTADO' ? 'ok' : j.status === 'COM ERROS' ? 'warn' : 'steel'}>{j.status}</Badge></div></div>)}</Card>}</Async>
    </div>
  )
}

// ============================================================ Gabaritos
export function Gabaritos() {
  const st = useAsync(() => api.admin.answerKeys(), [])
  const [add, setAdd] = useState(false)
  const [form, setForm] = useState({ type: 'RETIFICADO' as AnswerKey['type'], letters: 'ACDEDBXCED' })
  const toast = useToast()
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Gestão de gabaritos" subtitle="Preliminar, definitivo e retificado ficam registrados separadamente. Uma retificação é um novo registro, nunca uma edição." actions={<Button icon={<Plus className="h-4 w-4" />} onClick={() => setAdd(true)}>Registrar gabarito</Button>} />
      <Async state={st}>{(keys) => {
        const exams = [...new Set(keys.map((k) => k.examId))]
        return exams.map((ex) => {
          const ks = keys.filter((k) => k.examId === ex)
          const n = Math.max(...ks.map((k) => k.items.length))
          const vigente = [...ks].sort((a, b) => ['PRELIMINAR', 'DEFINITIVO', 'RETIFICADO'].indexOf(b.type) - ['PRELIMINAR', 'DEFINITIVO', 'RETIFICADO'].indexOf(a.type))[0]
          return (
            <Card key={ex} className="mb-6 overflow-x-auto p-5">
              <div className="mb-3 flex flex-wrap items-center gap-2"><h2 className="font-display text-lg font-bold">{ks[0].examName}</h2><Badge tone="demo">fictícia</Badge><span className="text-xs text-steel-500">Gabarito vigente: <b>{vigente.type}</b></span></div>
              <table className="w-full min-w-[620px] text-center"><thead><tr><th className="table-th">Gabarito</th>{Array.from({ length: n }, (_, i) => <th key={i} className="table-th text-center">{i + 1}</th>)}</tr></thead>
                <tbody>{ks.map((k) => <tr key={k.id}><td className="table-td text-left"><b>{k.type}</b><div className="text-xs text-steel-500">{dateBR(k.date)}</div></td>{k.items.map((it) => { const pre = ks.find((x) => x.type === 'PRELIMINAR')?.items.find((x) => x.n === it.n)?.letter; const div = k.type !== 'PRELIMINAR' && pre && pre !== it.letter; return <td key={it.n} className={cn('table-td font-bold', it.letter === 'ANULADA' && 'bg-bad-50 text-bad-700', div && it.letter !== 'ANULADA' && 'bg-warn-50 text-warn-700')}>{it.letter === 'ANULADA' ? 'X' : it.letter}</td> })}</tr>)}</tbody></table>
              <p className="mt-3 text-xs text-steel-500">Amarelo = diverge do preliminar · X vermelho = anulada.</p>
            </Card>
          )
        })
      }}</Async>
      <Modal open={add} onClose={() => setAdd(false)} title="Registrar gabarito · Prova de demonstração A" footer={<><Button variant="secondary" onClick={() => setAdd(false)}>Cancelar</Button><Button onClick={async () => { const items = form.letters.toUpperCase().split('').slice(0, 10).map((c, i) => ({ n: i + 1, letter: (c === 'X' ? 'ANULADA' : c) as Letter | 'ANULADA' })); if (items.length < 10 || items.some((x) => !['A', 'B', 'C', 'D', 'E', 'ANULADA'].includes(x.letter))) return toast({ tone: 'bad', title: 'Use 10 letras de A a E (X para anulada)' }); await api.admin.addAnswerKey({ examId: 'PRV-DEMO-A', examName: 'Prova de demonstração A (fictícia)', type: form.type, date: new Date().toISOString(), items }); toast({ tone: 'ok', title: 'Gabarito registrado' }); setAdd(false); st.reload() }}>Registrar</Button></>}>
        <div className="space-y-3"><Field label="Tipo"><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as AnswerKey['type'] })}><option>PRELIMINAR</option><option>DEFINITIVO</option><option>RETIFICADO</option></select></Field><Field label="Respostas 1–10" hint="10 letras seguidas; X = anulada."><input className="input font-mono tracking-[.4em]" maxLength={10} value={form.letters} onChange={(e) => setForm({ ...form, letters: e.target.value })} /></Field><p className="text-xs text-steel-500">Em produção: quem registra não pode aprovar a própria alteração (separação de funções).</p></div>
      </Modal>
    </div>
  )
}

// ============================================================ Classificação
export function Classificacao() {
  const st = useAsync(() => api.admin.classificationQueue(), [])
  const [pick, setPick] = useState<Record<string, string>>({})
  const toast = useToast()
  const act = async (id: string, topic: string | null, review: boolean) => { try { await api.admin.classify(id, topic, review); toast({ tone: 'ok', title: review ? 'Marcada como revisão necessária' : 'Questão classificada' }); st.reload() } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } }
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Classificação de conteúdos" subtitle="A IA sugere o assunto; a equipe confirma. Com dúvida, use “Revisão necessária” em vez de forçar." />
      <Tabs value="fila" onChange={() => {}} tabs={[{ value: 'fila', label: 'Fila de classificação' }]} />
      <Async state={st} empty={(xs) => !xs.length && <EmptyState title="Fila vazia" text="Importe uma prova para gerar novas questões a classificar." icon={<CheckCircle2 className="h-6 w-6" />} />}>{(xs) => (
        <div className="space-y-3">{xs.map((q) => (
          <Card key={q.id} className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-mono text-xs">{q.id}</span><Badge tone={qTone(q.status)}>{q.status}</Badge></div>
            <p className="mt-2 text-sm">{q.stem}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-steel-50 p-3 text-sm"><Sparkles className="h-4 w-4 text-gold-600" />Sugestão: <b>{topicName(q.suggestion.topicId)}</b><Badge tone={q.suggestion.confidence >= 0.7 ? 'ok' : 'warn'}>confiança {Math.round(q.suggestion.confidence * 100)}%</Badge></div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <select className="input w-auto" value={pick[q.id] ?? q.suggestion.topicId} onChange={(e) => setPick({ ...pick, [q.id]: e.target.value })}>{TOPICS.map((t) => <option key={t.id} value={t.id}>{t.id} · {t.short}</option>)}</select>
              <Button size="sm" onClick={() => act(q.id, pick[q.id] ?? q.suggestion.topicId, false)}>Confirmar</Button>
              <Button size="sm" variant="secondary" icon={<AlertTriangle className="h-4 w-4" />} onClick={() => act(q.id, null, true)}>Revisão necessária</Button>
            </div>
          </Card>
        ))}</div>
      )}</Async>
      <h2 className="mb-3 mt-8 font-display text-lg font-bold">Taxonomia em uso (proposta v0.1)</h2>
      <Card className="grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-3">{TOPICS.map((t) => <div key={t.id} className="text-sm"><span className="font-mono text-xs text-steel-500">{t.id}</span> {t.name}</div>)}</Card>
    </div>
  )
}

// ============================================================ Questões de IA
export function QuestoesIA() {
  const st = useAsync(() => api.admin.aiQuestions(), [])
  const [gen, setGen] = useState(false)
  const [g, setG] = useState({ topicId: 'POR-12', difficulty: 2, count: 3, modality: 'OFICIAL' as Modality })
  const [busy, setBusy] = useState(false)
  const [tab, setTab] = useState<'AGUARDANDO_REVISAO' | 'APROVADA' | 'REJEITADA'>('AGUARDANDO_REVISAO')
  const toast = useToast()
  const decide = async (id: string, d: 'APROVADA' | 'REJEITADA') => { try { await api.admin.reviewAi(id, d); toast({ tone: d === 'APROVADA' ? 'ok' : 'info', title: d === 'APROVADA' ? 'Aprovada e publicada' : 'Rejeitada', text: d === 'APROVADA' ? 'Já aparece no modo “Questões inéditas” do candidato.' : undefined }); st.reload() } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } }
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Gestão de questões de IA" subtitle="Geração em lote no backend → checagens automáticas → revisão humana obrigatória. Nada é publicado sem aprovação." actions={<Button icon={<Sparkles className="h-4 w-4" />} onClick={() => setGen(true)}>Gerar lote</Button>} />
      <DemoNote>Conteúdo das questões de IA abaixo é ilustrativo. A geração real usará a API de IA pelo servidor, com a chave protegida.</DemoNote>
      <div className="mt-4"><Tabs value={tab} onChange={setTab} tabs={[{ value: 'AGUARDANDO_REVISAO', label: 'Aguardando revisão' }, { value: 'APROVADA', label: 'Aprovadas' }, { value: 'REJEITADA', label: 'Rejeitadas' }]} /></div>
      <Async state={st} empty={(xs) => !xs.filter((x) => x.status === tab).length && <EmptyState title="Nada aqui" />}>{(xs) => (
        <div className="space-y-4">{xs.filter((x) => x.status === tab).map((a) => {
          const blindOk = a.blindSolve.every((l) => l === a.answer); const low = Object.entries(a.rubric).filter(([, v]) => v < 4)
          return (
            <Card key={a.id} className="p-5">
              <div className="flex flex-wrap items-center gap-2"><span className="font-mono text-xs">{a.id}</span><Badge tone="gold">Inédita IA</Badge><Badge tone="steel">{topicName(a.topicId)}</Badge><span className="text-xs text-steel-500">{a.model} · {dateBR(a.createdAt)}</span></div>
              <p className="mt-3 font-medium">{a.stem}</p>
              <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">{LETTERS.map((l) => <li key={l} className={cn('rounded-lg px-2 py-1', l === a.answer && 'bg-ok-50 font-semibold text-ok-700')}>{l}) {a.options[l]}</li>)}</ul>
              <p className="mt-2 text-sm text-steel-600"><b>Justificativa:</b> {a.rationale}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className={cn('rounded-xl p-3 text-sm', blindOk ? 'bg-ok-50' : 'bg-bad-50')}><div className="label">Resolução cega (3×)</div>{a.blindSolve.join(' · ')} {blindOk ? '✓ concorda' : '✗ diverge do gabarito'}</div>
                <div className={cn('rounded-xl p-3 text-sm', low.length ? 'bg-warn-50' : 'bg-ok-50')}><div className="label">Rubrica (1–5)</div>{Object.entries(a.rubric).map(([k, v]) => <span key={k} className={cn('mr-2', v < 4 && 'font-bold text-warn-700')}>{k} {v}</span>)}</div>
                <div className={cn('rounded-xl p-3 text-sm', a.similarity > 0.75 ? 'bg-bad-50' : 'bg-ok-50')}><div className="label">Similaridade com o banco</div>{Math.round(a.similarity * 100)}% {a.similarity > 0.75 ? '· possível duplicata' : ''}</div>
              </div>
              {a.status === 'AGUARDANDO_REVISAO' && <div className="mt-4 flex gap-2"><Button size="sm" icon={<ThumbsUp className="h-4 w-4" />} onClick={() => decide(a.id, 'APROVADA')}>Aprovar e publicar</Button><Button size="sm" variant="secondary" icon={<ThumbsDown className="h-4 w-4" />} onClick={() => decide(a.id, 'REJEITADA')}>Rejeitar</Button></div>}
            </Card>
          )
        })}</div>
      )}</Async>
      <Modal open={gen} onClose={() => setGen(false)} title="Gerar lote de questões inéditas" footer={<><Button variant="secondary" onClick={() => setGen(false)}>Cancelar</Button><Button loading={busy} onClick={async () => { setBusy(true); try { const xs = await api.admin.generateAiBatch(g); toast({ tone: 'ok', title: `${xs.length} questões geradas`, text: 'Foram para a fila de revisão.' }); setGen(false); setTab('AGUARDANDO_REVISAO'); st.reload() } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } finally { setBusy(false) } }}>Gerar</Button></>}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Assunto"><select className="input" value={g.topicId} onChange={(e) => setG({ ...g, topicId: e.target.value })}>{TOPICS.map((t) => <option key={t.id} value={t.id}>{t.short}</option>)}</select></Field>
          <Field label="Modalidade"><select className="input" value={g.modality} onChange={(e) => setG({ ...g, modality: e.target.value as Modality })}><option value="OFICIAL">RM2 Oficial</option><option value="PRACA">RM2 Praça</option></select></Field>
          <Field label="Dificuldade"><select className="input" value={g.difficulty} onChange={(e) => setG({ ...g, difficulty: +e.target.value })}><option value={1}>Fácil</option><option value={2}>Média</option><option value={3}>Difícil</option></select></Field>
          <Field label="Quantidade (máx. 5 na demo)"><input className="input" type="number" min={1} max={5} value={g.count} onChange={(e) => setG({ ...g, count: +e.target.value })} /></Field>
        </div>
      </Modal>
    </div>
  )
}

// ============================================================ Editais
export function Editais() {
  const st = useAsync(() => api.admin.notices(), [])
  const [add, setAdd] = useState<NoticeDoc | null>(null)
  const [v, setV] = useState({ label: '', date: '', file: '', note: '' })
  const toast = useToast()
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Gestão de editais" subtitle="Cada edital tem versões (aviso, anexos, retificações). Só o marcado como VIGENTE alimenta o Guia e o futuro Assistente do edital." />
      <Async state={st}>{(xs) => (
        <div className="space-y-4">{xs.map((n) => (
          <Card key={n.id} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><div className="flex flex-wrap items-center gap-2"><FileText className="h-5 w-5 text-gold-600" /><h2 className="font-display text-lg font-bold">{n.title}</h2>{n.real ? <Badge tone="navy">Documento real (Lote 01)</Badge> : <Badge tone="demo">Exemplo fictício</Badge>}</div>
                <div className="mt-1 text-sm text-steel-600">{MOD_LABEL[n.modality]} · {n.district} · nº {n.number} · {dateBR(n.date)}</div></div>
              <select className="input w-auto" value={n.status} onChange={async (e) => { await api.admin.setNoticeStatus(n.id, e.target.value as NoticeDoc['status']); toast({ tone: 'ok', title: 'Situação atualizada' }); st.reload() }}>{['VIGENTE', 'EM ANDAMENTO', 'ENCERRADO', 'NÃO VIGENTE'].map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            <ul className="mt-4 divide-y divide-steel-100 rounded-xl border border-steel-100">{n.versions.map((x) => <li key={x.id} className="p-3 text-sm"><div className="font-medium">{x.label} <span className="text-steel-400">· {dateBR(x.date)}</span></div><div className="text-xs text-steel-500">{x.file}</div>{x.note && <div className="mt-1 text-xs">{x.note}</div>}</li>)}</ul>
            <Button size="sm" variant="secondary" className="mt-3" icon={<Plus className="h-4 w-4" />} onClick={() => { setAdd(n); setV({ label: '', date: new Date().toISOString().slice(0, 10), file: '', note: '' }) }}>Nova versão / anexo / retificação</Button>
          </Card>
        ))}</div>
      )}</Async>
      <Modal open={!!add} onClose={() => setAdd(null)} title={`Nova versão · ${add?.number}`} footer={<><Button variant="secondary" onClick={() => setAdd(null)}>Cancelar</Button><Button onClick={async () => { if (!v.label || !v.file) return toast({ tone: 'bad', title: 'Informe descrição e arquivo' }); await api.admin.addNoticeVersion(add!.id, v); toast({ tone: 'ok', title: 'Versão registrada' }); setAdd(null); st.reload() }}>Registrar</Button></>}>
        <div className="space-y-3"><Field label="Descrição"><input className="input" placeholder="Ex.: Anexo IV — Programa da prova" value={v.label} onChange={(e) => setV({ ...v, label: e.target.value })} /></Field><Field label="Data do documento"><input type="date" className="input" value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} /></Field><Field label="Nome original do arquivo"><input className="input" value={v.file} onChange={(e) => setV({ ...v, file: e.target.value })} /></Field><Field label="Observação"><textarea className="input" value={v.note} onChange={(e) => setV({ ...v, note: e.target.value })} /></Field></div>
      </Modal>
    </div>
  )
}

// ============================================================ Radar de comunicados
export function RadarAdmin() {
  const st = useAsync(() => api.admin.radar(), [])
  const empty: Omit<RadarPost, 'id'> & { id?: string } = { kind: 'COMUNICADO', title: '', body: '', date: new Date().toISOString().slice(0, 10), source: '', process: '', demo: true, published: false }
  const [edit, setEdit] = useState<(Omit<RadarPost, 'id'> & { id?: string }) | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const toast = useToast()
  const save = async (p: Omit<RadarPost, 'id'> & { id?: string }) => { setErr(null); try { await api.admin.saveRadar(p); toast({ tone: 'ok', title: p.published ? 'Publicado no Radar' : 'Rascunho salvo' }); setEdit(null); st.reload() } catch (e) { setErr((e as Error).message) } }
  return (
    <div>
      <PageHeader eyebrow="Conteúdo" title="Radar de comunicados" subtitle="Publicação manual. Toda atualização precisa de fonte, data e processo seletivo. Sem monitoramento automático nesta fase." actions={<Button icon={<Plus className="h-4 w-4" />} onClick={() => setEdit(empty)}>Novo aviso</Button>} />
      <Async state={st}>{(xs) => (
        <Card className="divide-y divide-steel-100">{xs.map((r) => (
          <div key={r.id} className="flex flex-wrap items-center gap-3 p-4">
            <Radio className="h-5 w-5 text-gold-600" />
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><b className="text-sm">{r.title}</b><Badge tone="steel">{r.kind}</Badge>{r.demo && <Badge tone="demo">exemplo</Badge>}</div><div className="text-xs text-steel-500">{dateBR(r.date)} · {r.source} · {r.process}</div></div>
            <Badge tone={r.published ? 'ok' : 'warn'}>{r.published ? 'Publicado' : 'Rascunho'}</Badge>
            <Button size="sm" variant="ghost" icon={r.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />} onClick={() => save({ ...r, published: !r.published })}>{r.published ? 'Despublicar' : 'Publicar'}</Button>
            <Button size="sm" variant="secondary" onClick={() => setEdit(r)}>Editar</Button>
          </div>
        ))}</Card>
      )}</Async>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? 'Editar aviso' : 'Novo aviso'} footer={<><Button variant="secondary" onClick={() => setEdit(null)}>Cancelar</Button><Button variant="secondary" onClick={() => save({ ...edit!, published: false })}>Salvar rascunho</Button><Button onClick={() => save({ ...edit!, published: true })}>Publicar</Button></>}>
        {edit && <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3"><Field label="Tipo"><select className="input" value={edit.kind} onChange={(e) => setEdit({ ...edit, kind: e.target.value as RadarPost['kind'] })}>{['EDITAL', 'RETIFICAÇÃO', 'INSCRIÇÕES', 'COMUNICADO', 'RESULTADO', 'CRONOGRAMA', 'PLATAFORMA'].map((k) => <option key={k}>{k}</option>)}</select></Field><Field label="Data"><input type="date" className="input" value={edit.date.slice(0, 10)} onChange={(e) => setEdit({ ...edit, date: e.target.value })} /></Field></div>
          <Field label="Título"><input className="input" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} /></Field>
          <Field label="Texto"><textarea className="input min-h-[90px]" value={edit.body} onChange={(e) => setEdit({ ...edit, body: e.target.value })} /></Field>
          <Field label="Fonte (obrigatória)" hint="Link ou identificação do documento oficial."><input className="input" value={edit.source} onChange={(e) => setEdit({ ...edit, source: e.target.value })} /></Field>
          <Field label="Processo seletivo (obrigatório)"><input className="input" placeholder="Ex.: AC 05/2026 · Oficiais · 1º DN" value={edit.process} onChange={(e) => setEdit({ ...edit, process: e.target.value })} /></Field>
          <Toggle checked={edit.demo} onChange={(v) => setEdit({ ...edit, demo: v })} label="Marcar como exemplo (demonstração)" />
          {err && <p className="rounded-xl bg-bad-50 px-3 py-2 text-sm text-bad-700" role="alert">{err}</p>}
        </div>}
      </Modal>
    </div>
  )
}
