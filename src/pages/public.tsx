import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Target, Trophy, Timer, BarChart3, RotateCcw, Crosshair, TrendingUp, Flame, Check, ChevronDown, ShieldCheck, Smartphone, Compass, Anchor } from 'lucide-react'
import { Button, Card, Badge, Async, DemoNote } from '../components/ui'
import { LogoFull } from '../components/brand'
import { api } from '../data'
import { useAsync } from '../lib/hooks'
import { brl, cn } from '../lib/format'

const DIFS = [
  { icon: Target, t: 'Treino por questões', d: 'Questões organizadas por assunto de Português, com correção na hora e explicação de cada alternativa.' },
  { icon: Trophy, t: 'Gamificação', d: 'Pontos, níveis de rota e conquistas para manter a constância, sem infantilizar o estudo.' },
  { icon: Flame, t: 'Desafios e metas', d: 'Meta diária, desafios semanais e sequência de dias em rota.' },
  { icon: Timer, t: 'Simulados', d: 'Prova cronometrada no formato do edital, com resultado por assunto.' },
  { icon: BarChart3, t: 'Avaliação de desempenho', d: 'Acerto por assunto, por origem e evolução semana a semana.' },
  { icon: Crosshair, t: 'Identificação de dificuldades', d: 'O app aponta os assuntos com menor acerto e recomenda o próximo treino.' },
  { icon: RotateCcw, t: 'Revisão inteligente', d: 'Questões erradas voltam em intervalos crescentes até você dominar.' },
  { icon: TrendingUp, t: 'Acompanhamento da evolução', d: 'Histórico de treinos e simulados para ver o progresso real.' },
]

export function Landing() {
  return (
    <>
      <section className="compass-bg relative overflow-hidden bg-navy-900 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div className="animate-fade-up">
            <Badge tone="onDark" className="mb-4">RM2 Oficial · RM2 Praça</Badge>
            <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-5xl">Treine Português para o RM2 <span className="text-gold-400">questão por questão.</span></h1>
            <p className="mt-4 max-w-lg text-lg text-steel-200">Um app de treinamento gamificado: questões por assunto, simulados cronometrados, revisão inteligente e um painel que mostra exatamente onde você precisa melhorar.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/cadastro"><Button variant="gold" size="lg">Começar 48 h grátis</Button></Link>
              <Link to="/como-funciona"><Button variant="outline-light" size="lg">Como funciona</Button></Link>
            </div>
            <p className="mt-3 text-sm text-steel-300">Sem cartão no cadastro. Depois, R$ 19,90 por mês.</p>
          </div>
          <div className="relative mx-auto w-full max-w-sm animate-pop">
            <PhoneMock />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 max-w-2xl"><div className="text-xs font-bold uppercase tracking-[.2em] text-gold-600">Por que treinar aqui</div><h2 className="mt-2 text-3xl font-bold">Não é cursinho. É treino direcionado.</h2><p className="mt-2 text-steel-600">A prova objetiva do RM2 é de Língua Portuguesa. A OPERAÇÃO RM2 concentra o seu tempo em resolver, corrigir e revisar.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIFS.map((x) => <Card key={x.t} className="p-5 transition hover:-translate-y-0.5 hover:shadow-lift"><x.icon className="h-6 w-6 text-gold-600" /><h3 className="mt-3 font-display font-bold">{x.t}</h3><p className="mt-1 text-sm text-steel-600">{x.d}</p></Card>)}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Duas modalidades, um método</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[{ t: 'RM2 Oficial', d: 'Para profissionais de nível superior que vão concorrer ao Serviço Militar Voluntário como Oficial da Reserva de 2ª Classe.' }, { t: 'RM2 Praça', d: 'Para candidatos de nível fundamental e médio que vão concorrer como Praça da Reserva de 2ª Classe.' }].map((m) => (
              <Card key={m.t} className="relative overflow-hidden p-6"><Anchor className="absolute -right-4 -top-4 h-28 w-28 text-steel-50" /><h3 className="relative font-display text-xl font-bold">{m.t}</h3><p className="relative mt-2 text-sm text-steel-600">{m.d}</p><p className="relative mt-3 text-xs text-steel-500">Requisitos, vagas e datas variam por edital e por Distrito Naval. Confira sempre o aviso de convocação oficial.</p></Card>
            ))}
          </div>
        </div>
      </section>

      <HowSteps />

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <Card className="compass-bg flex flex-col items-start justify-between gap-6 bg-navy-900 p-8 text-white md:flex-row md:items-center">
          <div><h2 className="text-2xl font-bold">Comece a treinar hoje</h2><p className="mt-1 text-steel-200">48 horas com tudo liberado. Sem cartão.</p></div>
          <Link to="/cadastro"><Button variant="gold" size="lg">Criar conta grátis</Button></Link>
        </Card>
      </section>
    </>
  )
}

