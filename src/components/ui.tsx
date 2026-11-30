import { createContext, useCallback, useContext, useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { AlertTriangle, CheckCircle2, Info, Loader2, RefreshCw, X, XCircle, Inbox } from 'lucide-react'
import { cn, ORIGIN_LABEL } from '../lib/format'

// ---------------------------------------------------------------- Button
type Variant = 'primary' | 'gold' | 'secondary' | 'ghost' | 'danger' | 'outline-light'
const VAR: Record<Variant, string> = {
  primary: 'bg-navy-900 text-white hover:bg-navy-800 shadow-sm',
  gold: 'bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-sm',
  secondary: 'bg-white text-navy-900 border border-steel-200 hover:border-steel-300 hover:bg-steel-50',
  ghost: 'text-navy-800 hover:bg-steel-100',
  danger: 'bg-bad-500 text-white hover:bg-bad-700',
  'outline-light': 'border border-white/30 text-white hover:bg-white/10',
}
export function Button({ variant = 'primary', size = 'md', loading, icon, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'sm' | 'md' | 'lg'; loading?: boolean; icon?: ReactNode }) {
  const sz = size === 'sm' ? 'px-3 py-1.5 text-xs' : size === 'lg' ? 'px-6 py-3.5 text-base' : 'px-4 py-2.5 text-sm'
  return (
    <button {...rest} disabled={rest.disabled || loading}
      className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[.98] disabled:opacity-50 disabled:pointer-events-none', VAR[variant], sz, className)}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
      {children}
    </button>
  )
}

// ---------------------------------------------------------------- Card, Badge, etc.
export const Card = ({ className, children, ...rest }: { className?: string; children: ReactNode } & React.HTMLAttributes<HTMLDivElement>) => <div {...rest} className={cn('card', className)}>{children}</div>

type Tone = 'navy' | 'gold' | 'ok' | 'bad' | 'warn' | 'steel' | 'demo' | 'onDark'
const TONE: Record<Tone, string> = {
  navy: 'bg-navy-900 text-white', gold: 'bg-gold-500/15 text-gold-700 ring-1 ring-gold-500/30', ok: 'bg-ok-50 text-ok-700', bad: 'bg-bad-50 text-bad-700',
  onDark: 'bg-gold-500/20 text-gold-300 ring-1 ring-gold-400/40',
  warn: 'bg-warn-50 text-warn-700', steel: 'bg-steel-100 text-steel-600', demo: 'bg-[repeating-linear-gradient(135deg,#FDF5E6_0_6px,#FBEFD5_6px_12px)] text-warn-700 ring-1 ring-warn-500/30',
}
export const Badge = ({ tone = 'steel', children, className }: { tone?: Tone; children: ReactNode; className?: string }) => <span className={cn('chip', TONE[tone], className)}>{children}</span>

export const OriginBadge = ({ origin, formatLike }: { origin: string; formatLike?: string }) => (
  <span className="inline-flex flex-wrap items-center gap-1.5">
    <Badge tone={origin === 'DEMO' ? 'demo' : origin === 'IA_INEDITA' ? 'gold' : 'navy'}>{origin === 'DEMO' ? 'DEMO · questão fictícia' : ORIGIN_LABEL[origin]}</Badge>
    {origin === 'DEMO' && formatLike && <Badge tone="steel">formato {formatLike === 'OFICIAL' ? 'Oficial' : 'Praça'}</Badge>}
  </span>
)

export function Progress({ value, max = 100, tone = 'gold', className }: { value: number; max?: number; tone?: 'gold' | 'navy' | 'ok' | 'bad'; className?: string }) {
  const p = Math.max(0, Math.min(100, max ? (value / max) * 100 : 0))
  const c = { gold: 'bg-gold-500', navy: 'bg-navy-800', ok: 'bg-ok-500', bad: 'bg-bad-500' }[tone]
  return <div className={cn('h-2 w-full overflow-hidden rounded-full bg-steel-100', className)} role="progressbar" aria-valuenow={Math.round(p)} aria-valuemin={0} aria-valuemax={100}><div className={cn('h-full rounded-full transition-all duration-500', c)} style={{ width: `${p}%` }} /></div>
}

export function Ring({ value, size = 88, stroke = 8, label, sub }: { value: number; size?: number; stroke?: number; label?: ReactNode; sub?: ReactNode }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.min(1, Math.max(0, value / 100)))
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={r} stroke="#E6EBF2" strokeWidth={stroke} fill="none" /><circle cx={size / 2} cy={size / 2} r={r} stroke="#B08D57" strokeWidth={stroke} fill="none" strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round" className="transition-all duration-700" /></svg>
      <div className="absolute text-center leading-tight text-navy-900"><div className="font-display text-lg font-bold">{label}</div>{sub && <div className="text-[10px] text-steel-500">{sub}</div>}</div>
    </div>
  )
}

