import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Users as UsersIcon, CreditCard, TrendingUp, Flag, Sparkles, Activity, Search, ShieldPlus } from 'lucide-react'
import { api, type AdminUserRow, type Modality, type ModalityRow, type Plan, type SubscriptionStatus } from '../../data'
import { useAsync } from '../../lib/hooks'
import { Async, Badge, Button, Card, EmptyState, Field, Modal, PageHeader, Stat, Toggle, useToast, DemoNote } from '../../components/ui'
import { BarList, Columns } from '../../components/charts'
import { topicName } from '../../data/demo/content'
import { brl, dateBR, dateTimeBR, MOD_LABEL, STATUS_LABEL } from '../../lib/format'

const statusTone = (s: SubscriptionStatus) => (s === 'ACTIVE' ? 'ok' : s === 'TRIAL' ? 'gold' : s === 'PAST_DUE' || s === 'PENDING' ? 'warn' : 'bad') as 'ok' | 'gold' | 'warn' | 'bad'

// ============================================================ Dashboard
export function Dashboard() {
  const k = useAsync(() => api.admin.kpis(), [])
  const audit = useAsync(() => api.admin.audit(), [])
  return (
    <div>
      <PageHeader eyebrow="Administração" title="Dashboard" subtitle="Visão geral da operação. Todos os números desta tela são de demonstração." />
      <Async state={k} rows={3}>{(x) => (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="Usuários" value={x.users} icon={<UsersIcon className="h-4 w-4" />} hint={`${x.trials} em teste grátis`} />
            <Stat label="Assinantes ativos" value={x.active} icon={<CreditCard className="h-4 w-4" />} hint={`MRR ${brl(x.mrr)}`} />
            <Stat label="Conversão do teste" value={`${x.conversion}%`} icon={<TrendingUp className="h-4 w-4" />} hint="ativos ÷ testes encerrados" />
            <Stat label="Respostas hoje" value={x.answersToday} icon={<Activity className="h-4 w-4" />} />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="p-5 lg:col-span-2"><h2 className="font-display text-lg font-bold">Cadastros e conversões por semana</h2><p className="mb-2 text-xs text-steel-500">Colunas: cadastros · linha: conversões (escala 0–10)</p><Columns data={x.series.map((s) => ({ label: s.label, value: s.signups, line: s.conversions }))} lineKey="line" lineMax={10} /></Card>
            <Card className="space-y-3 p-5">
              <h2 className="font-display text-lg font-bold">Filas</h2>
              <Link to="/admin/relatorios" className="flex items-center justify-between rounded-xl bg-steel-50 p-3 hover:bg-steel-100"><span className="flex items-center gap-2 text-sm"><Flag className="h-4 w-4 text-bad-500" />Reportes abertos</span><b>{x.reportsOpen}</b></Link>
              <Link to="/admin/ia" className="flex items-center justify-between rounded-xl bg-steel-50 p-3 hover:bg-steel-100"><span className="flex items-center gap-2 text-sm"><Sparkles className="h-4 w-4 text-gold-600" />Questões de IA aguardando revisão</span><b>{x.aiPending}</b></Link>
              <Link to="/admin/classificacao" className="flex items-center justify-between rounded-xl bg-steel-50 p-3 hover:bg-steel-100"><span className="text-sm">Classificação pendente</span><span className="text-xs text-steel-500">abrir →</span></Link>
            </Card>
          </div>
        </div>
      )}</Async>
      <Card className="mt-6 p-5">
        <h2 className="mb-3 font-display text-lg font-bold">Registro de alterações (auditoria)</h2>
        <Async state={audit}>{(xs) => <ul className="divide-y divide-steel-100 text-sm">{xs.slice(0, 10).map((a) => <li key={a.id} className="flex flex-wrap justify-between gap-2 py-2.5"><span><b>{a.actor}</b> · {a.action} <span className="text-steel-400">({a.entity})</span></span><span className="text-xs text-steel-500">{dateTimeBR(a.at)}</span></li>)}</ul>}</Async>
      </Card>
    </div>
  )
}