function PhoneMock() {
  return (
    <div className="rounded-[2.2rem] border-[10px] border-navy-950 bg-off shadow-lift">
      <div className="rounded-[1.6rem] bg-off p-4 text-navy-900">
        <div className="flex items-center justify-between"><span className="font-display text-sm font-bold">Painel de bordo</span><span className="chip bg-gold-500/15 text-gold-700"><Flame className="h-3 w-3" />6 dias</span></div>
        <div className="mt-3 rounded-2xl bg-navy-900 p-4 text-white"><div className="text-xs text-steel-300">Meta de hoje</div><div className="font-display text-2xl font-bold">14 / 20</div><div className="mt-2 h-2 rounded-full bg-white/10"><div className="h-2 w-[70%] rounded-full bg-gold-500" /></div></div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center"><div className="rounded-xl bg-white p-3 shadow-card"><div className="text-xs text-steel-500">Acerto</div><div className="font-display text-lg font-bold">72%</div></div><div className="rounded-xl bg-white p-3 shadow-card"><div className="text-xs text-steel-500">Revisões</div><div className="font-display text-lg font-bold">4</div></div></div>
        <div className="mt-3 rounded-xl bg-white p-3 text-xs shadow-card"><b>Recomendado:</b> reforço em Crase (acerto de 48%)</div>
        <div className="mt-3 rounded-xl bg-gold-500 py-3 text-center text-sm font-bold text-navy-950">INICIAR TREINAMENTO</div>
        <p className="mt-2 text-center text-[10px] text-steel-400">Tela ilustrativa · dados fictícios</p>
      </div>
    </div>
  )
}

function HowSteps() {
  const steps = [
    { t: 'Crie a conta', d: 'Sem cartão. Escolha RM2 Oficial ou RM2 Praça e o Distrito Naval de interesse.' },
    { t: 'Faça o diagnóstico', d: 'Um treino curto mostra o seu ponto de partida em cada assunto.' },
    { t: 'Treine com metas', d: 'Siga a missão recomendada, cumpra a meta diária e complete desafios.' },
    { t: 'Simule e revise', d: 'Simulados cronometrados e revisão inteligente das questões erradas.' },
  ]
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-bold">Como funciona</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => <li key={s.t} className="card p-5"><div className="grid h-9 w-9 place-items-center rounded-full bg-navy-900 font-display font-bold text-gold-400">{i + 1}</div><h3 className="mt-3 font-display font-bold">{s.t}</h3><p className="mt-1 text-sm text-steel-600">{s.d}</p></li>)}
      </ol>
    </section>
  )
}

export function Produto() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div><div className="text-xs font-bold uppercase tracking-[.2em] text-gold-600">Apresentação do produto</div><h1 className="mt-2 text-4xl font-extrabold">Uma plataforma de treino, não um curso.</h1><p className="mt-4 text-steel-600">A OPERAÇÃO RM2 é um aplicativo de treinamento gamificado por questões, feito para candidatos ao RM2 Oficial e ao RM2 Praça. O foco é a prova objetiva de Língua Portuguesa.</p>
          <ul className="mt-6 space-y-2 text-sm">{['Questões com origem sempre identificada: prova anterior, outro concurso da Marinha ou questão inédita revisada.', 'Explicação de cada alternativa e dica prática do assunto.', 'Painel de desempenho por assunto e recomendação do próximo treino.', 'Funciona no celular, como um app.'].map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-ok-500" />{x}</li>)}</ul>
        </div>
        <Card className="overflow-hidden p-0"><LogoFull dark className="w-full" /></Card>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {[{ i: ShieldCheck, t: 'Origem transparente', d: 'Toda questão mostra de onde veio. Questão de outro concurso nunca aparece como questão de RM2.' }, { i: Compass, t: 'Orientado por dados', d: 'O app mostra seus pontos fracos com base nas suas respostas, sem prometer aprovação.' }, { i: Smartphone, t: 'Feito para o celular', d: 'Treinos curtos de 5, 10 ou 15 questões cabem em qualquer intervalo do dia.' }].map((x) => <Card key={x.t} className="p-6"><x.i className="h-6 w-6 text-gold-600" /><h3 className="mt-3 font-display font-bold">{x.t}</h3><p className="mt-1 text-sm text-steel-600">{x.d}</p></Card>)}
      </div>
      <div className="mt-10"><DemoNote>O banco de questões reais ainda está em construção. Este protótipo usa questões fictícias identificadas como DEMO.</DemoNote></div>
    </div>
  )
}

export function ComoFunciona() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-extrabold">Como funciona</h1>
      <p className="mt-3 text-steel-600">Do cadastro ao simulado, cada etapa foi pensada para transformar tempo de estudo em questões resolvidas.</p>
      <HowSteps />
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ['Treino por assunto', 'Escolha crase, concordância, regência, pontuação e outros assuntos. Cada questão é corrigida na hora.'],
          ['Treino personalizado', 'Combine assuntos, dificuldade, origem e quantidade de questões.'],
          ['Desafio rápido', 'Rodadas de 5, 10 ou 15 questões para manter a sequência.'],
          ['Simulado', 'Cronômetro, navegação entre questões, marcação para revisão e gabarito só no final.'],
          ['Revisão inteligente', 'Errou? A questão volta hoje, depois em 1, 3, 7 e 15 dias.'],
          ['Caderno de erros e favoritas', 'Tudo o que você errou ou marcou, num só lugar.'],
        ].map(([t, d]) => <Card key={t} className="p-5"><h3 className="font-display font-bold">{t}</h3><p className="mt-1 text-sm text-steel-600">{d}</p></Card>)}
      </div>
    </div>
  )
}

