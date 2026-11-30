import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Users, Layers, FileQuestion, Upload, KeySquare, Tags, Sparkles, FileText, Radio, BarChart3, CreditCard, LogOut, Menu, X, ExternalLink } from 'lucide-react'
import { api } from '../data'
import { useAuth } from '../lib/auth'
import { Wordmark } from '../components/brand'
import { DemoRibbon } from '../components/DemoPanel'
import { cn } from '../lib/format'

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/usuarios', label: 'Usuários', icon: Users },
  { to: '/admin/modalidades', label: 'Modalidades', icon: Layers },
  { to: '/admin/questoes', label: 'Questões', icon: FileQuestion },
  { to: '/admin/importacao', label: 'Importação de provas', icon: Upload },
  { to: '/admin/gabaritos', label: 'Gabaritos', icon: KeySquare },
  { to: '/admin/classificacao', label: 'Classificação', icon: Tags },
  { to: '/admin/ia', label: 'Questões de IA', icon: Sparkles },
  { to: '/admin/editais', label: 'Editais', icon: FileText },
  { to: '/admin/radar', label: 'Radar de comunicados', icon: Radio },
  { to: '/admin/relatorios', label: 'Relatórios', icon: BarChart3 },
  { to: '/admin/planos', label: 'Planos e assinaturas', icon: CreditCard },
]

export default function AdminLayout() {
  const { user, setUser } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [loc.pathname])
  const logout = async () => { await api.signOut(); nav('/', { replace: true }); setUser(null) }
  const side = (
    <>
      <Wordmark dark to="/admin" className="px-2 py-2" />
      <div className="mx-2 mt-1 text-[11px] font-bold uppercase tracking-[.2em] text-gold-400">Painel administrativo</div>
      <nav className="mt-4 flex-1 space-y-0.5 overflow-y-auto">{NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cn('nav-item', isActive && 'nav-item-active')}><n.icon className="h-[18px] w-[18px]" />{n.label}</NavLink>)}</nav>
      <Link to="/app" className="nav-item"><ExternalLink className="h-[18px] w-[18px]" />Ver app do candidato</Link>
      <button onClick={logout} className="nav-item"><LogOut className="h-[18px] w-[18px]" />Sair</button>
    </>
  )
  return (
    <>
      <DemoRibbon />
      <div className="flex min-h-screen bg-steel-50">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-950 p-4 lg:flex">{side}</aside>
        {open && <div className="fixed inset-0 z-50 bg-navy-950/50 lg:hidden" onClick={() => setOpen(false)}><aside className="flex h-full w-72 flex-col bg-navy-950 p-4" onClick={(e) => e.stopPropagation()}><button className="self-end text-white" onClick={() => setOpen(false)} aria-label="Fechar"><X /></button>{side}</aside></div>}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-steel-100 bg-white/90 px-4 py-3 backdrop-blur lg:px-8">
            <div className="flex items-center gap-3"><button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Menu"><Menu /></button><span className="text-sm text-steel-600">Administração · <span className="font-semibold text-warn-700">dados de demonstração</span></span></div>
            <div className="text-sm"><span className="hidden sm:inline text-steel-500">Conectado como </span><b>{user?.name}</b> <span className="chip ml-1 bg-navy-900 text-white">Admin</span></div>
          </header>
          <main className="mx-auto max-w-7xl px-4 pb-24 pt-6 lg:px-8"><Outlet /></main>
        </div>
      </div>
    </>
  )
}