// ============================================================ Usuários
export function Usuarios() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<SubscriptionStatus | 'ALL'>('ALL')
  const st = useAsync(() => api.admin.users({ search, status }), [search, status])
  const [sel, setSel] = useState<AdminUserRow | null>(null)
  const [grant, setGrant] = useState({ days: 7, reason: '' })
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const doGrant = async () => {
    if (!sel) return; setBusy(true)
    try { await api.admin.grantAccess(sel.id, grant.days, grant.reason); toast({ tone: 'ok', title: 'Acesso concedido', text: 'Registrado na auditoria.' }); setSel(null); setGrant({ days: 7, reason: '' }); st.reload() }
    catch (e) { toast({ tone: 'bad', title: 'Não concedido', text: (e as Error).message }) } finally { setBusy(false) }
  }
  return (
    <div>
      <PageHeader eyebrow="Administração" title="Gestão de usuários" subtitle="Usuários fictícios de demonstração." />
      <Card className="mb-4 flex flex-col gap-3 p-4 sm:flex-row">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" /><input className="input pl-9" placeholder="Buscar por nome ou e-mail" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <select className="input sm:w-56" value={status} onChange={(e) => setStatus(e.target.value as SubscriptionStatus | 'ALL')}><option value="ALL">Todas as situações</option>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      </Card>
      <Async state={st} empty={(xs) => !xs.length && <EmptyState title="Nenhum usuário encontrado" text="Ajuste a busca ou o filtro." />}>{(xs) => (
        <Card className="overflow-x-auto"><table className="w-full min-w-[760px]"><thead><tr>{['Nome', 'Modalidade', 'Situação', 'Cadastro', 'Respondidas', 'Último acesso', ''].map((h) => <th key={h} className="table-th">{h}</th>)}</tr></thead>
          <tbody>{xs.map((u) => <tr key={u.id} className="hover:bg-steel-50"><td className="table-td"><div className="font-medium">{u.name}</div><div className="text-xs text-steel-500">{u.email}</div></td><td className="table-td">{u.modality === '-' ? '—' : MOD_LABEL[u.modality]}</td><td className="table-td"><Badge tone={statusTone(u.status)}>{STATUS_LABEL[u.status]}</Badge></td><td className="table-td">{dateBR(u.createdAt)}</td><td className="table-td">{u.answered}</td><td className="table-td">{dateBR(u.lastSeen)}</td><td className="table-td"><Button size="sm" variant="secondary" onClick={() => setSel(u)}>Detalhes</Button></td></tr>)}</tbody></table></Card>
      )}</Async>
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.name ?? ''} footer={<><Button variant="secondary" onClick={() => setSel(null)}>Fechar</Button><Button icon={<ShieldPlus className="h-4 w-4" />} loading={busy} onClick={doGrant}>Conceder acesso</Button></>}>
        {sel && <div className="space-y-4 text-sm">
          <dl className="grid grid-cols-2 gap-3"><div><dt className="label">E-mail</dt><dd>{sel.email}</dd></div><div><dt className="label">Situação</dt><dd><Badge tone={statusTone(sel.status)}>{STATUS_LABEL[sel.status]}</Badge></dd></div><div><dt className="label">Respondidas</dt><dd>{sel.answered}</dd></div><div><dt className="label">Cadastro</dt><dd>{dateBR(sel.createdAt)}</dd></div></dl>
          <hr className="border-steel-100" />
          <h3 className="font-semibold">Acesso manual</h3>
          <div className="grid grid-cols-[120px_1fr] gap-3"><Field label="Dias"><select className="input" value={grant.days} onChange={(e) => setGrant({ ...grant, days: +e.target.value })}>{[3, 7, 30].map((d) => <option key={d}>{d}</option>)}</select></Field><Field label="Motivo (obrigatório)"><input className="input" value={grant.reason} onChange={(e) => setGrant({ ...grant, reason: e.target.value })} placeholder="Ex.: falha de cobrança confirmada" /></Field></div>
          <p className="text-xs text-steel-500">Toda concessão manual vai para o registro de auditoria.</p>
        </div>}
      </Modal>
    </div>
  )
}

