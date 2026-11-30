import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check, Copy, CreditCard, QrCode, ShieldCheck, Clock, AlertTriangle, Download, Trash2, Loader2 } from 'lucide-react'
import { api, type Plan, type Subscription } from '../../data'
import { useAsync, useNow } from '../../lib/hooks'
import { useAuth } from '../../lib/auth'
import { Async, Badge, Button, Card, Field, Modal, PageHeader, useConfirm, useToast, DemoNote } from '../../components/ui'
import { useBilling } from '../../layouts/AppLayout'
import { brl, clock, cn, dateBR, DISTRICTS, MOD_LABEL, STATUS_LABEL } from '../../lib/format'

// ============================================================ Perfil
export function Perfil() {
  const { user, setUser } = useAuth()
  const [f, setF] = useState({ name: user?.name ?? '', district: user?.district ?? '', dailyGoal: user?.dailyGoal ?? 20 })
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const confirm = useConfirm()
  const nav = useNavigate()
  const save = async () => {
    if (f.name.trim().length < 3) return toast({ tone: 'bad', title: 'Informe um nome válido' })
    setBusy(true)
    try { setUser(await api.updateProfile(f)); toast({ tone: 'ok', title: 'Perfil salvo' }) } catch (e) { toast({ tone: 'bad', title: 'Erro ao salvar', text: (e as Error).message }) } finally { setBusy(false) }
  }
  return (
    <div className="max-w-2xl space-y-6">
      {confirm.node}
      <PageHeader eyebrow="Conta" title="Perfil" />
      <Card className="space-y-4 p-5">
        <Field label="Nome" htmlFor="n"><input id="n" className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
        <Field label="E-mail"><input className="input bg-steel-50" value={user?.email} disabled /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Modalidade"><div className="flex items-center justify-between rounded-xl border border-steel-200 px-3.5 py-2.5 text-sm"><span>{user?.modality ? MOD_LABEL[user.modality] : '—'}</span><Link to="/app/modalidade" className="link text-xs">trocar</Link></div></Field>
          <Field label="Distrito Naval" htmlFor="dn"><select id="dn" className="input" value={f.district} onChange={(e) => setF({ ...f, district: e.target.value })}>{[...DISTRICTS, 'Ainda não sei'].map((d) => <option key={d}>{d}</option>)}</select></Field>
        </div>
        <Field label={`Meta diária: ${f.dailyGoal} questões`}><input type="range" min={5} max={60} step={5} value={f.dailyGoal} onChange={(e) => setF({ ...f, dailyGoal: +e.target.value })} className="w-full accent-gold-500" /></Field>
        <Button onClick={save} loading={busy}>Salvar alterações</Button>
      </Card>
      <Card className="space-y-3 p-5">
        <h2 className="font-display font-bold">Privacidade (LGPD)</h2>
        <p className="text-sm text-steel-600">Você pode baixar seus dados ou excluir sua conta a qualquer momento.</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" icon={<Download className="h-4 w-4" />} onClick={() => toast({ tone: 'info', title: 'Exportação simulada', text: 'No produto, um arquivo com seus dados é enviado por e-mail.' })}>Baixar meus dados</Button>
          <Button variant="danger" icon={<Trash2 className="h-4 w-4" />} onClick={async () => { if (await confirm.ask('Excluir conta?', 'Seu histórico, revisões e assinatura serão apagados. Esta ação não pode ser desfeita.', true)) { await api.deleteAccount(); nav('/', { replace: true }); setUser(null); toast({ tone: 'info', title: 'Conta excluída' }) } }}>Excluir conta</Button>
        </div>
      </Card>
    </div>
  )
}

