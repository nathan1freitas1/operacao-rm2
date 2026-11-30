import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FlaskConical, X, RotateCcw, Shield, User, UserPlus, Globe, Palette, WifiOff, Gauge } from 'lucide-react'
import { api, type SubscriptionStatus } from '../data'
import { useAuth } from '../lib/auth'
import { Button, Toggle, useToast, Segmented } from './ui'
import { STATUS_LABEL } from '../lib/format'

/** Painel flutuante do modo demonstração: troca de perfil, simulação de falhas e estados de assinatura. */
export function DemoPanel() {
  const [open, setOpen] = useState(false)
  const [fail, setFail] = useState(api.demo.getOffline())
  const [lat, setLat] = useState(api.demo.getLatency())
  const { setUser, user } = useAuth()
  const nav = useNavigate()
  const toast = useToast()

  const login = async (role: 'candidate' | 'admin' | 'new') => {
    let u
    try { u = await api.demo.quickLogin(role) } catch (e) { return toast({ tone: 'bad', title: 'Falhou', text: (e as Error).message }) }
    setUser(u); setOpen(false)
    nav(role === 'admin' ? '/admin' : role === 'new' ? '/app/onboarding' : '/app')
    toast({ tone: 'info', title: role === 'admin' ? 'Entrou como administrador demo' : role === 'new' ? 'Conta nova criada (sem histórico)' : 'Entrou como candidato demo' })
  }
  const setStatus = async (s: SubscriptionStatus) => { if (!user) return toast({ tone: 'bad', title: 'Entre com uma conta primeiro' }); try { await api.demo.setSubscriptionStatus(s) } catch (e) { return toast({ tone: 'bad', title: 'Falhou', text: (e as Error).message }) } toast({ tone: 'info', title: `Assinatura: ${STATUS_LABEL[s]}` }); window.dispatchEvent(new Event('rm2:billing')) }

  return (
    <>
      <button onClick={() => setOpen(true)} className="fixed bottom-24 right-2 z-40 flex items-center gap-2 rounded-full bg-warn-500 p-2.5 text-xs font-bold text-navy-950 opacity-90 shadow-lift hover:bg-gold-400 hover:opacity-100 sm:right-3 sm:px-3.5 sm:py-2" aria-label="Abrir painel de demonstração">
        <FlaskConical className="h-4 w-4" /><span className="hidden sm:inline">DEMO</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-[55] flex justify-end bg-navy-950/40" onClick={() => setOpen(false)}>
          <aside onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-sm animate-fade-up overflow-y-auto bg-white p-5 shadow-lift">
            <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-lg font-bold">Modo demonstração</h2><button onClick={() => setOpen(false)} aria-label="Fechar"><X className="h-5 w-5" /></button></div>
            <p className="mb-4 text-xs text-steel-600">Ferramentas para testar o protótipo. Não existem no produto final. Todos os dados são fictícios e ficam só neste navegador.</p>

            <h3 className="label">Entrar como</h3>
            <div className="mb-5 grid gap-2">
              <Button variant="secondary" icon={<User className="h-4 w-4" />} onClick={() => login('candidate')}>Candidato demo (com histórico)</Button>
              <Button variant="secondary" icon={<UserPlus className="h-4 w-4" />} onClick={() => login('new')}>Novo candidato (vazio + onboarding)</Button>
              <Button variant="secondary" icon={<Shield className="h-4 w-4" />} onClick={() => login('admin')}>Administrador</Button>
            </div>

            <h3 className="label">Ir para</h3>
            <div className="mb-5 grid grid-cols-2 gap-2">
              <Button size="sm" variant="ghost" icon={<Globe className="h-4 w-4" />} onClick={() => { nav('/'); setOpen(false) }}>Site</Button>
              <Button size="sm" variant="ghost" icon={<Palette className="h-4 w-4" />} onClick={() => { nav('/design-system'); setOpen(false) }}>Design system</Button>
            </div>

            <h3 className="label">Estado da assinatura (conta atual)</h3>
            <div className="mb-2 grid grid-cols-2 gap-2">
              {(['TRIAL', 'TRIAL_EXPIRED', 'ACTIVE', 'PAST_DUE', 'CANCELED', 'SUSPENDED'] as SubscriptionStatus[]).map((s) => <Button key={s} size="sm" variant="secondary" onClick={() => setStatus(s)}>{STATUS_LABEL[s]}</Button>)}
            </div>
            <p className="mb-5 text-xs text-steel-500">Sem acesso: teste expirado, suspensa, expirada, pendente.</p>

            <h3 className="label">Rede</h3>
            <div className="mb-3 flex items-center gap-2 text-sm"><WifiOff className="h-4 w-4 text-steel-500" /><Toggle checked={fail} onChange={(v) => { setFail(v); api.demo.setOffline(v) }} label="Simular rede fora do ar" /></div>
            <p className="-mt-2 mb-3 text-xs text-steel-500">Enquanto ligado, todas as telas mostram o estado de erro com “Tentar novamente”.</p>
            <div className="mb-5 flex items-center gap-2 text-sm"><Gauge className="h-4 w-4 text-steel-500" />
              <Segmented value={lat} onChange={(v) => { setLat(v); api.demo.setLatency(v) }} options={[{ value: 0, label: 'Rápida' }, { value: 350, label: 'Normal' }, { value: 1800, label: 'Lenta' }]} />
            </div>

            <Button variant="danger" className="w-full" icon={<RotateCcw className="h-4 w-4" />} onClick={async () => { await api.demo.reset(); nav('/', { replace: true }); setUser(null); setOpen(false); toast({ tone: 'info', title: 'Dados de demonstração restaurados' }) }}>Restaurar dados iniciais</Button>
          </aside>
        </div>
      )}
    </>
  )
}

export const DemoRibbon = () => (
  <div className="bg-[repeating-linear-gradient(135deg,#C98A12_0_10px,#B08D57_10px_20px)] px-3 py-1 text-center text-[11px] font-bold uppercase tracking-wider text-navy-950">
    Protótipo navegável · dados fictícios de demonstração · nenhuma questão oficial
  </div>
)