export const Stat = ({ label, value, hint, icon }: { label: string; value: ReactNode; hint?: ReactNode; icon?: ReactNode }) => (
  <Card className="p-4">
    <div className="flex items-start justify-between gap-2"><span className="text-xs font-semibold uppercase tracking-wider text-steel-500">{label}</span>{icon && <span className="text-gold-600">{icon}</span>}</div>
    <div className="mt-2 font-display text-2xl font-bold text-navy-900">{value}</div>
    {hint && <div className="mt-1 text-xs text-steel-500">{hint}</div>}
  </Card>
)

export const PageHeader = ({ title, subtitle, actions, eyebrow }: { title: string; subtitle?: ReactNode; actions?: ReactNode; eyebrow?: string }) => (
  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between animate-fade-up">
    <div>{eyebrow && <div className="mb-1 text-xs font-semibold uppercase tracking-[.18em] text-gold-600">{eyebrow}</div>}<h1 className="text-2xl font-bold text-navy-900 sm:text-3xl">{title}</h1>{subtitle && <p className="mt-1 max-w-2xl text-sm text-steel-600">{subtitle}</p>}</div>
    {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
  </div>
)

// ---------------------------------------------------------------- Estados
export const Skeleton = ({ className }: { className?: string }) => <div className={cn('animate-pulse rounded-xl bg-steel-100', className)} />
export const LoadingBlock = ({ rows = 3 }: { rows?: number }) => (
  <div className="space-y-3" aria-busy="true" aria-label="Carregando">{Array.from({ length: rows }).map((_, i) => <Skeleton key={i} className="h-20" />)}</div>
)
export function EmptyState({ title, text, action, icon }: { title: string; text?: ReactNode; action?: ReactNode; icon?: ReactNode }) {
  return (
    <Card className="flex flex-col items-center px-6 py-10 text-center">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-steel-50 text-steel-400">{icon ?? <Inbox className="h-6 w-6" />}</div>
      <h3 className="font-display text-lg font-bold">{title}</h3>
      {text && <p className="mt-1 max-w-md text-sm text-steel-600">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </Card>
  )
}
export function ErrorState({ error, onRetry }: { error: Error; onRetry?: () => void }) {
  return (
    <Card className="flex flex-col items-center border-bad-500/20 px-6 py-10 text-center" role="alert">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-bad-50 text-bad-500"><AlertTriangle className="h-6 w-6" /></div>
      <h3 className="font-display text-lg font-bold">Algo deu errado</h3>
      <p className="mt-1 max-w-md text-sm text-steel-600">{error.message}</p>
      {onRetry && <Button className="mt-4" variant="secondary" icon={<RefreshCw className="h-4 w-4" />} onClick={onRetry}>Tentar novamente</Button>}
    </Card>
  )
}
/** Renderiza carregamento / erro / vazio / conteúdo a partir de um useAsync. */
export function Async<T>({ state, children, empty, rows }: { state: { data: T | null; error: Error | null; loading: boolean; reload: () => void }; children: (d: T) => ReactNode; empty?: (d: T) => ReactNode | false; rows?: number }) {
  if (state.loading && !state.data) return <LoadingBlock rows={rows} />
  if (state.error) return <ErrorState error={state.error} onRetry={state.reload} />
  if (!state.data) return null
  const e = empty?.(state.data)
  return <>{e || children(state.data)}</>
}

// ---------------------------------------------------------------- Form
export function Field({ label, error, hint, children, htmlFor }: { label: string; error?: string; hint?: string; children: ReactNode; htmlFor?: string }) {
  return (
    <div>
      <label className="label" htmlFor={htmlFor}>{label}</label>
      {children}
      {error ? <p className="mt-1 text-xs font-medium text-bad-500" role="alert">{error}</p> : hint && <p className="mt-1 text-xs text-steel-500">{hint}</p>}
    </div>
  )
}
export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="inline-flex items-center gap-2 text-sm">
      <span className={cn('relative h-6 w-11 rounded-full transition', checked ? 'bg-gold-500' : 'bg-steel-200')}><span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all', checked ? 'left-[22px]' : 'left-0.5')} /></span>
      {label}
    </button>
  )
}
export function Segmented<T extends string | number>({ options, value, onChange }: { options: { value: T; label: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-xl bg-steel-100 p-1">
      {options.map((o) => <button key={String(o.value)} type="button" onClick={() => onChange(o.value)} className={cn('rounded-lg px-3 py-1.5 text-sm font-semibold transition', value === o.value ? 'bg-white text-navy-900 shadow-sm' : 'text-steel-600 hover:text-navy-900')}>{o.label}</button>)}
    </div>
  )
}
export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { value: T; label: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="mb-5 flex gap-1 overflow-x-auto border-b border-steel-100" role="tablist">
      {tabs.map((t) => <button key={t.value} role="tab" aria-selected={value === t.value} onClick={() => onChange(t.value)} className={cn('-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold transition', value === t.value ? 'border-gold-500 text-navy-900' : 'border-transparent text-steel-500 hover:text-navy-900')}>{t.label}</button>)}
    </div>
  )
}