// ============================================================ Assinatura e pagamento
const STATUS_TEXT: Record<Subscription['status'], { tone: 'ok' | 'warn' | 'bad' | 'gold'; text: string }> = {
  TRIAL: { tone: 'gold', text: 'Você está no teste grátis, com todas as funções liberadas.' },
  TRIAL_EXPIRED: { tone: 'bad', text: 'O teste grátis terminou. Seu histórico está salvo; assine para voltar a treinar.' },
  PENDING: { tone: 'warn', text: 'Aguardando a confirmação do pagamento. O acesso é liberado assim que o gateway confirmar.' },
  ACTIVE: { tone: 'ok', text: 'Assinatura ativa. Obrigado por treinar com a gente!' },
  PAST_DUE: { tone: 'warn', text: 'A renovação falhou. Você está no período de carência; atualize o pagamento para não perder o acesso.' },
  SUSPENDED: { tone: 'bad', text: 'Assinatura suspensa por falta de pagamento.' },
  CANCELED: { tone: 'warn', text: 'Assinatura cancelada. O acesso continua até o fim do período pago.' },
  EXPIRED: { tone: 'bad', text: 'Assinatura expirada.' },
}

export function Assinatura() {
  const st = useAsync(() => api.getBilling(), [])
  const { reload } = useBilling()
  const [plan, setPlan] = useState<Plan | null>(null)
  const confirm = useConfirm()
  const toast = useToast()
  const now = useNow(1000)
  const refresh = () => { st.reload(); reload() }
  return (
    <div className="max-w-4xl">
      {confirm.node}
      <PageHeader eyebrow="Conta" title="Assinatura e pagamento" />
      <Async state={st} rows={4}>{(b) => {
        const s = b.subscription; const info = STATUS_TEXT[s.status]
        const left = s.status === 'TRIAL' && s.trialEndsAt ? Date.parse(s.trialEndsAt) - now : null
        return (
          <div className="space-y-6">
            <Card className={cn('p-5', info.tone === 'bad' && 'ring-1 ring-bad-500/30', info.tone === 'ok' && 'ring-1 ring-ok-500/30')}>
              <div className="flex flex-wrap items-center gap-2"><span className="text-sm text-steel-500">Situação:</span><Badge tone={info.tone}>{STATUS_LABEL[s.status]}</Badge>{s.paymentMethod && <Badge tone="steel">{s.paymentMethod === 'PIX' ? 'Pix' : 'Cartão'}</Badge>}</div>
              <p className="mt-2 text-sm">{info.text}</p>
              {left !== null && <div className="mt-3 flex items-center gap-2 font-mono text-2xl font-bold text-navy-900"><Clock className="h-5 w-5 text-gold-600" />{clock(left)}<span className="font-sans text-sm font-normal text-steel-500">restantes no teste</span></div>}
              {s.currentPeriodEnd && (s.status === 'ACTIVE' || s.status === 'CANCELED') && <p className="mt-2 text-sm text-steel-600">{s.status === 'ACTIVE' ? 'Próxima renovação' : 'Acesso até'}: <b>{dateBR(s.currentPeriodEnd)}</b></p>}
              <div className="mt-4 flex flex-wrap gap-2">
                {s.status === 'ACTIVE' && <Button variant="secondary" onClick={async () => { if (await confirm.ask('Cancelar assinatura?', 'Você mantém o acesso até o fim do período já pago. Depois disso, os treinos ficam bloqueados.', true)) { try { await api.cancelSubscription(); toast({ tone: 'info', title: 'Assinatura cancelada' }); refresh() } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } } }}>Cancelar assinatura</Button>}
                {s.status === 'CANCELED' && <Button onClick={async () => { await api.reactivate(); toast({ tone: 'ok', title: 'Assinatura reativada' }); refresh() }}>Reativar</Button>}
                {s.status === 'PENDING' && s.pendingPaymentId && <PendingActions paymentId={s.pendingPaymentId} onDone={refresh} />}
              </div>
            </Card>

            {s.status !== 'ACTIVE' && s.status !== 'PENDING' && (
              <div className="grid gap-4 sm:grid-cols-2">{b.plans.map((p) => (
                <Card key={p.id} className={cn('p-5', p.highlight && 'ring-2 ring-gold-500')}>
                  <div className="font-display text-lg font-bold">{p.name}</div><div className="mt-1 font-display text-3xl font-extrabold">{brl(p.price)}<span className="text-base font-medium text-steel-500">/{p.period}</span></div>
                  <ul className="mt-4 space-y-1.5 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-ok-500" />{f}</li>)}</ul>
                  <Button variant="gold" className="mt-5 w-full" onClick={() => setPlan(p)}>Assinar</Button>
                </Card>
              ))}</div>
            )}

            <Card className="p-5">
              <h2 className="mb-3 font-display text-lg font-bold">Histórico de pagamentos</h2>
              {b.payments.length ? (
                <div className="overflow-x-auto"><table className="w-full min-w-[480px]"><thead><tr><th className="table-th">Data</th><th className="table-th">Descrição</th><th className="table-th">Forma</th><th className="table-th">Valor</th><th className="table-th">Situação</th></tr></thead>
                  <tbody>{b.payments.map((p) => <tr key={p.id}><td className="table-td">{dateBR(p.date)}</td><td className="table-td">{p.description}</td><td className="table-td">{p.method === 'PIX' ? 'Pix' : 'Cartão'}</td><td className="table-td">{brl(p.amount)}</td><td className="table-td"><Badge tone={p.status === 'PAGO' ? 'ok' : p.status === 'PENDENTE' ? 'warn' : 'bad'}>{p.status}</Badge></td></tr>)}</tbody></table></div>
              ) : <p className="text-sm text-steel-500">Nenhum pagamento ainda.</p>}
            </Card>
            <p className="flex items-center gap-2 text-xs text-steel-500"><ShieldCheck className="h-4 w-4" />O acesso só é liberado quando o backend recebe a confirmação do gateway (webhook). A tela de “pagamento aprovado” não libera nada sozinha.</p>
          </div>
        )
      }}</Async>
      {plan && <Checkout plan={plan} onClose={() => setPlan(null)} onDone={() => { setPlan(null); refresh() }} />}
    </div>
  )
}

