import { expect, test } from '@playwright/test'
import { LINK_WHATSAPP_EVENTO, REGIOES_ATENDIDAS } from '../src/data/empresa'
import {
  BARRACAS_ILHA,
  BEBIDA_LIVRE,
  EQUIPE_ILHA,
  PACOTES_ILHA,
} from '../src/data/planos'
import { formatBRL } from '../src/utils/money'

test('/eventos responde 200 e está no sitemap.xml', async ({ request }) => {
  const pagina = await request.get('/eventos')
  expect(pagina.status()).toBe(200)

  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  expect(await sitemap.text()).toContain('/eventos</loc>')
})

test('a Ilha apresenta a estrutura sem foto e com a ilustração rotulada', async ({ page }) => {
  await page.goto('/eventos')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Ilha de pizzas')
  await expect(page.getByRole('img', { name: /Ilustração da estrutura/i })).toBeVisible()
  await expect(page.getByText('Ilustração da barraca.')).toBeVisible()
  await expect(page.getByRole('main').locator('img')).toHaveCount(0)
})

test('as três barracas e a equipe opcional mostram os valores dos dados', async ({ page }) => {
  await page.goto('/eventos')

  const cards = page.locator('#barracas article')
  await expect(cards).toHaveCount(BARRACAS_ILHA.length)

  for (const barraca of BARRACAS_ILHA) {
    const card = cards.filter({ hasText: `${barraca.convidados} convidados` })
    await expect(card.getByText(formatBRL(barraca.preco))).toBeVisible()
  }

  const equipe = page.locator('#barracas')
  for (const funcao of EQUIPE_ILHA) {
    await expect(equipe.getByText(funcao.funcao)).toBeVisible()
  }
  await expect(equipe.getByText('Equipe opcional')).toBeVisible()
})

test('a calculadora da bebida livre soma R$ 8,00 por convidado acima de 20', async ({ page }) => {
  await page.goto('/eventos')

  const campo = page.getByLabel('Número de convidados')
  const resultado = page.getByText('Bebida livre no evento').locator('..').locator('strong')

  await expect(resultado).toHaveText(formatBRL(BEBIDA_LIVRE.valorAteMinimo))

  await campo.fill('40')
  await expect(resultado).toHaveText('R$ 460,00')
  await expect(page.getByText('R$ 300,00 + 20 × R$ 8,00')).toBeVisible()

  await campo.fill('120')
  await expect(resultado).toHaveText('R$ 1.100,00')

  // Abaixo do mínimo não há cotação — e o campo aceita ficar vazio (F1/F2).
  await campo.fill('')
  await expect(resultado).toHaveText('—')
  await expect(
    page.getByText('Bebida livre no evento').locator('..').getByText('O mínimo é de 20 convidados.'),
  ).toBeVisible()

  await campo.pressSequentially('5')
  await expect(campo).toHaveValue('5')
  await expect(resultado).toHaveText('—')

  await campo.blur()
  await expect(campo).toHaveValue(String(BEBIDA_LIVRE.minimoConvidados))
  await expect(resultado).toHaveText(formatBRL(BEBIDA_LIVRE.valorAteMinimo))
})

test('os pacotes aparecem com o preço de src/data', async ({ page }) => {
  await page.goto('/eventos')

  const pacotes = page.locator('#pacotes article')
  await expect(pacotes).toHaveCount(PACOTES_ILHA.length)

  for (const pacote of PACOTES_ILHA) {
    await expect(
      pacotes.filter({ has: page.getByRole('heading', { level: 3, name: pacote.nome }) }),
    ).toContainText(formatBRL(pacote.preco))
  }
})

test('as regiões atendidas aparecem sem valor, com aviso de acréscimo', async ({ page }) => {
  await page.goto('/eventos')

  const deslocamento = page.locator('#deslocamento')
  for (const regiao of REGIOES_ATENDIDAS) {
    await expect(deslocamento.getByText(regiao.nome)).toBeVisible()
    await expect(deslocamento.getByText(formatBRL(regiao.deslocamento))).toHaveCount(0)
  }
  await expect(
    deslocamento.getByText('Pode haver acréscimo de deslocamento, combinado no WhatsApp.'),
  ).toBeVisible()
})

test('o CTA do hero e o do fim da página levam ao WhatsApp de evento', async ({ page }) => {
  await page.goto('/eventos')

  const ctas = page.getByRole('main').getByRole('link', { name: 'Orçar meu evento' })
  await expect(ctas).toHaveCount(2)

  for (const cta of await ctas.all()) {
    await expect(cta).toHaveAttribute('href', LINK_WHATSAPP_EVENTO)
    await expect(cta).toHaveAttribute('target', '_blank')
  }
})

test('a navegação leva a /eventos a partir da home', async ({ page }) => {
  await page.goto('/')

  await page
    .getByRole('navigation', { name: 'Navegação principal' })
    .getByRole('link', { name: 'Eventos' })
    .click()

  await expect(page).toHaveURL(/\/eventos$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Ilha de pizzas')
})