// ---------------------------------------------------------------- Modal
export function Modal({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className={cn('animate-pop max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-lift sm:rounded-3xl', wide ? 'sm:max-w-3xl' : 'sm:max-w-lg')}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-steel-100 bg-white px-5 py-4"><h2 className="font-display text-lg font-bold">{title}</h2><button onClick={onClose} className="rounded-lg p-1.5 text-steel-500 hover:bg-steel-100" aria-label="Fechar"><X className="h-5 w-5" /></button></div>
        <div className="px-5 py-5">{children}</div>
        {footer && <div className="sticky bottom-0 flex justify-end gap-2 border-t border-steel-100 bg-white px-5 py-4">{footer}</div>}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- Toast
type ToastT = { id: number; tone: 'ok' | 'bad' | 'info' | 'gold'; title: string; text?: string }
const ToastCtx = createContext<(t: Omit<ToastT, 'id'>) => void>(() => {})
export const useToast = () => useContext(ToastCtx)
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastT[]>([])
  const push = useCallback((t: Omit<ToastT, 'id'>) => { const id = Date.now() + Math.random(); setItems((xs) => [...xs, { ...t, id }].slice(-2)); setTimeout(() => setItems((xs) => xs.filter((x) => x.id !== id)), 4200) }, [])
  const icon = { ok: <CheckCircle2 className="h-5 w-5 text-ok-500" />, bad: <XCircle className="h-5 w-5 text-bad-500" />, info: <Info className="h-5 w-5 text-steel-500" />, gold: <span className="text-lg leading-none text-gold-500">★</span> }
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-3 z-[60] flex flex-col items-center gap-2 px-3" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className="pointer-events-auto flex w-full max-w-sm animate-pop items-start gap-3 rounded-2xl border border-steel-100 bg-white px-4 py-3 shadow-lift">
            {icon[t.tone]}<div className="text-sm"><div className="font-semibold">{t.title}</div>{t.text && <div className="text-steel-600">{t.text}</div>}</div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

// ---------------------------------------------------------------- Confirm
export function useConfirm() {
  const [state, setState] = useState<{ title: string; text: string; danger?: boolean; resolve: (v: boolean) => void } | null>(null)
  const ask = (title: string, text: string, danger?: boolean) => new Promise<boolean>((resolve) => setState({ title, text, danger, resolve }))
  const node = (
    <Modal open={!!state} onClose={() => { state?.resolve(false); setState(null) }} title={state?.title ?? ''}
      footer={<><Button variant="secondary" onClick={() => { state?.resolve(false); setState(null) }}>Voltar</Button><Button variant={state?.danger ? 'danger' : 'primary'} onClick={() => { state?.resolve(true); setState(null) }}>Confirmar</Button></>}>
      <p className="text-sm text-steel-600">{state?.text}</p>
    </Modal>
  )
  return { ask, node }
}

export const DemoNote = ({ children }: { children: ReactNode }) => (
  <div className="flex items-start gap-2 rounded-xl border border-warn-500/30 bg-warn-50 px-3 py-2 text-xs text-warn-700"><Info className="mt-0.5 h-4 w-4 shrink-0" /><div>{children}</div></div>
)