// ============================================================ Modalidades
export function Modalidades() {
  const st = useAsync(() => api.admin.modalities(), [])
  const [edit, setEdit] = useState<ModalityRow | null>(null)
  const toast = useToast()
  const save = async (id: Modality, patch: Partial<ModalityRow>) => { try { await api.admin.updateModality(id, patch); toast({ tone: 'ok', title: 'Modalidade atualizada' }); st.reload() } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } }
  return (
    <div>
      <PageHeader eyebrow="Administração" title="Gestão de modalidades" subtitle="A estrutura já aceita novos processos (ex.: outros concursos da Marinha) na Fase 3." />
      <Async state={st}>{(xs) => (
        <div className="grid gap-4 md:grid-cols-2">{xs.map((m) => (
          <Card key={m.id} className="p-5">
            <div className="flex items-start justify-between"><div><div className="font-display text-lg font-bold">{m.name}</div><p className="text-sm text-steel-600">{m.description}</p></div><Toggle checked={m.active} onChange={(v) => save(m.id, { active: v })} /></div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm"><div className="rounded-xl bg-steel-50 p-3"><div className="text-xs text-steel-500">Questões publicadas</div><b>{m.questions}</b></div><div className="rounded-xl bg-steel-50 p-3"><div className="text-xs text-steel-500">Usuários</div><b>{m.users}</b></div></div>
            <Button size="sm" variant="secondary" className="mt-4" onClick={() => setEdit(m)}>Editar descrição</Button>
          </Card>
        ))}</div>
      )}</Async>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={`Editar · ${edit?.name}`} footer={<><Button variant="secondary" onClick={() => setEdit(null)}>Cancelar</Button><Button onClick={async () => { await save(edit!.id, { description: edit!.description, name: edit!.name }); setEdit(null) }}>Salvar</Button></>}>
        {edit && <div className="space-y-3"><Field label="Nome"><input className="input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></Field><Field label="Descrição"><textarea className="input min-h-[90px]" value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></Field></div>}
      </Modal>
    </div>
  )
}

// ============================================================ Relatórios
export function Relatorios() {
  const st = useAsync(() => api.admin.reports(), [])
  const toast = useToast()
  return (
    <div>
      <PageHeader eyebrow="Administração" title="Relatórios" subtitle="Números fictícios para validar o formato dos relatórios." />
      <Async state={st} rows={4}>{(r) => (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-5"><h2 className="mb-4 font-display text-lg font-bold">Funil do teste grátis</h2><BarList suffix="" max={r.funnel[0].n} items={r.funnel.map((f) => ({ label: f.stage, value: f.n, tone: 'gold' as const, sub: `(${Math.round((f.n / r.funnel[0].n) * 100)}%)` }))} /></Card>
            <Card className="p-5"><h2 className="mb-4 font-display text-lg font-bold">Acerto médio por assunto (todos os usuários)</h2><BarList items={r.answersByTopic.map((a) => ({ label: topicName(a.topicId), value: a.accuracy, sub: `(${a.total})` }))} /></Card>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
            <Card className="p-5"><h2 className="mb-4 font-display text-lg font-bold">Reportes por motivo</h2><BarList suffix="" max={Math.max(...r.reportsByReason.map((x) => x.n))} items={r.reportsByReason.map((x) => ({ label: x.reason, value: x.n, tone: 'bad' as const }))} /></Card>
            <Card className="p-5"><h2 className="mb-3 font-display text-lg font-bold">Questões reportadas (abertas)</h2>
              {r.openReports.length ? <ul className="divide-y divide-steel-100">{r.openReports.map((x) => <li key={x.id} className="flex flex-wrap items-start justify-between gap-3 py-3 text-sm"><div><div className="font-medium">{x.questionId} · {x.reason}</div><div className="text-xs text-steel-500">{x.user} · {dateBR(x.at)} · “{x.details || 'sem detalhes'}”</div></div><div className="flex gap-2"><Link to={`/admin/questoes?q=${x.questionId}`}><Button size="sm" variant="secondary">Abrir questão</Button></Link><Button size="sm" onClick={async () => { await api.admin.resolveReport(x.id); toast({ tone: 'ok', title: 'Reporte resolvido' }); st.reload() }}>Resolver</Button></div></li>)}</ul> : <p className="text-sm text-steel-500">Nenhum reporte aberto.</p>}
            </Card>
          </div>
        </div>
      )}</Async>
    </div>
  )
}