export function Planos() {
  const st = useAsync(() => api.listPlans(), [])
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 text-center">
      <h1 className="text-4xl font-extrabold">Planos</h1>
      <p className="mt-3 text-steel-600">Teste tudo por 48 horas, sem cartão. Depois, assine para continuar.</p>
      <div className="mt-10">
        <Async state={st}>{(plans) => (
          <div className="flex flex-wrap justify-center gap-5">
            <Card className="w-full max-w-xs p-6 text-left"><h3 className="font-display text-lg font-bold">Teste grátis</h3><div className="mt-2 font-display text-4xl font-extrabold">R$ 0</div><div className="text-sm text-steel-500">por 48 horas</div><ul className="mt-5 space-y-2 text-sm">{['Todas as funções liberadas', 'Sem cartão no cadastro', 'Seu histórico fica salvo'].map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-ok-500" />{f}</li>)}</ul><Link to="/cadastro"><Button variant="secondary" className="mt-6 w-full">Começar teste</Button></Link></Card>
            {plans.map((p) => (
              <Card key={p.id} className={cn('w-full max-w-xs p-6 text-left', p.highlight && 'ring-2 ring-gold-500')}>
                {p.highlight && <Badge tone="gold" className="mb-2">Recomendado</Badge>}
                <h3 className="font-display text-lg font-bold">{p.name}</h3><div className="mt-2 font-display text-4xl font-extrabold">{brl(p.price)}</div><div className="text-sm text-steel-500">por {p.period}</div>
                <ul className="mt-5 space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-ok-500" />{f}</li>)}</ul>
                <Link to="/cadastro"><Button variant="gold" className="mt-6 w-full">Assinar após o teste</Button></Link>
              </Card>
            ))}
          </div>
        )}</Async>
      </div>
      <p className="mt-8 text-xs text-steel-500">Pagamento por Pix ou cartão. Cancelamento pelo próprio app. Preço de referência; pode mudar antes do lançamento.</p>
    </div>
  )
}

const FAQ = [
  ['A OPERAÇÃO RM2 tem vínculo com a Marinha?', 'Não. É uma plataforma independente de preparação. Informações oficiais estão nos avisos de convocação publicados por cada Distrito Naval.'],
  ['As questões são de provas oficiais?', 'O banco terá questões de provas anteriores, de outros concursos da Marinha e questões inéditas revisadas pela equipe. Cada questão mostra a sua origem. Neste protótipo, todas as questões são fictícias.'],
  ['Preciso de cartão para testar?', 'Não. O teste de 48 horas começa no cadastro, sem cartão.'],
  ['O que acontece quando o teste acaba?', 'Você continua com acesso ao seu histórico, mas os treinos ficam bloqueados até a assinatura ser confirmada.'],
  ['Serve para RM2 Oficial e RM2 Praça?', 'Sim. Você escolhe a modalidade no cadastro e pode trocar depois.'],
  ['O app garante aprovação?', 'Não. Nenhuma plataforma pode garantir aprovação. O app ajuda a treinar com método e a medir a sua evolução.'],
  ['Como cancelo?', 'Em Assinatura, no próprio app. O acesso continua até o fim do período já pago.'],
]
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-extrabold">Perguntas frequentes</h1>
      <div className="mt-8 space-y-3">
        {FAQ.map(([q, a], i) => (
          <Card key={q} className="overflow-hidden">
            <button className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-semibold" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>{q}<ChevronDown className={cn('h-5 w-5 shrink-0 transition', open === i && 'rotate-180')} /></button>
            {open === i && <p className="animate-fade-up px-5 pb-5 text-sm text-steel-600">{a}</p>}
          </Card>
        ))}
      </div>
    </div>
  )
}

export function Legal({ kind }: { kind: 'termos' | 'privacidade' }) {
  const t = kind === 'termos' ? 'Termos de uso' : 'Política de privacidade'
  const secs = kind === 'termos'
    ? ['Objeto do serviço', 'Cadastro e conta', 'Teste gratuito e assinatura', 'Cancelamento e reembolso', 'Uso do conteúdo', 'Ausência de vínculo com a Marinha do Brasil', 'Limitação de responsabilidade', 'Alterações destes termos']
    : ['Dados coletados', 'Finalidades e bases legais (LGPD)', 'Compartilhamento com fornecedores', 'Transferência internacional', 'Retenção e exclusão', 'Direitos do titular', 'Segurança', 'Contato do encarregado']
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t}</h1>
      <div className="mt-4"><DemoNote>Estrutura provisória. O texto final deve ser redigido e revisado por advogado antes do lançamento.</DemoNote></div>
      <ol className="mt-8 space-y-4">{secs.map((s, i) => <li key={s} className="card p-5"><h2 className="font-display font-bold">{i + 1}. {s}</h2><p className="mt-1 text-sm text-steel-500">[Texto a definir]</p></li>)}</ol>
    </div>
  )
}
