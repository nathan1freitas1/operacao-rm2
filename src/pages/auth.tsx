import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, MailCheck, ArrowLeft } from 'lucide-react'
import { api } from '../data'
import { useAuth } from '../lib/auth'
import { Button, Field, DemoNote } from '../components/ui'
import { Emblem, Wordmark } from '../components/brand'
import { DemoRibbon } from '../components/DemoPanel'
import { cn } from '../lib/format'

function Shell({ title, subtitle, children }: { title: string; subtitle?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-off">
      <DemoRibbon />
      <div className="grid min-h-[calc(100vh-24px)] lg:grid-cols-2">
        <div className="compass-bg hidden flex-col justify-between bg-navy-900 p-10 text-white lg:flex">
          <Wordmark dark />
          <div><Emblem className="h-24 w-24" /><h2 className="mt-6 max-w-md text-3xl font-bold">Estude. Treine. <span className="text-gold-400">Conquiste.</span></h2><p className="mt-3 max-w-md text-steel-200">Treino de Português por questões para o RM2 Oficial e o RM2 Praça.</p></div>
          <p className="text-xs text-steel-400">Plataforma independente. Sem vínculo com a Marinha do Brasil.</p>
        </div>
        <div className="flex items-center justify-center p-5">
          <div className="w-full max-w-md animate-fade-up">
            <div className="mb-6 lg:hidden"><Wordmark /></div>
            <h1 className="text-2xl font-bold">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-steel-600">{subtitle}</p>}
            <div className="mt-6">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PasswordInput({ id, value, onChange, invalid, autoComplete }: { id: string; value: string; onChange: (v: string) => void; invalid?: boolean; autoComplete: string }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <input id={id} type={show ? 'text' : 'password'} className={cn('input pr-10', invalid && 'input-error')} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete} />
      <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-400" aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}>{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
    </div>
  )
}

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const { setUser } = useAuth()
  const nav = useNavigate()
  const [sp] = useSearchParams()
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setErr(null)
    if (!email || !password) return setErr('Preencha e-mail e senha.')
    setBusy(true)
    try { const u = await api.signIn(email, password); setUser(u); nav(sp.get('voltar') ?? (u.role === 'admin' ? '/admin' : '/app')) }
    catch (x) { setErr((x as Error).message) } finally { setBusy(false) }
  }
  return (
    <Shell title="Entrar" subtitle={<>Ainda não tem conta? <Link to="/cadastro" className="link">Comece grátis</Link></>}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="E-mail" htmlFor="email"><input id="email" type="email" className={cn('input', err && 'input-error')} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></Field>
        <Field label="Senha" htmlFor="pw"><PasswordInput id="pw" value={password} onChange={setPassword} invalid={!!err} autoComplete="current-password" /></Field>
        {err && <p className="rounded-xl bg-bad-50 px-3 py-2 text-sm text-bad-700" role="alert">{err}</p>}
        <div className="flex justify-end"><Link to="/recuperar-senha" className="link text-sm">Esqueci minha senha</Link></div>
        <Button className="w-full" size="lg" loading={busy}>Entrar</Button>
      </form>
      <div className="mt-6"><DemoNote>Contas de teste: <b>demo@operacaorm2.app</b> / demo1234 (candidato com histórico) e <b>admin@operacaorm2.app</b> / admin1234. Ou use o botão DEMO.</DemoNote></div>
    </Shell>
  )
}

export function Cadastro() {
  const [f, setF] = useState({ name: '', email: '', password: '', accept: false })
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const { setUser } = useAuth()
  const nav = useNavigate()
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const v: Record<string, string> = {}
    if (f.name.trim().length < 3) v.name = 'Informe seu nome.'
    if (!/.+@.+\..+/.test(f.email)) v.email = 'Informe um e-mail válido.'
    if (f.password.length < 8) v.password = 'A senha precisa ter pelo menos 8 caracteres.'
    if (!f.accept) v.accept = 'É preciso aceitar os termos e a política de privacidade.'
    setErrs(v); if (Object.keys(v).length) return
    setBusy(true)
    try { const u = await api.signUp({ name: f.name, email: f.email, password: f.password, acceptTerms: f.accept }); setUser(u); nav('/app/onboarding') }
    catch (x) { setErrs({ form: (x as Error).message }) } finally { setBusy(false) }
  }
  return (
    <Shell title="Criar conta" subtitle={<>48 horas com tudo liberado, sem cartão. Já tem conta? <Link to="/entrar" className="link">Entrar</Link></>}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Nome" htmlFor="name" error={errs.name}><input id="name" className={cn('input', errs.name && 'input-error')} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></Field>
        <Field label="E-mail" htmlFor="email" error={errs.email}><input id="email" type="email" className={cn('input', errs.email && 'input-error')} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></Field>
        <Field label="Senha" htmlFor="pw" error={errs.password} hint="Mínimo de 8 caracteres."><PasswordInput id="pw" value={f.password} onChange={(v) => setF({ ...f, password: v })} invalid={!!errs.password} autoComplete="new-password" /></Field>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1 h-4 w-4 accent-navy-900" checked={f.accept} onChange={(e) => setF({ ...f, accept: e.target.checked })} /><span>Li e aceito os <Link to="/termos" className="link">termos de uso</Link> e a <Link to="/privacidade" className="link">política de privacidade</Link>.</span></label>
        {errs.accept && <p className="text-xs font-medium text-bad-500">{errs.accept}</p>}
        {errs.form && <p className="rounded-xl bg-bad-50 px-3 py-2 text-sm text-bad-700" role="alert">{errs.form}</p>}
        <Button className="w-full" size="lg" variant="gold" loading={busy}>Criar conta e começar</Button>
      </form>
    </Shell>
  )
}

export function Recuperar() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setErr(null); setBusy(true)
    try { await api.requestPasswordReset(email); setSent(true) } catch (x) { setErr((x as Error).message) } finally { setBusy(false) }
  }
  return (
    <Shell title="Recuperar senha" subtitle="Enviaremos um link para você criar uma nova senha.">
      {sent ? (
        <div className="card p-6 text-center animate-pop"><MailCheck className="mx-auto h-10 w-10 text-ok-500" /><h2 className="mt-3 font-display text-lg font-bold">Verifique seu e-mail</h2><p className="mt-1 text-sm text-steel-600">Se houver uma conta com <b>{email}</b>, o link chega em alguns minutos.</p><p className="mt-3 text-xs text-warn-700">Demonstração: nenhum e-mail é enviado.</p><Link to="/entrar"><Button variant="secondary" className="mt-5" icon={<ArrowLeft className="h-4 w-4" />}>Voltar para entrar</Button></Link></div>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          <Field label="E-mail" htmlFor="email" error={err ?? undefined}><input id="email" type="email" className={cn('input', err && 'input-error')} value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <Button className="w-full" size="lg" loading={busy}>Enviar link</Button>
          <Link to="/entrar" className="link block text-center text-sm">Voltar</Link>
        </form>
      )}
    </Shell>
  )
}
