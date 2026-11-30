import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Wordmark } from '../components/brand'
import { Button } from '../components/ui'
import { useAuth } from '../lib/auth'
import { DemoRibbon } from '../components/DemoPanel'
import { cn } from '../lib/format'

const LINKS = [
  { to: '/produto', label: 'Produto' },
  { to: '/como-funciona', label: 'Como funciona' },
  { to: '/planos', label: 'Planos' },
  { to: '/faq', label: 'FAQ' },
]

export default function PublicLayout() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  return (
    <div className="min-h-screen bg-off">
      <DemoRibbon />
      <header className="sticky top-0 z-30 border-b border-white/10 bg-navy-900/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Wordmark dark />
          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => <NavLink key={l.to} to={l.to} className={({ isActive }) => cn('rounded-lg px-3 py-2 text-sm font-medium transition', isActive ? 'text-gold-400' : 'text-steel-200 hover:text-white')}>{l.label}</NavLink>)}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            {user ? <Link to={user.role === 'admin' ? '/admin' : '/app'}><Button variant="gold" size="sm">Ir para {user.role === 'admin' ? 'o painel' : 'o app'}</Button></Link>
              : <><Link to="/entrar"><Button variant="outline-light" size="sm">Entrar</Button></Link><Link to="/cadastro"><Button variant="gold" size="sm">Começar 48 h grátis</Button></Link></>}
          </div>
          <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <div className="border-t border-white/10 px-4 pb-4 md:hidden">
            {LINKS.map((l) => <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block py-2.5 text-steel-100">{l.label}</Link>)}
            <div className="mt-2 grid grid-cols-2 gap-2"><Link to="/entrar" onClick={() => setOpen(false)}><Button variant="outline-light" className="w-full">Entrar</Button></Link><Link to="/cadastro" onClick={() => setOpen(false)}><Button variant="gold" className="w-full">Começar grátis</Button></Link></div>
          </div>
        )}
      </header>
      <main><Outlet /></main>
      <footer className="bg-navy-950 text-steel-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
          <div><Wordmark dark /><p className="mt-3 text-sm">Estude. Treine. Conquiste.</p></div>
          <div className="text-sm"><div className="mb-2 font-semibold text-white">Produto</div>{LINKS.map((l) => <Link key={l.to} to={l.to} className="block py-1 hover:text-white">{l.label}</Link>)}</div>
          <div className="text-sm"><div className="mb-2 font-semibold text-white">Legal</div><Link to="/termos" className="block py-1 hover:text-white">Termos de uso</Link><Link to="/privacidade" className="block py-1 hover:text-white">Política de privacidade</Link></div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-steel-400">
          Plataforma independente de preparação. Sem vínculo com a Marinha do Brasil. As informações oficiais estão nos editais publicados pelos Distritos Navais.
        </div>
      </footer>
    </div>
  )
}