// ============================================================ Planos e assinaturas
export function Planos() {
  const st = useAsync(() => api.admin.plans(), [])
  const subs = useAsync(() => api.admin.users({ status: 'ALL' }), [])
  const [edit, setEdit] = useState<Plan | null>(null)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async (p: Plan) => { setBusy(true); try { await api.admin.savePlan(p); toast({ tone: 'ok', title: 'Plano salvo' }); setEdit(null); st.reload() } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } finally { setBusy(false) } }
  return (
    <div>
      <PageHeader eyebrow="Administração" title="Planos e assinaturas" />
      <Async state={st}>{(xs) => (
        <div className="grid gap-4 md:grid-cols-2">{xs.map((p) => (
          <Card key={p.id} className="p-5">
            <div className="flex items-start justify-between"><div><div className="font-display text-lg font-bold">{p.name}</div><div className="font-display text-2xl font-extrabold">{brl(p.price)}<span className="text-sm font-normal text-steel-500">/{p.period}</span></div></div><Toggle checked={p.active} onChange={(v) => save({ ...p, active: v })} label={p.active ? 'Ativo' : 'Inativo'} /></div>
            <ul className="mt-3 list-disc pl-5 text-sm text-steel-600">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <Button size="sm" variant="secondary" className="mt-4" onClick={() => setEdit(p)}>Editar</Button>
          </Card>
        ))}</div>
      )}</Async>
      <div className="mt-4"><DemoNote>Mudança de preço vale só para novas assinaturas. Em produção, o preço também precisa ser alterado no gateway.</DemoNote></div>
      <h2 className="mb-3 mt-8 font-display text-lg font-bold">Assinaturas por situação</h2>
      <Async state={subs}>{(xs) => {
        const by = Object.keys(STATUS_LABEL).map((s) => ({ s: s as SubscriptionStatus, n: xs.filter((u) => u.status === s).length })).filter((x) => x.n)
        return <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{by.map((b) => <Link key={b.s} to="/admin/usuarios"><Card className="p-4 hover:shadow-lift"><Badge tone={statusTone(b.s)}>{STATUS_LABEL[b.s]}</Badge><div className="mt-2 font-display text-2xl font-bold">{b.n}</div></Card></Link>)}</div>
      }}</Async>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Editar plano" footer={<><Button variant="secondary" onClick={() => setEdit(null)}>Cancelar</Button><Button loading={busy} onClick={() => save(edit!)}>Salvar</Button></>}>
        {edit && <div className="space-y-3"><Field label="Nome"><input className="input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></Field><Field label="Preço (R$)"><input className="input" type="number" step="0.1" value={edit.price} onChange={(e) => setEdit({ ...edit, price: +e.target.value })} /></Field><Field label="Benefícios (um por linha)"><textarea className="input min-h-[120px]" value={edit.features.join('\n')} onChange={(e) => setEdit({ ...edit, features: e.target.value.split('\n').filter(Boolean) })} /></Field></div>}
      </Modal>
    </div>
  )
}