function PendingActions({ paymentId, onDone }: { paymentId: string; onDone: () => void }) {
  const [busy, setBusy] = useState<string | null>(null)
  const toast = useToast()
  const hook = async (o: 'PAID' | 'FAILED') => { setBusy(o); try { const s = await api.simulateWebhook(paymentId, o); toast({ tone: o === 'PAID' ? 'ok' : 'bad', title: o === 'PAID' ? 'Pagamento confirmado' : 'Pagamento falhou', text: `Nova situação: ${STATUS_LABEL[s.status]}` }); onDone() } catch (e) { toast({ tone: 'bad', title: 'Erro', text: (e as Error).message }) } finally { setBusy(null) } }
  return <><Button size="sm" variant="secondary" loading={busy === 'PAID'} onClick={() => hook('PAID')}>Simular webhook: pago</Button><Button size="sm" variant="ghost" loading={busy === 'FAILED'} onClick={() => hook('FAILED')}>Simular webhook: falhou</Button></>
}

function Checkout({ plan, onClose, onDone }: { plan: Plan; onClose: () => void; onDone: () => void }) {
  const [method, setMethod] = useState<'PIX' | 'CARD'>('PIX')
  const [card, setCard] = useState({ number: '', name: '', exp: '', cvv: '' })
  const [step, setStep] = useState<'form' | 'pix' | 'processing'>('form')
  const [pay, setPay] = useState<{ paymentId: string; pixCode?: string } | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const submit = async () => {
    setErr(null)
    if (method === 'CARD' && (card.number.replace(/\D/g, '').length < 13 || !card.name || !card.exp || card.cvv.length < 3)) return setErr('Confira os dados do cartão.')
    setBusy(true)
    try {
      const r = await api.startCheckout(plan.id, method, method === 'CARD' ? card : undefined); setPay(r)
      if (method === 'PIX') setStep('pix')
      else { setStep('processing'); setTimeout(async () => { await api.simulateWebhook(r.paymentId, 'PAID'); toast({ tone: 'ok', title: 'Pagamento confirmado', text: 'Assinatura ativa.' }); onDone() }, 2200) }
    } catch (e) { setErr((e as Error).message) } finally { setBusy(false) }
  }
  return (
    <Modal open onClose={onClose} title={`Assinar · ${plan.name}`}>
      {step === 'form' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-steel-50 p-3"><span className="text-sm">{plan.name}</span><b>{brl(plan.price)}/mês</b></div>
          <div className="grid grid-cols-2 gap-2">{([['PIX', 'Pix', QrCode], ['CARD', 'Cartão', CreditCard]] as const).map(([k, l, I]) => <button key={k} onClick={() => setMethod(k)} className={cn('flex items-center justify-center gap-2 rounded-xl border-2 py-3 text-sm font-semibold', method === k ? 'border-navy-900' : 'border-steel-100')}><I className="h-4 w-4" />{l}</button>)}</div>
          {method === 'CARD' && (
            <div className="space-y-3 animate-fade-up">
              <Field label="Número do cartão" hint="Demonstração: final 0000 simula recusa."><input className="input" inputMode="numeric" placeholder="0000 0000 0000 0000" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} /></Field>
              <Field label="Nome impresso"><input className="input" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} /></Field>
              <div className="grid grid-cols-2 gap-3"><Field label="Validade"><input className="input" placeholder="MM/AA" value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} /></Field><Field label="CVV"><input className="input" inputMode="numeric" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value })} /></Field></div>
            </div>
          )}
          {err && <p className="flex items-start gap-2 rounded-xl bg-bad-50 px-3 py-2 text-sm text-bad-700" role="alert"><AlertTriangle className="mt-0.5 h-4 w-4" />{err}</p>}
          <DemoNote>Nenhuma cobrança real. Não digite dados verdadeiros de cartão.</DemoNote>
          <Button className="w-full" size="lg" variant="gold" loading={busy} onClick={submit}>{method === 'PIX' ? 'Gerar Pix' : 'Pagar com cartão'}</Button>
        </div>
      )}
      {step === 'pix' && pay && (
        <div className="space-y-4 text-center">
          <div className="mx-auto grid h-44 w-44 place-items-center rounded-2xl border-2 border-dashed border-steel-200 bg-steel-50 text-steel-400"><QrCode className="h-20 w-20" /><span className="text-[10px]">QR Code ilustrativo</span></div>
          <div className="flex items-center gap-2 rounded-xl bg-steel-50 p-2 text-left text-xs"><code className="flex-1 truncate">{pay.pixCode}</code><Button size="sm" variant="secondary" icon={<Copy className="h-3.5 w-3.5" />} onClick={() => { navigator.clipboard?.writeText(pay.pixCode ?? ''); toast({ tone: 'ok', title: 'Código copiado' }) }}>Copiar</Button></div>
          <p className="text-sm text-steel-600">Aguardando confirmação do banco. Você pode fechar esta janela: o acesso é liberado automaticamente.</p>
          <div className="rounded-xl border border-warn-500/30 bg-warn-50 p-3 text-left text-xs text-warn-700">Demonstração: em produção quem confirma é o gateway, chamando o nosso backend. Use os botões abaixo para simular a chamada.</div>
          <div className="grid grid-cols-2 gap-2"><PendingActions paymentId={pay.paymentId} onDone={onDone} /></div>
        </div>
      )}
      {step === 'processing' && <div className="py-10 text-center"><Loader2 className="mx-auto h-10 w-10 animate-spin text-gold-500" /><p className="mt-4 font-semibold">Confirmando pagamento…</p><p className="text-sm text-steel-500">Aguardando o webhook do gateway (simulado).</p></div>}
    </Modal>
  )
}
