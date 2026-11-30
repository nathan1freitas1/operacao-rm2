import { createContext, useContext, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Home, Target, Timer, Trophy, BarChart3, RotateCcw, BookX, Star, CreditCard, UserCircle, MoreHorizontal, LogOut, Flame, Clock, X, Radio } from 'lucide-react'
import { api } from '../data'
import { useAuth } from '../lib/auth'
import { useAsync, useNow } from '../lib/hooks'
import { Wordmark } from '../components/brand'
import { DemoRibbon } from '../components/DemoPanel'
import { cn, clock, MOD_LABEL } from '../lib/format'

type Billing = Awaited<ReturnType<typeof api.getBilling>>
const BillingCtx = createContext<{ billing: Billing | null; reload: () => void }>({ billing: null, reload: () => {} })
export const useBilling = () => useContext(BillingCtx)

const NAV = [
  { to: '/app', label: 'Início', icon: Home, end: true },
  { to: '/app/treinar', label: 'Treinar', icon: Target },
  { to: '/app/simulados', label: 'Simulados', icon: Timer },
  { to: '/app/desafios', label: 'Desafios', icon: Trophy },
  { to: '/app/desempenho', label: 'Meu desempenho', icon: BarChart3 },
  { to: '/app/revisao', label: 'Revisão inteligente', icon: RotateCcw },
  { to: '/app/erros', label: 'Caderno de erros', icon: BookX },
  { to: '/app/favoritas', label: 'Favoritas', icon: Star },
  { to: '/app/radar', label: 'Radar', icon: Radio },
  { to: '/app/assinatura', label: 'Assinatura', icon: CreditCard },
  { to: '/app/perfil', label: 'Perfil', icon: UserCircle },
]
const BOTTOM = NAV.slice(0, 3).concat(NAV[4])

export default function AppLayout() {
  const { user, setUser } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const billing = useAsync(() => api.getBilling(), [loc.pathname])
  const game = useAsync(() => api.getGamification(), [loc.pathname])
  const [more, setMore] = useState(false)
  const t = useNow(1000)
  useEffect(() => { const h = () => billing.reload(); window.addEventListener('rm2:billing', h); return () => window.removeEventListener('rm2:billing', h) }, [billing])
  useEffect(() => { setMore(false); window.scrollTo(0, 0) }, [loc.pathname])

  const focus = loc.pathname.includes('/sessao/') || loc.pathname.includes('/simulados/executar/') || loc.pathname.startsWith('/app/onboarding')
  const b = billing.data
  const trialLeft = b?.subscription.status === 'TRIAL' && b.subscription.trialEndsAt ? Date.parse(b.subscription.trialEndsAt) - t : null
  const logout = async () => { await api.signOut(); nav('/', { replace: true }); setUser(null) }

  if (focus) return <BillingCtx.Provider value={{ billing: b, reload: billing.reload }}><DemoRibbon /><Outlet /></BillingCtx.Provider>

  return (
    <BillingCtx.Provider value={{ billing: b, reload: billing.reload }}>
      <DemoRibbon />
      <div className="flex min-h-screen">
        {/* Desktop sidebar */}
        <aside className="compass-bg sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-900 p-4 lg:flex">
          <Wordmark dark to="/app" className="px-2 py-2" />
          <div className="mt-2 rounded-xl bg-white/5 px-3 py-2 text-xs text-steel-200">Modalidade: <b className="text-white">{user?.modality ? MOD_LABEL[user.modality] : '—'}</b>{user?.district && <> · {user.district}</>}</div>
          <nav className="mt-4 flex-1 space-y-0.5 overflow-y-auto">
            {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cn('nav-item', isActive && 'nav-item-active')}><n.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />{n.label}</NavLink>)}
          </nav>
          <button onClick={logout} className="nav-item mt-2"><LogOut className="h-[18px] w-[18px]" />Sair</button>
        </aside>

        <div className="min-w-0 flex-1">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-steel-100 bg-off/90 px-4 py-2.5 backdrop-blur lg:px-8">
            <div className="lg:hidden"><Wordmark to="/app" /></div>
            <div className="hidden text-sm text-steel-600 lg:block">Olá, <b className="text-navy-900">{user?.name.split(' ')[0]}</b></div>
            <div className="flex items-center gap-2">
              {trialLeft !== null && trialLeft > 0 && (
                <Link to="/app/assinatura" className={cn('chip gap-1.5 py-1', trialLeft < 3 * 3600000 ? 'bg-bad-50 text-bad-700' : 'bg-gold-500/15 text-gold-700')}><Clock className="h-3.5 w-3.5" /><span className="hidden sm:inline">Teste grátis:</span> {clock(trialLeft)}</Link>
              )}
              {b && !b.hasAccess && <Link to="/app/assinatura" className="chip bg-bad-50 py-1 text-bad-700">Acesso bloqueado · assinar</Link>}
              {game.data && <Link to="/app/desafios" className="chip gap-1.5 bg-white py-1 text-navy-800 ring-1 ring-steel-200"><Flame className="h-3.5 w-3.5 text-gold-600" />{game.data.streak}<span className="text-steel-300">|</span><span className="font-bold text-gold-700">{game.data.points}</span> pts</Link>}
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 pb-28 pt-6 lg:px-8 lg:pb-12"><Outlet /></main>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-steel-100 bg-white lg:hidden" aria-label="Navegação principal">
        {BOTTOM.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cn('flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold', isActive ? 'text-navy-900' : 'text-steel-400')}>{({ isActive }) => <><n.icon className={cn('h-5 w-5', isActive && 'text-gold-600')} />{n.label === 'Meu desempenho' ? 'Desempenho' : n.label}</>}</NavLink>)}
        <button onClick={() => setMore(true)} className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-steel-400"><MoreHorizontal className="h-5 w-5" />Mais</button>
      </nav>
      {more && (
        <div className="fixed inset-0 z-50 flex items-end bg-navy-950/40 lg:hidden" onClick={() => setMore(false)}>
          <div className="w-full animate-fade-up rounded-t-3xl bg-white p-4 pb-8" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between"><span className="font-display font-bold">Mais</span><button onClick={() => setMore(false)} aria-label="Fechar"><X className="h-5 w-5" /></button></div>
            <div className="grid grid-cols-3 gap-2">
              {[NAV[3], ...NAV.slice(5)].map((n) => <Link key={n.to} to={n.to} className="flex flex-col items-center gap-1 rounded-2xl bg-steel-50 p-3 text-center text-xs font-semibold"><n.icon className="h-5 w-5 text-gold-600" />{n.label}</Link>)}
              <button onClick={logout} className="flex flex-col items-center gap-1 rounded-2xl bg-steel-50 p-3 text-xs font-semibold"><LogOut className="h-5 w-5 text-steel-500" />Sair</button>
            </div>
          </div>
        </div>
      )}
    </BillingCtx.Provider>
  )
}
