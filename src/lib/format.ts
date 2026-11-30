export const cn = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(' ')
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
export const dateBR = (s: string) => new Date(s).toLocaleDateString('pt-BR')
export const dateTimeBR = (s: string) => new Date(s).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
export function duration(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const ss = s % 60
  return h ? `${h}h ${String(m).padStart(2, '0')}min` : `${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
}
export function clock(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const ss = s % 60
  return `${h ? String(h).padStart(2, '0') + ':' : ''}${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
}
export const ORIGIN_LABEL: Record<string, string> = { RM2_OFICIAL: 'Prova RM2 Oficial', RM2_PRACA: 'Prova RM2 Praça', OUTRO_MB: 'Outro concurso MB', IA_INEDITA: 'Inédita (IA + revisão)', DEMO: 'Demonstração' }
export const MOD_LABEL: Record<string, string> = { OFICIAL: 'RM2 Oficial', PRACA: 'RM2 Praça' }
export const STATUS_LABEL: Record<string, string> = { TRIAL: 'Teste grátis', TRIAL_EXPIRED: 'Teste expirado', PENDING: 'Pagamento pendente', ACTIVE: 'Ativa', PAST_DUE: 'Inadimplente', SUSPENDED: 'Suspensa', CANCELED: 'Cancelada', EXPIRED: 'Expirada' }
export const DISTRICTS = ['1º DN', '2º DN', '3º DN', '4º DN', '5º DN', '6º DN', '7º DN', '8º DN', '9º DN']
