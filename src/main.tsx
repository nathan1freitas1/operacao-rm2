import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import { AuthProvider } from './lib/auth'
import { ToastProvider } from './components/ui'

// HashRouter: o protótipo funciona em qualquer hospedagem estática (Vercel, pasta local).
// VITE_ROUTER=memory: usado na versão publicada como artefato do Claude, que não repassa caminhos no hash.
// No app definitivo (Next.js ou similar) as rotas viram caminhos normais, com os mesmos nomes.
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : HashRouter
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <ToastProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ToastProvider>
    </Router>
  </StrictMode>,
)
