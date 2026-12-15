import { expect, test } from '@playwright/test'

const ROTAS = ['/', '/cardapio', '/planos', '/eventos', '/sobre', '/galeria', '/contato']
const LARGURAS = [390, 768, 1440]

test('as sete rotas respondem 200, com idioma pt-BR, um único h1 e CTA do WhatsApp', async ({ page }) => {
  for (const rota of ROTAS) {
    const resposta = await page.goto(rota)

    expect(resposta?.status(), rota).toBe(200)
    await expect(page.locator('html'), rota).toHaveAttribute('lang', 'pt-BR')
    await expect(page.getByRole('heading', { level: 1 }), rota).toHaveCount(1)
    await expect(page.getByRole('main').locator('a[href*="wa.me/"]').first(), rota).toBeVisible()
  }
})

test('nenhuma rota vaza horizontalmente em 390, 768 e 1440 px', async ({ page }) => {
  for (const largura of LARGURAS) {
    await page.setViewportSize({ width: largura, height: 900 })

    for (const rota of ROTAS) {
      await page.goto(rota)
      const medidas = await page.evaluate(() => ({
        rolagem: document.documentElement.scrollWidth,
        janela: document.documentElement.clientWidth,
      }))

      expect(medidas.rolagem, `${rota} @${largura}`).toBeLessThanOrEqual(medidas.janela)
    }
  }
})

test('cada rota tem og:title próprio, canonical da própria URL e a imagem 1200×630', async ({ page, request }) => {
  const titulos = new Set<string>()

  for (const rota of ROTAS) {
    await page.goto(rota)
    titulos.add((await page.locator('meta[property="og:title"]').getAttribute('content')) ?? '')

    await expect(page.locator('meta[property="og:image"]'), rota).toHaveAttribute('content', /\/og-image\.png$/)
    await expect(page.locator('meta[property="og:image:width"]'), rota).toHaveAttribute('content', '1200')
    await expect(page.locator('meta[property="og:image:height"]'), rota).toHaveAttribute('content', '630')
    await expect(page.locator('meta[name="twitter:image"]'), rota).toHaveAttribute('content', /\/og-image\.png$/)

    const canonicalEsperado = rota === '/' ? /^https?:\/\/[^/]+\/?$/ : new RegExp(`${rota}$`)
    await expect(page.locator('link[rel="canonical"]'), rota).toHaveAttribute('href', canonicalEsperado)
  }

  expect(titulos.size).toBe(ROTAS.length)

  const imagem = await request.get('/og-image.png')
  expect(imagem.status()).toBe(200)
  expect(imagem.headers()['content-type']).toBe('image/png')
})

test('robots.txt aponta para o sitemap e o sitemap lista as sete rotas', async ({ request }) => {
  const robots = await request.get('/robots.txt')
  expect(robots.status()).toBe(200)
  expect(await robots.text()).toContain('Sitemap: ')

  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  const xml = await sitemap.text()
  expect(xml.match(/<loc>/g)).toHaveLength(ROTAS.length)

  for (const rota of ROTAS.filter((r) => r !== '/')) {
    expect(xml, rota).toContain(`${rota}</loc>`)
  }
})
