import { Route, Routes, Link } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import AppLayout from './layouts/AppLayout'
import AdminLayout from './layouts/AdminLayout'
import { RequireAuth } from './lib/auth'
import { DemoPanel } from './components/DemoPanel'
import { Button } from './components/ui'
import * as P from './pages/public'
import * as A from './pages/auth'
import * as C from './pages/app'
import * as S from './pages/app/sessions'
import * as M from './pages/admin'
import DesignSystem from './pages/DesignSystem'

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<P.Landing />} />
          <Route path="/produto" element={<P.Produto />} />
          <Route path="/como-funciona" element={<P.ComoFunciona />} />
          <Route path="/planos" element={<P.Planos />} />
          <Route path="/faq" element={<P.Faq />} />
          <Route path="/termos" element={<P.Legal kind="termos" />} />
          <Route path="/privacidade" element={<P.Legal kind="privacidade" />} />
          <Route path="/design-system" element={<DesignSystem />} />
        </Route>
        <Route path="/entrar" element={<A.Login />} />
        <Route path="/cadastro" element={<A.Cadastro />} />
        <Route path="/recuperar-senha" element={<A.Recuperar />} />

        <Route path="/app" element={<RequireAuth><AppLayout /></RequireAuth>}>
          <Route index element={<C.Painel />} />
          <Route path="onboarding" element={<C.Onboarding />} />
          <Route path="modalidade" element={<C.Modalidade />} />
          <Route path="treinar" element={<C.Treinar />} />
          <Route path="treinar/assunto" element={<C.TreinoAssunto />} />
          <Route path="treinar/personalizado" element={<C.TreinoPersonalizado />} />
          <Route path="sessao/:id" element={<S.Sessao />} />
          <Route path="sessao/:id/resultado" element={<S.SessaoResultado />} />
          <Route path="questao/:id" element={<S.QuestaoView />} />
          <Route path="desafios" element={<C.Desafios />} />
          <Route path="simulados" element={<S.Simulados />} />
          <Route path="simulados/executar/:id" element={<S.SimuladoExec />} />
          <Route path="simulados/:id/resultado" element={<S.SimuladoResultado />} />
          <Route path="desempenho" element={<C.Desempenho />} />
          <Route path="revisao" element={<C.Revisao />} />
          <Route path="erros" element={<C.Erros />} />
          <Route path="favoritas" element={<C.Favoritas />} />
          <Route path="radar" element={<C.Radar />} />
          <Route path="perfil" element={<C.Perfil />} />
          <Route path="assinatura" element={<C.Assinatura />} />
        </Route>

        <Route path="/admin" element={<RequireAuth role="admin"><AdminLayout /></RequireAuth>}>
          <Route index element={<M.Dashboard />} />
          <Route path="usuarios" element={<M.Usuarios />} />
          <Route path="modalidades" element={<M.Modalidades />} />
          <Route path="questoes" element={<M.Questoes />} />
          <Route path="importacao" element={<M.Importacao />} />
          <Route path="gabaritos" element={<M.Gabaritos />} />
          <Route path="classificacao" element={<M.Classificacao />} />
          <Route path="ia" element={<M.QuestoesIA />} />
          <Route path="editais" element={<M.Editais />} />
          <Route path="radar" element={<M.RadarAdmin />} />
          <Route path="relatorios" element={<M.Relatorios />} />
          <Route path="planos" element={<M.Planos />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <DemoPanel />
    </>
  )
}

function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-navy-900 p-6 text-center text-white">
      <div><div className="font-display text-6xl font-extrabold text-gold-500">404</div><p className="mt-2 text-steel-200">Rota fora do mapa. Esta página não existe.</p><Link to="/"><Button variant="gold" className="mt-6">Voltar ao início</Button></Link></div>
    </div>
  )
}
