import { Link } from 'react-router-dom'
import { cn } from '../lib/format'

const base = import.meta.env.BASE_URL

export const Emblem = ({ className, light }: { className?: string; light?: boolean }) => (
  <img src={`${base}brand/${light ? 'emblem-light' : 'emblem-dark'}.png`} alt="" aria-hidden className={cn('rounded-xl object-cover', className)} />
)

export function Wordmark({ dark, to = '/', className }: { dark?: boolean; to?: string; className?: string }) {
  return (
    <Link to={to} className={cn('flex items-center gap-2.5', className)} aria-label="OPERAÇÃO RM2 — início">
      <Emblem className="h-9 w-9" />
      <span className="leading-none">
        <span className={cn('block font-display text-[11px] font-extrabold tracking-[.22em]', dark ? 'text-steel-200' : 'text-navy-700')}>OPERAÇÃO</span>
        <span className={cn('block font-display text-xl font-extrabold tracking-tight', dark ? 'text-white' : 'text-navy-900')}>RM<span className="text-gold-500">2</span></span>
      </span>
    </Link>
  )
}

export const LogoFull = ({ dark, className }: { dark?: boolean; className?: string }) => (
  <img src={`${base}brand/${dark ? 'logo-dark' : 'logo-light'}.webp`} alt="OPERAÇÃO RM2 — Estude. Treine. Conquiste." className={className} />
)
