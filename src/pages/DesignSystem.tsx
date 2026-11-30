import { useState } from 'react'
import { Star, Play } from 'lucide-react'
import { Badge, Button, Card, EmptyState, ErrorState, Field, LoadingBlock, Modal, OriginBadge, Progress, Ring, Segmented, Stat, Tabs, Toggle, useToast, DemoNote } from '../components/ui'
import { BarList, Columns, TopicMap } from '../components/charts'
import { Emblem, LogoFull, Wordmark } from '../components/brand'
import { Options } from './app/shared'
import { QUESTIONS } from '../data/demo/content'

const COLORS = [
  ['Azul-marinho profundo', 'navy-900', '#0B1F3A', 'Cor principal: barras, botões primários, cabeçalhos'],
  ['Marinho noturno', 'navy-950', '#06111F', 'Fundos escuros, rodapé, admin'],
  ['Dourado fosco', 'gold-500', '#B08D57', 'Destaque: CTA principal, progresso, conquistas'],
  ['Dourado claro', 'gold-400', '#C6A66E', 'Destaque sobre fundo escuro'],
  ['Off-white', 'off', '#F7F5F0', 'Fundo de leitura'],
  ['Azul acinzentado', 'steel-500', '#5E7491', 'Texto secundário, ícones'],
  ['Azul acinzentado claro', 'steel-100', '#E6EBF2', 'Bordas, trilhos de progresso'],
  ['Acerto', 'ok-500', '#2E8B57', 'Feedback correto'],
  ['Erro', 'bad-500', '#C0392B', 'Feedback incorreto, ações destrutivas'],
  ['Atenção', 'warn-500', '#C98A12', 'Avisos, modo demonstração'],
]

