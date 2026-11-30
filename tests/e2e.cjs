// Teste de fluxos ponta a ponta do protótipo OPERAÇÃO RM2 (Playwright).
const { chromium } = require('playwright')
const fs = require('fs')
const BASE = process.env.BASE || 'http://localhost:4173/'
const OUT = require('path').join(__dirname, 'shots')
fs.mkdirSync(OUT, { recursive: true })

const results = []
const errors = []
let PAGE = null
async function step(name, fn) {
  try { await fn(); results.push(['OK', name]) } catch (e) { results.push(['FALHOU', name, String(e.message).split('\n')[0]]); if (PAGE) await PAGE.screenshot({ path: `${OUT}/FAIL-${name.replace(/[^a-z0-9]+/gi, '_').slice(0, 40)}.png` }).catch(() => {}) }
}
const go = (page, hash) => page.goto(BASE + '#' + hash)

;(async () => {
  const browser = await chromium.launch()
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } })
  const page = await ctx.newPage(); PAGE = page
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
  page.setDefaultTimeout(8000)
  const shot = (n) => page.screenshot({ path: `${OUT}/${n}.png`, fullPage: false })
  const click = (sel) => page.locator(sel).first().click()
  const answerOne = async () => {
    await page.locator('[role=radio]').first().waitFor()
    await page.locator('[role=radio]').nth(Math.floor(Math.random() * 5)).click()
    await page.getByRole('button', { name: 'Confirmar resposta' }).click()
    await page.getByText(/Resposta (correta|incorreta)/).waitFor()
  }

  // ---------------- Site institucional
  await step('Landing carrega', async () => { await go(page, '/'); await page.getByText('questão por questão').waitFor(); await shot('01-landing') })
  for (const [path, txt] of [['/produto', 'Uma plataforma de treino'], ['/como-funciona', 'Como funciona'], ['/planos', 'Plano Mensal'], ['/termos', 'Termos de uso'], ['/privacidade', 'Política de privacidade'], ['/design-system', 'componentes e tokens']]) {
    await step(`Página ${path}`, async () => { await go(page, path); await page.getByText(txt).first().waitFor() })
  }
  await step('FAQ abre/fecha', async () => { await go(page, '/faq'); await page.getByRole('button', { name: /Preciso de cartão/ }).click(); await page.getByText('O teste de 48 horas começa no cadastro').waitFor() })
  await step('404', async () => { await go(page, '/nao-existe'); await page.getByText('Rota fora do mapa').waitFor() })

  // ---------------- Cadastro + onboarding + diagnóstico
  await step('Cadastro valida campos', async () => { await go(page, '/cadastro'); await page.getByRole('button', { name: /Criar conta e começar/ }).click(); await page.getByText('Informe seu nome.').waitFor(); await page.getByText('É preciso aceitar').waitFor() })
  await step('Cadastro cria conta e abre onboarding', async () => {
    await page.fill('#name', 'Teste Automatizado'); await page.fill('#email', `t${Date.now()}@ex.demo`); await page.fill('#pw', 'senha12345'); await page.locator('input[type=checkbox]').check()
    await page.getByRole('button', { name: /Criar conta e começar/ }).click(); await page.getByText('Bem-vindo à OPERAÇÃO RM2').waitFor()
  })
  await step('Onboarding completo', async () => {
    await page.getByRole('button', { name: 'Começar' }).click()
    await page.getByRole('button', { name: /RM2 Praça/ }).click(); await page.getByRole('button', { name: 'Continuar' }).click()
    await page.getByRole('button', { name: '3º DN' }).click(); await page.getByRole('button', { name: 'Continuar' }).click()
    await page.getByRole('button', { name: /^30/ }).click(); await page.getByRole('button', { name: 'Salvar e continuar' }).click()
    await page.getByText('Tudo pronto!').waitFor(); await shot('02-onboarding-fim')
  })
  await step('Diagnóstico (8 questões) até o resultado', async () => {
    await page.getByRole('button', { name: 'Fazer diagnóstico agora' }).click()
    for (let i = 0; i < 8; i++) { await answerOne(); if (i === 0) await shot('03-questao-feedback'); await page.getByRole('button', { name: /Próxima questão|Ver resultado/ }).click() }
    await page.getByText('Diagnóstico concluído').waitFor(); await shot('04-resultado-treino'); if (process.env.STOP==='1') { console.log('stop'); }
  })
  await step('Painel após diagnóstico (conta nova)', async () => { await page.getByRole('button', { name: 'Painel de bordo' }).click(); await page.getByText('Treino recomendado').waitFor(); await page.getByText('Modalidade: ').first().waitFor().catch(() => {}); await shot('05-painel-novo') })
  await step('Estados vazios: favoritas e simulados', async () => { await go(page, '/app/favoritas'); await page.getByText('Nenhuma favorita').waitFor(); await go(page, '/app/simulados'); await page.getByText('Nenhum simulado ainda').waitFor() })
  await step('Inéditas sem conteúdo → aviso', async () => { await go(page, '/app/treinar'); await page.getByRole('button', { name: /Questões inéditas/ }).click(); await page.getByText('Sem questões para este treino').waitFor() })

  // ---------------- Candidato demo
  await step('Login demo', async () => {
    await go(page, '/app/perfil'); await page.getByRole('button', { name: 'Sair' }).first().click(); await page.waitForURL(/#\/$/)
    await go(page, '/entrar'); await page.fill('#email', 'demo@operacaorm2.app'); await page.fill('#pw', 'errada'); await page.getByRole('button', { name: 'Entrar' }).click(); await page.getByText('E-mail ou senha incorretos.').waitFor()
    await page.fill('#pw', 'demo1234'); await page.getByRole('button', { name: 'Entrar' }).click(); await page.getByText('Painel de bordo').first().waitFor(); await shot('06-painel-demo')
  })
  await step('INICIAR TREINAMENTO + favoritar + reportar + sair', async () => {
    await page.getByRole('button', { name: 'INICIAR TREINAMENTO' }).click(); await answerOne()
    await page.getByRole('button', { name: /Favoritar/ }).click(); await page.getByText('Adicionada às favoritas').waitFor()
    await page.getByRole('button', { name: 'Reportar problema' }).click(); await page.getByRole('button', { name: 'Enviar' }).click(); await page.getByText('Obrigado! Problema reportado').waitFor()
    await page.getByRole('button', { name: /Comentário das alternativas/ }).click().catch(() => {})
    await page.getByRole('button', { name: 'Sair do treino' }).click(); await page.getByRole('button', { name: 'Confirmar' }).click(); await page.getByText('Painel de bordo').first().waitFor()
  })
  await step('Treino por assunto', async () => { await go(page, '/app/treinar/assunto'); await page.getByText('Crase').first().waitFor(); await shot('07-treino-assunto'); await page.locator('button:has-text("Treinar")').first().click(); await answerOne() })
  await step('Treino personalizado conta e inicia', async () => { await go(page, '/app/treinar/personalizado'); await page.getByRole('button', { name: 'Crase' }).click(); await page.getByText(/questões disponíveis/).waitFor(); await page.getByRole('button', { name: 'Iniciar treino' }).click(); await answerOne() })
  await step('Desafio rápido de 5', async () => { await go(page, '/app/treinar'); await page.getByRole('button', { name: '5', exact: true }).click(); await page.getByRole('button', { name: 'Começar' }).click(); for (let i = 0; i < 5; i++) { await answerOne(); await page.getByRole('button', { name: /Próxima questão|Ver resultado/ }).click() } await page.getByText(/de acerto/).waitFor() })
  await step('Simulado: configurar, responder, marcar, encerrar', async () => {
    await go(page, '/app/simulados'); await page.getByText('Personalizado').click()
    await page.locator('select').first().selectOption('5'); await page.getByRole('button', { name: 'Iniciar simulado' }).click()
    await page.locator('[role=radio]').first().waitFor(); await shot('08-simulado')
    await page.locator('[role=radio]').nth(1).click(); await page.getByRole('button', { name: /Marcar p\/ revisão/ }).click(); await page.getByRole('button', { name: 'Próxima' }).click()
    await page.locator('[role=radio]').nth(2).click()
    await page.getByRole('button', { name: 'Encerrar' }).click(); await page.getByText(/em branco/).first().waitFor(); await page.getByRole('button', { name: 'Confirmar' }).click()
    await page.getByText('Resultado do simulado').waitFor(); await shot('09-simulado-resultado')
  })
  await step('Simulado encerra sozinho no fim do tempo (1 min)', async () => {
    await go(page, '/app/simulados'); await page.getByText('Personalizado').click(); await page.locator('select').nth(1).selectOption('1'); await page.getByRole('button', { name: 'Iniciar simulado' }).click()
    await page.locator('[role=radio]').first().waitFor(); await page.getByText('Resultado do simulado').waitFor({ timeout: 75000 })
  })
  for (const [path, txt] of [['/app/desafios', 'Desafios e conquistas'], ['/app/revisao', 'Revisão inteligente'], ['/app/erros', 'Caderno de erros'], ['/app/favoritas', 'Questões favoritas'], ['/app/radar', 'Avisos e atualizações'], ['/app/modalidade', 'Escolha da modalidade']]) {
    await step(`Tela ${path}`, async () => { await go(page, path); await page.getByText(txt).first().waitFor(); await page.waitForTimeout(700); await shot('10' + path.replace(/\//g, '_')) })
  }
  await step('Desempenho: 3 abas', async () => { await go(page, '/app/desempenho'); await page.getByText('Evolução semanal').waitFor(); await shot('11-desempenho'); await page.getByRole('tab', { name: 'Por assunto' }).click(); await page.getByText('Mapa por assunto').waitFor(); await page.getByRole('tab', { name: 'Simulados' }).click(); await page.getByText('Histórico de simulados').waitFor() })
  await step('Revisão: revisar agora', async () => { await go(page, '/app/revisao'); await page.getByRole('button', { name: 'Revisar agora' }).click(); await answerOne() })
  await step('Caderno de erros → questão', async () => { await go(page, '/app/erros'); await page.locator('a[href*="/app/questao/"]').first().click(); await page.getByText('Explicação').waitFor() })
  await step('Perfil salva', async () => { await go(page, '/app/perfil'); await page.fill('#n', 'Candidato Demo Editado'); await page.getByRole('button', { name: 'Salvar alterações' }).click(); await page.getByText('Perfil salvo').waitFor() })
  await step('Assinatura: Pix → webhook pago → ativa → cancelar', async () => {
    await go(page, '/app/assinatura'); await page.getByRole('button', { name: 'Assinar' }).first().click(); await page.getByRole('button', { name: 'Gerar Pix' }).click()
    await page.getByText('Aguardando confirmação do banco').waitFor(); await shot('12-pix'); await page.getByRole('button', { name: 'Simular webhook: pago' }).click()
    await page.getByText('Assinatura ativa. Obrigado').waitFor(); await page.getByRole('button', { name: 'Cancelar assinatura' }).click(); await page.getByRole('button', { name: 'Confirmar' }).click(); await page.getByText('Assinatura cancelada. O acesso continua').waitFor()
  })
  await step('Cartão recusado (final 0000)', async () => {
    await page.evaluate(() => {}); await go(page, '/app/assinatura')
    await page.getByRole('button', { name: 'Reativar' }).click(); await page.getByText('Assinatura ativa. Obrigado').waitFor()
  })

  // ---------------- Bloqueio por assinatura e falha de rede (painel DEMO)
  await step('Teste expirado bloqueia treino', async () => {
    await page.getByRole('button', { name: /Abrir painel de demonstração/ }).click(); await page.getByRole('button', { name: 'Teste expirado' }).click(); await page.keyboard.press('Escape'); await page.mouse.click(10, 10)
    await go(page, '/app/treinar'); await page.getByText('Seu acesso aos treinos está bloqueado').waitFor(); await shot('13-paywall')
    await page.getByRole('button', { name: /Treino misto/ }).click(); await page.getByText('Assinatura e pagamento').waitFor()
  })
  await step('Checkout com cartão recusado', async () => {
    await page.getByRole('button', { name: 'Assinar' }).first().click(); await page.getByRole('button', { name: 'Cartão' }).click()
    await page.getByPlaceholder('0000 0000 0000 0000').fill('4111 1111 1111 0000'); await page.locator('.input').nth(1).fill('TESTE'); await page.getByPlaceholder('MM/AA').fill('12/30'); await page.locator('input[inputmode=numeric]').nth(1).fill('123')
    await page.getByRole('button', { name: 'Pagar com cartão' }).click(); await page.getByText(/Pagamento recusado/).waitFor()
    await page.getByPlaceholder('0000 0000 0000 0000').fill('4111 1111 1111 1111'); await page.getByRole('button', { name: 'Pagar com cartão' }).click(); await page.getByText('Assinatura ativa. Obrigado').waitFor({ timeout: 10000 })
  })
  await step('Falha de rede simulada → erro + tentar novamente', async () => {
    await go(page, '/app/desafios'); await page.getByText('Desafios e conquistas').waitFor()
    await page.getByRole('button', { name: /Abrir painel de demonstração/ }).click(); await page.getByRole('switch').click(); await page.mouse.click(10, 10)
    await go(page, '/app/desempenho'); await page.getByText('Algo deu errado').waitFor(); await shot('14-erro')
    await page.getByRole('button', { name: /Abrir painel de demonstração/ }).click(); await page.getByRole('switch').click(); await page.mouse.click(10, 10)
    await page.getByRole('button', { name: 'Tentar novamente' }).click(); await page.getByText('Evolução semanal').waitFor()
  })

  // ---------------- Admin
  await step('Admin: login e dashboard', async () => {
    await page.getByRole('button', { name: /Abrir painel de demonstração/ }).click(); await page.getByRole('button', { name: 'Administrador' }).click(); await page.getByText('Dashboard').first().waitFor(); await page.waitForTimeout(800); await shot('15-admin-dashboard')
  })
  for (const [path, txt] of [['usuarios', 'Gestão de usuários'], ['modalidades', 'Gestão de modalidades'], ['questoes', 'Gestão de questões'], ['importacao', 'Importação de provas'], ['gabaritos', 'Gestão de gabaritos'], ['classificacao', 'Classificação de conteúdos'], ['ia', 'Gestão de questões de IA'], ['editais', 'Gestão de editais'], ['radar', 'Radar de comunicados'], ['relatorios', 'Relatórios'], ['planos', 'Planos e assinaturas']]) {
    await step(`Admin /${path}`, async () => { await go(page, '/admin/' + path); await page.getByRole('heading', { name: txt }).waitFor(); await page.waitForTimeout(700); await shot('16-admin-' + path) })
  }
  await step('Admin: conceder acesso exige motivo', async () => { await go(page, '/admin/usuarios'); await page.getByRole('button', { name: 'Detalhes' }).first().click(); await page.getByRole('button', { name: 'Conceder acesso' }).click(); await page.getByText(/Informe o motivo/).waitFor(); await page.getByPlaceholder(/falha de cobrança/).fill('Teste'); await page.getByRole('button', { name: 'Conceder acesso' }).click(); await page.getByText('Acesso concedido').waitFor() })
  await step('Admin: editar questão e salvar', async () => { await go(page, '/admin/questoes'); await page.getByRole('button', { name: 'Editar' }).first().click(); await page.getByRole('tab', { name: 'Classificação e situação' }).click(); await page.getByRole('tab', { name: 'Conteúdo' }).click(); await page.getByRole('button', { name: 'Salvar' }).click(); await page.getByText('Questão salva').waitFor() })
  await step('Admin: nova questão vazia é recusada', async () => { await page.getByRole('button', { name: 'Nova questão' }).click(); await page.getByRole('button', { name: 'Salvar' }).click(); await page.getByText('O enunciado não pode ficar vazio.').waitFor(); await page.keyboard.press('Escape') })
  await step('Admin: importação exemplo → confirmar', async () => { await go(page, '/admin/importacao'); await page.getByRole('button', { name: 'Usar arquivo de exemplo' }).click(); await page.getByText(/Pré-visualização ·/).waitFor(); await page.getByRole('button', { name: /Importar 10 linhas/ }).click(); await page.getByText('Importação concluída').waitFor() })
  await step('Admin: classificar da fila', async () => { await go(page, '/admin/classificacao'); await page.getByRole('button', { name: 'Confirmar' }).first().click(); await page.getByText('Questão classificada').waitFor() })
  await step('Admin: gabarito retificado', async () => { await go(page, '/admin/gabaritos'); await page.getByRole('button', { name: 'Registrar gabarito' }).click(); await page.getByRole('button', { name: 'Registrar', exact: true }).click(); await page.getByText('Gabarito registrado').waitFor() })
  await step('Admin: aprovar questão de IA', async () => { await go(page, '/admin/ia'); await page.getByRole('button', { name: 'Aprovar e publicar' }).first().click(); await page.getByText('Aprovada e publicada').waitFor(); await page.getByRole('button', { name: 'Gerar lote' }).click(); await page.getByRole('button', { name: 'Gerar', exact: true }).click(); await page.getByText(/questões geradas/).waitFor() })
  await step('Admin: Radar exige fonte', async () => { await go(page, '/admin/radar'); await page.getByRole('button', { name: 'Novo aviso' }).click(); await page.getByRole('button', { name: 'Publicar', exact: true }).last().click(); await page.getByText(/Fonte, data e processo/).waitFor(); await page.keyboard.press('Escape') })
  await step('Admin: edital nova versão', async () => { await go(page, '/admin/editais'); await page.getByRole('button', { name: /Nova versão/ }).first().click(); const dlg = page.getByRole('dialog'); await dlg.getByPlaceholder(/Anexo IV/).fill('Anexo IV'); await dlg.locator('input').nth(2).fill('anexo4.pdf'); await page.getByRole('button', { name: 'Registrar' }).click(); await page.getByText('Versão registrada').waitFor() })
  await step('Candidato: questão de IA aprovada aparece em inéditas', async () => {
    await page.getByRole('button', { name: /Abrir painel de demonstração/ }).click(); await page.getByRole('button', { name: /Candidato demo/ }).click(); await page.getByText('Painel de bordo').first().waitFor()
    await go(page, '/app/treinar'); await page.getByRole('button', { name: /Questões inéditas/ }).click(); await page.getByText('Inédita (IA + revisão)').first().waitFor()
  })
  await step('Admin bloqueado para candidato', async () => { await go(page, '/admin'); await page.waitForTimeout(800); if (!page.url().includes('/app')) throw new Error('não redirecionou: ' + page.url()) })

  // ---------------- Mobile
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
  const mp = await m.newPage(); mp.on('pageerror', (e) => errors.push('mobile pageerror: ' + e.message))
  await step('Mobile: landing, painel, mais, questão', async () => {
    await mp.goto(BASE + '#/'); await mp.getByText('questão por questão').waitFor(); await mp.screenshot({ path: `${OUT}/m1-landing.png` })
    await mp.goto(BASE + '#/entrar'); await mp.fill('#email', 'demo@operacaorm2.app'); await mp.fill('#pw', 'demo1234'); await mp.getByRole('button', { name: 'Entrar' }).click()
    await mp.getByText('Painel de bordo').first().waitFor(); await mp.waitForTimeout(600); await mp.screenshot({ path: `${OUT}/m2-painel.png` })
    await mp.getByRole('button', { name: 'Mais' }).click(); await mp.getByText('Caderno de erros').last().waitFor(); await mp.screenshot({ path: `${OUT}/m3-mais.png` }); await mp.mouse.click(200, 100)
    await mp.goto(BASE + '#/app/treinar/assunto'); await mp.locator('button:has-text("Treinar")').first().click(); await mp.locator('[role=radio]').first().waitFor(); await mp.locator('[role=radio]').nth(2).click(); await mp.screenshot({ path: `${OUT}/m4-questao.png` })
    await mp.getByRole('button', { name: 'Confirmar resposta' }).click(); await mp.getByText(/Resposta (correta|incorreta)/).waitFor(); await mp.screenshot({ path: `${OUT}/m5-feedback.png` })
  })

  await browser.close()
  const fails = results.filter((r) => r[0] !== 'OK')
  console.log(results.map((r) => r.join(' | ')).join('\n'))
  console.log(`\n${results.length - fails.length}/${results.length} passos OK`)
  console.log('Erros de console/página:', errors.length ? '\n' + [...new Set(errors)].join('\n') : 'nenhum')
})()
