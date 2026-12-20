import { expect, test, type Page } from '@playwright/test'

const ROTAS = ['/', '/cardapio', '/planos', '/eventos', '/sobre', '/galeria', '/contato']
const LARGURAS = [360, 390, 412]
const CLS_MAXIMO = 0.1
const AVISO_DESLOCAMENTO_PX = 4

type LayoutShiftEntrada = PerformanceEntry & { value: number; hadRecentInput: boolean }

/**
 * Segura todas as fontes até o teste chamar a função devolvida. Assim a primeira
 * pintura acontece com o fallback do sistema, como numa rede lenta.
 */
async function segurarFontes(page: Page): Promise<() => void> {
  let liberar: () => void = () => {}
  const liberadas = new Promise<void>((resolve) => {
    liberar = () => resolve()
  })

  await page.route('**/*.woff2', async (requisicao) => {
    await liberadas
    await requisicao.continue()
  })

  return () => liberar()
}

/**
 * Soma o CLS da página desde o primeiro paint: o observer é registrado antes do goto,
 * então não depende do buffer de entradas do navegador. (Um observer tardio com
 * `buffered: true` também recebe entradas anteriores, mas isso não é garantido pela spec.)
 */
async function medirCls(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const janela = window as Window & { clsAcumulado?: number }
    janela.clsAcumulado = 0
    new PerformanceObserver((lista) => {
      for (const entrada of lista.getEntries() as LayoutShiftEntrada[]) {
        if (!entrada.hadRecentInput) janela.clsAcumulado = (janela.clsAcumulado ?? 0) + entrada.value
      }
    }).observe({ type: 'layout-shift', buffered: true })
  })
}

function umQuadro(page: Page): Promise<void> {
  return page.evaluate(
    () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  )
}

function clsAcumulado(page: Page): Promise<number> {
  return page.evaluate(() => (window as Window & { clsAcumulado?: number }).clsAcumulado ?? 0)
}

// Só a face real da Fraunces importa. O fallback é local (carrega na hora) e o overlay de dev do Next tem a própria fonte.
function frauncesCarregada(page: Page): Promise<boolean> {
  return page.evaluate(() =>
    [...document.fonts].some(
      (face) => /fraunces/i.test(face.family) && !/fallback/i.test(face.family) && face.status === 'loaded',
    ),
  )
}

function posicaoDaSegundaSecao(page: Page): Promise<number> {
  return page.evaluate(() => {
    const secao = document.querySelectorAll('main section')[1]
    if (!secao) throw new Error('a rota não tem uma segunda seção')
    return secao.getBoundingClientRect().top + window.scrollY
  })
}

/**
 * Aviso que aparece no log: anotação do GitHub no CI, `console.warn` no local.
 * Anotação do Playwright só vai para o relatório HTML/JSON, que ninguém abre.
 */
function avisar(mensagem: string): void {
  // O reporter escreve pontos de progresso sem quebra de linha: o \n inicial faz o comando começar na linha, como o GitHub exige.
  if (process.env.CI) process.stdout.write(`\n::warning title=Deslocamento de layout::${mensagem}\n`)
  else console.warn(`AVISO: ${mensagem}`)
}

for (const largura of LARGURAS) {
  for (const rota of ROTAS) {
    test(`${rota} @${largura}px: trocar a fonte não passa de CLS 0,1`, async ({ page }) => {
      await medirCls(page)
      await page.setViewportSize({ width: largura, height: 844 })
      const liberarFontes = await segurarFontes(page)

      await page.goto(rota, { waitUntil: 'domcontentloaded' })
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(await frauncesCarregada(page), 'Fraunces ainda pendente').toBe(false)
      const antes = await posicaoDaSegundaSecao(page)

      liberarFontes()
      await page.evaluate(() => document.fonts.ready)
      await page.waitForLoadState('load')
      await umQuadro(page)
      expect(await frauncesCarregada(page), 'Fraunces carregada').toBe(true)
      const depois = await posicaoDaSegundaSecao(page)

      expect(await clsAcumulado(page), `CLS em ${rota} @${largura}px`).toBeLessThan(CLS_MAXIMO)

      // O deslocamento da 2ª seção não reprova: quando a fonte real quebra uma linha
      // de forma diferente do fallback, ele é esperado (ver a descrição do PR).
      const deslocamento = Math.abs(depois - antes)
      if (deslocamento > AVISO_DESLOCAMENTO_PX) {
        avisar(`${rota} @${largura}px: 2ª seção moveu ${deslocamento.toFixed(1)} px ao chegar a fonte`)
      }
    })
  }
}

test('o layout raiz pré-carrega Fraunces e Inter', async ({ page }) => {
  await page.goto('/')

  expect(await page.locator('head link[rel="preload"][as="font"][href*="fraunces"]').count()).toBeGreaterThanOrEqual(1)
  expect(await page.locator('head link[rel="preload"][as="font"][href*="inter"]').count()).toBeGreaterThanOrEqual(1)
})

for (const largura of LARGURAS) {
  test(`/cardapio @${largura}px: os três indicadores do hero ficam na mesma linha com o fallback`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 844 })
    const liberarFontes = await segurarFontes(page)

    await page.goto('/cardapio', { waitUntil: 'domcontentloaded' })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const linhas = () =>
      page
        .locator('section')
        .filter({ has: page.getByRole('heading', { level: 1 }) })
        .locator('dl > div')
        .evaluateAll((nos) => nos.map((no) => Math.round(no.getBoundingClientRect().top)))

    expect(await linhas(), 'com o fallback').toHaveLength(3)
    expect(new Set(await linhas()).size, 'com o fallback').toBe(1)

    liberarFontes()
    await page.evaluate(() => document.fonts.ready)
    expect(new Set(await linhas()).size, 'com a fonte carregada').toBe(1)
  })
}
