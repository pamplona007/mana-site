import { expect, test } from '@playwright/test'
import { LINK_WHATSAPP } from '../src/data/empresa'
import { DESCONTO_AVISTA, PARCELAS, PLANOS, PRECOS_PLANOS } from '../src/data/planos'
import { formatBRL, precoAvista } from '../src/utils/money'

test('/planos responde 200 e está no sitemap.xml', async ({ request }) => {
  const pagina = await request.get('/planos')
  expect(pagina.status()).toBe(200)

  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  expect(await sitemap.text()).toContain('/planos</loc>')
})

test('os quatro planos aparecem com o preço à vista e o parcelado corretos', async ({ page }) => {
  await page.goto('/planos')

  const cards = page.locator('#planos-lista article')
  await expect(cards).toHaveCount(4)

  for (const plano of PLANOS) {
    const card = cards.filter({ has: page.getByRole('heading', { level: 3, name: plano.nome }) })
    const parcelado = PRECOS_PLANOS[plano.id].parcelado

    await expect(card.getByText(formatBRL(precoAvista(parcelado, DESCONTO_AVISTA)))).toBeVisible()
    await expect(card.getByText(formatBRL(parcelado), { exact: true })).toBeVisible()
    await expect(card.getByText(`ou ${PARCELAS}× de ${formatBRL(parcelado / PARCELAS)}`)).toBeVisible()
  }

  // Valores à vista escritos por extenso: travam o arredondamento do meio-centavo (para baixo, PAMP-324).
  await expect(cards.getByText('R$ 99,96', { exact: true })).toBeVisible()
  await expect(cards.getByText('R$ 66,72', { exact: true })).toBeVisible()
})

test('o Premium é o card dominante e o mais alto da grade', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/planos')

  const premium = page.locator('#planos-lista article').filter({ hasText: 'Rodízio Premium' })
  await expect(premium.getByText('Recomendado')).toBeVisible()
  await expect(premium.getByRole('heading', { level: 4, name: 'Por que Premium' })).toBeVisible()

  const alturas = await page
    .locator('#planos-lista article')
    .evaluateAll((cards) => cards.map((card) => card.getBoundingClientRect().height))
  const [alturaPremium, ...outras] = alturas
  const proporcao = (alturaPremium ?? 0) / Math.max(...outras)
  // Assinatura da marca: 1,4× (a folga cobre o conteúdo que cresce em larguras próximas de 1100px).
  expect(proporcao).toBeGreaterThanOrEqual(1.35)
  expect(proporcao).toBeLessThanOrEqual(1.5)
})

test('as condições estão na página', async ({ page }) => {
  await page.goto('/planos')

  const condicoes = page.locator('#condicoes')
  await expect(condicoes).toContainText('25 km')
  await expect(condicoes).toContainText('Pode haver acréscimo de deslocamento, combinado no WhatsApp.')
  await expect(condicoes).not.toContainText('R$ 60,00')
  await expect(condicoes).not.toContainText('R$ 100,00')
  await expect(condicoes).toContainText('48 h')
  await expect(condicoes).toContainText('30%')
  await expect(condicoes).toContainText('R$ 300,00 para 20 convidados e R$ 8,00 por convidado a mais')
})

test('o CTA do hero e o do fim da página levam ao WhatsApp', async ({ page }) => {
  await page.goto('/planos')

  // Só dentro do <main>: o botão do header não conta como o CTA da página.
  const ctas = page.getByRole('main').getByRole('link', { name: 'Orçar pelo WhatsApp' })
  await expect(ctas).toHaveCount(2)

  const hero = ctas.first()
  await expect(hero).toHaveAttribute('href', LINK_WHATSAPP)
  await expect(hero).toHaveAttribute('target', '_blank')
  await expect(
    page.locator('main > section').first().getByRole('link', { name: 'Orçar pelo WhatsApp' }),
  ).toHaveAttribute('href', LINK_WHATSAPP)

  await expect(ctas.last()).toHaveAttribute('href', LINK_WHATSAPP)
})

test('a FAQ abre e fecha com o clique e com o teclado', async ({ page }) => {
  await page.goto('/planos')

  const primeira = page.locator('#faq details').first()
  const resumo = primeira.locator('summary')

  await expect(primeira).not.toHaveAttribute('open', '')
  await resumo.click()
  await expect(primeira).toHaveAttribute('open', '')

  await resumo.press('Enter')
  await expect(primeira).not.toHaveAttribute('open', '')

  await resumo.press('Space')
  await expect(primeira).toHaveAttribute('open', '')
})

test('a navegação leva a /planos a partir da home', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Ver os planos em detalhe' }).click()

  await expect(page).toHaveURL(/\/planos$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})
