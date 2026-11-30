import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { api, type User } from '../data'
import { LoadingBlock } from '../components/ui'

type Ctx = { user: User | null; ready: boolean; setUser: (u: User | null) => void; refresh: () => Promise<void> }
const AuthCtx = createContext<Ctx>({ user: null, ready: false, setUser: () => {}, refresh: async () => {} })
export const useAuth = () => useContext(AuthCtx)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)
  const refresh = useCallback(async () => { try { setUser(await api.getSession()) } catch { setUser(null) } finally { setReady(true) } }, [])
  useEffect(() => { refresh() }, [refresh])
  return <AuthCtx.Provider value={{ user, ready, setUser, refresh }}>{children}</AuthCtx.Provider>
}

export function RequireAuth({ children, role }: { children: ReactNode; role?: 'admin' }) {
  const { user, ready } = useAuth()
  const loc = useLocation()
  if (!ready) return <div className="p-6"><LoadingBlock /></div>
  if (!user) return <Navigate to={`/entrar?voltar=${encodeURIComponent(loc.pathname)}`} replace />
  if (role === 'admin' && user.role !== 'admin') return <Navigate to="/app" replace />
  if (!role && user.role === 'candidate' && !user.onboarded && !loc.pathname.startsWith('/app/onboarding')) return <Navigate to="/app/onboarding" replace />
  return <>{children}</>
}