export default function DesignSystem() {
  const [open, setOpen] = useState(false)
  const [seg, setSeg] = useState('a')
  const [tab, setTab] = useState('1')
  const [tog, setTog] = useState(true)
  const [ch, setCh] = useState<'A' | 'B' | 'C' | 'D' | 'E' | null>('B')
  const toast = useToast()
  const q = QUESTIONS[0]
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12">
      <div><div className="text-xs font-bold uppercase tracking-[.2em] text-gold-600">Design system v0.1</div><h1 className="mt-2 text-4xl font-extrabold">OPERAÇÃO RM2 · componentes e tokens</h1><p className="mt-2 max-w-2xl text-steel-600">Referência viva: tudo nesta página é o mesmo componente usado nas telas. Tokens no tailwind.config.js; componentes em src/components.</p></div>

      <section><h2 className="mb-4 text-2xl font-bold">Marca</h2>
        <div className="grid gap-4 md:grid-cols-3"><Card className="grid place-items-center p-6"><Wordmark /></Card><Card className="grid place-items-center bg-navy-900 p-6"><Wordmark dark /></Card><Card className="grid place-items-center p-6"><Emblem className="h-20 w-20" /></Card></div>
        <div className="mt-4 grid gap-4 md:grid-cols-2"><Card className="overflow-hidden"><LogoFull className="w-full" /></Card><Card className="overflow-hidden"><LogoFull dark className="w-full" /></Card></div>
        <p className="mt-2 text-xs text-steel-500">Logos fornecidos pelo projeto. Slogan da marca: “Estude. Treine. Conquiste.” Nenhum símbolo oficial da Marinha.</p>
      </section>

      <section><h2 className="mb-4 text-2xl font-bold">Cores</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{COLORS.map(([n, t, hex, use]) => <Card key={t} className="overflow-hidden"><div className="h-16" style={{ background: hex }} /><div className="p-3 text-xs"><div className="font-semibold text-navy-900">{n}</div><div className="font-mono text-steel-500">{t} · {hex}</div><div className="mt-1 text-steel-500">{use}</div></div></Card>)}</div>
      </section>

      <section><h2 className="mb-4 text-2xl font-bold">Tipografia</h2>
        <Card className="space-y-3 p-6"><div className="font-display text-4xl font-extrabold">Montserrat 800 · Títulos</div><div className="font-display text-2xl font-bold">Montserrat 700 · Subtítulos e números</div><div className="text-base">Inter 400 · Texto corrido e enunciados, com boa leitura em telas pequenas.</div><div className="text-xs font-semibold uppercase tracking-wider text-steel-500">Inter 600 · Rótulos</div><p className="font-serif text-[15px]">Serifa do sistema · textos-base de interpretação</p></Card>
      </section>

      <section><h2 className="mb-4 text-2xl font-bold">Botões e selos</h2>
        <Card className="flex flex-wrap items-center gap-3 p-6"><Button>Primário</Button><Button variant="gold" icon={<Play className="h-4 w-4" />}>Destaque</Button><Button variant="secondary">Secundário</Button><Button variant="ghost">Discreto</Button><Button variant="danger">Destrutivo</Button><Button loading>Carregando</Button><Button disabled>Desativado</Button><Button size="sm">Pequeno</Button><Button size="lg">Grande</Button></Card>
        <Card className="mt-3 flex flex-wrap items-center gap-2 p-6"><Badge tone="navy">navy</Badge><Badge tone="gold">gold</Badge><Badge tone="ok">ok</Badge><Badge tone="bad">bad</Badge><Badge tone="warn">warn</Badge><Badge tone="steel">steel</Badge><Badge tone="demo">demo</Badge><OriginBadge origin="RM2_OFICIAL" /><OriginBadge origin="RM2_PRACA" /><OriginBadge origin="OUTRO_MB" /><OriginBadge origin="IA_INEDITA" /><OriginBadge origin="DEMO" formatLike="OFICIAL" /></Card>
      </section>

      <section><h2 className="mb-4 text-2xl font-bold">Formulário e controles</h2>
        <Card className="grid gap-4 p-6 md:grid-cols-3"><Field label="Campo"><input className="input" placeholder="Digite" /></Field><Field label="Com erro" error="Mensagem de erro"><input className="input input-error" /></Field><Field label="Seleção"><select className="input"><option>Opção</option></select></Field><Segmented value={seg} onChange={setSeg} options={[{ value: 'a', label: 'Opção A' }, { value: 'b', label: 'Opção B' }]} /><Toggle checked={tog} onChange={setTog} label="Alternar" /><div className="flex gap-2"><Button variant="secondary" onClick={() => setOpen(true)}>Abrir modal</Button><Button variant="secondary" onClick={() => toast({ tone: 'ok', title: 'Confirmação', text: 'Mensagem de exemplo.' })}>Toast</Button></div></Card>
        <div className="mt-3"><Tabs value={tab} onChange={setTab} tabs={[{ value: '1', label: 'Aba 1' }, { value: '2', label: 'Aba 2' }]} /></div>
      </section>

      <section><h2 className="mb-4 text-2xl font-bold">Questão</h2>
        <div className="grid gap-4 md:grid-cols-2"><Card className="p-5"><div className="label">Seleção</div><Options q={q} chosen={ch} onChoose={setCh} /></Card><Card className="p-5"><div className="label">Correção</div><Options q={q} chosen="A" reveal /></Card></div>
      </section>

      <section><h2 className="mb-4 text-2xl font-bold">Dados e progresso</h2>
        <div className="grid gap-4 md:grid-cols-4"><Stat label="Indicador" value="72%" hint="texto de apoio" icon={<Star className="h-4 w-4" />} /><Card className="grid place-items-center p-4"><Ring value={68} label="68%" sub="acerto" /></Card><Card className="space-y-3 p-4"><Progress value={30} /><Progress value={60} tone="navy" /><Progress value={90} tone="ok" /></Card><Card className="p-4"><BarList items={[{ label: 'Crase', value: 48 }, { label: 'Pontuação', value: 71 }, { label: 'Semântica', value: 86 }]} /></Card></div>
        <div className="mt-4 grid gap-4 md:grid-cols-2"><Card className="p-4"><Columns data={[{ label: 'S1', value: 40, line: 55 }, { label: 'S2', value: 65, line: 61 }, { label: 'S3', value: 52, line: 66 }, { label: 'S4', value: 80, line: 70 }]} lineKey="line" /></Card><Card className="p-4"><TopicMap items={[{ id: '1', label: 'Crase', total: 20, accuracy: 48 }, { id: '2', label: 'Pontuação', total: 15, accuracy: 70 }, { id: '3', label: 'Semântica', total: 12, accuracy: 85 }, { id: '4', label: 'Morfologia', total: 0, accuracy: null }]} /></Card></div>
      </section>

      <section><h2 className="mb-4 text-2xl font-bold">Estados</h2>
        <div className="grid gap-4 md:grid-cols-3"><div><div className="label">Carregando</div><LoadingBlock rows={2} /></div><div><div className="label">Vazio</div><EmptyState title="Nada por aqui" text="Mensagem explicando o vazio e o próximo passo." action={<Button size="sm">Ação</Button>} /></div><div><div className="label">Erro</div><ErrorState error={new Error('Não foi possível conectar.')} onRetry={() => {}} /></div></div>
        <div className="mt-4"><DemoNote>Aviso de demonstração: usado em tudo que é fictício ou simulado.</DemoNote></div>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title="Modal de exemplo" footer={<Button onClick={() => setOpen(false)}>Fechar</Button>}><p className="text-sm text-steel-600">No celular abre como folha inferior; no desktop, centralizado. Fecha com Esc ou toque fora.</p></Modal>
    </div>
  )
}
