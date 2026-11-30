import { cn } from '../lib/format'

// Gráficos SVG leves, sem dependências. Cores da identidade.

export function BarList({ items, max = 100, suffix = '%' }: { items: { label: string; value: number; sub?: string; tone?: 'ok' | 'warn' | 'bad' | 'gold' }[]; max?: number; suffix?: string }) {
  return (
    <div className="space-y-3">
      {items.map((it) => {
        const tone = it.tone ?? (it.value >= 70 ? 'ok' : it.value >= 50 ? 'warn' : 'bad')
        const c = { ok: 'bg-ok-500', warn: 'bg-warn-500', bad: 'bg-bad-500', gold: 'bg-gold-500' }[tone]
        return (
          <div key={it.label}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-sm"><span className="font-medium text-navy-900">{it.label}</span><span className="tabular-nums text-steel-600">{it.value}{suffix}{it.sub && <span className="ml-1 text-xs text-steel-400">{it.sub}</span>}</span></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-steel-100"><div className={cn('h-full rounded-full transition-all duration-700', c)} style={{ width: `${Math.min(100, (it.value / max) * 100)}%` }} /></div>
          </div>
        )
      })}
    </div>
  )
}

export function Columns({ data, height = 160, valueKey = 'value', lineKey, labelKey = 'label', lineMax = 100 }: { data: Record<string, number | string | null>[]; height?: number; valueKey?: string; lineKey?: string; labelKey?: string; lineMax?: number }) {
  const W = 600, H = height, pad = 24
  const max = Math.max(1, ...data.map((d) => Number(d[valueKey])))
  const bw = (W - pad * 2) / data.length
  const has = (d: Record<string, number | string | null>) => lineKey && d[lineKey] !== null && d[lineKey] !== undefined
  const pts = lineKey ? data.map((d, i) => (has(d) ? `${pad + bw * i + bw / 2},${H - 22 - (Number(d[lineKey]) / lineMax) * (H - 40)}` : null)).filter(Boolean).join(' ') : ''
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Gráfico de colunas">
      {[0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={pad} x2={W - pad} y1={H - 22 - g * (H - 40)} y2={H - 22 - g * (H - 40)} stroke="#E6EBF2" />)}
      {data.map((d, i) => {
        const v = Number(d[valueKey]); const h = (v / max) * (H - 40)
        return (
          <g key={i}>
            <rect x={pad + bw * i + bw * 0.2} y={H - 22 - h} width={bw * 0.6} height={Math.max(h, 0)} rx={4} fill="#1C3A63" opacity={0.85}><title>{`${d[labelKey]}: ${v}`}</title></rect>
            <text x={pad + bw * i + bw / 2} y={H - 6} textAnchor="middle" fontSize="11" fill="#5E7491">{String(d[labelKey])}</text>
          </g>
        )
      })}
      {lineKey && <polyline points={pts} fill="none" stroke="#B08D57" strokeWidth="2.5" strokeLinejoin="round" />}
      {lineKey && data.map((d, i) => has(d) && <circle key={i} cx={pad + bw * i + bw / 2} cy={H - 22 - (Number(d[lineKey]) / lineMax) * (H - 40)} r="3.5" fill="#B08D57"><title>{`${d[labelKey]}: ${d[lineKey]}%`}</title></circle>)}
    </svg>
  )
}

export function Spark({ values, max = 100 }: { values: number[]; max?: number }) {
  const W = 120, H = 32
  const pts = values.map((v, i) => `${(i / Math.max(1, values.length - 1)) * W},${H - (v / max) * H}`).join(' ')
  return <svg viewBox={`0 0 ${W} ${H}`} className="h-8 w-28"><polyline points={pts} fill="none" stroke="#B08D57" strokeWidth="2" /></svg>
}

/** Mapa de calor por assunto: cada célula é um assunto, cor = acerto. */
export function TopicMap({ items, onPick }: { items: { id: string; label: string; total: number; accuracy: number | null }[]; onPick?: (id: string) => void }) {
  const color = (a: number | null, t: number) => (a === null || t === 0 ? 'bg-steel-50 text-steel-400 border-dashed' : a >= 75 ? 'bg-ok-50 text-ok-700 border-ok-500/30' : a >= 55 ? 'bg-warn-50 text-warn-700 border-warn-500/30' : 'bg-bad-50 text-bad-700 border-bad-500/30')
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((it) => (
        <button key={it.id} onClick={() => onPick?.(it.id)} className={cn('rounded-xl border p-3 text-left transition hover:shadow-card', color(it.accuracy, it.total))}>
          <div className="text-sm font-semibold leading-tight">{it.label}</div>
          <div className="mt-1 text-xs">{it.total ? `${it.accuracy}% · ${it.total} resp.` : 'sem respostas'}</div>
        </button>
      ))}
    </div>
  )
}
