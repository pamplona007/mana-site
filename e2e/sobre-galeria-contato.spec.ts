import { expect, test } from '@playwright/test'
import { ABERTURA_WHATSAPP } from '../src/data/empresa'
import { FOTOS_GALERIA } from '../src/data/galeria'

const ROTAS = ['/sobre', '/galeria', '/contato'] as const

test('cada rota nova responde 200 e está no sitemap.xml', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  const xml = await sitemap.text()

  for (const rota of ROTAS) {
    const pagina = await request.get(rota)
    expect(pagina.status(), rota).toBe(200)
    expect(xml, rota).toContain(`${rota}</loc>`)
  }
})

test('/galeria mostra todas as fotos aprovadas, com alt descritivo', async ({ page }) => {
  await page.goto('/galeria')

  const fotos = page.getByRole('main').locator('img')
  await expect(fotos).toHaveCount(FOTOS_GALERIA.length)

  for (const alt of await fotos.evaluateAll((imagens) => imagens.map((imagem) => imagem.getAttribute('alt')))) {
    expect(alt?.split(' ').length ?? 0).toBeGreaterThanOrEqual(6)
  }
  await expect(page.getByText('Fotos de eventos ainda não temos')).toBeVisible()
})

test('o formulário em branco mostra os erros e não abre o WhatsApp', async ({ page }) => {
  let abriu = false
  page.on('popup', () => {
    abriu = true
  })
  await page.goto('/contato')

  await page.getByRole('button', { name: 'Confirmar e abrir no WhatsApp' }).click()

  await expect(page.getByText('Informe seu nome.')).toBeVisible()
  await expect(page.getByLabel('Nome')).toHaveAttribute('aria-invalid', 'true')
  expect(abriu).toBe(false)
})

test('preencher o formulário abre o wa.me com a mensagem do evento', async ({ page }) => {
  // O link é de terceiros: o teste só confere a URL que o site abre, sem depender do WhatsApp.
  await page.context().route('https://wa.me/**', (rota) =>
    rota.fulfill({ status: 200, contentType: 'text/html', body: '<p>ok</p>' }),
  )
  await page.goto('/contato')

  // Data local, como o próprio formulário calcula: UTC mudaria o dia perto da meia-noite.
  const data = new Date()
  data.setDate(data.getDate() + 30)
  const dois = (valor: number) => String(valor).padStart(2, '0')
  const iso = `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}`
  const dataBR = `${dois(data.getDate())}/${dois(data.getMonth() + 1)}/${data.getFullYear()}`

  await page.getByLabel('Nome').fill('Ana Teste')
  await page.getByLabel('Tipo de evento').selectOption('Aniversário')
  await page.getByLabel('Data do evento').fill(iso)
  await page.getByLabel('Número de convidados').fill('30')
  await page.getByLabel('Bairro ou cidade').fill('Messejana, Fortaleza')
  await page.getByLabel(/Observações/).fill('Duas crianças de 4 e 7 anos.')

  const popupPromise = page.waitForEvent('popup')
  await page.getByRole('button', { name: 'Confirmar e abrir no WhatsApp' }).click()
  const popup = await popupPromise

  await expect(popup).toHaveURL(/^https:\/\/wa\.me\/5585992803884\?text=/)
  // A mensagem inteira, linha a linha: a data, que é a única com transformação, entra no conjunto.
  const texto = new URL(popup.url()).searchParams.get('text') ?? ''
  expect(texto).toBe(
    [
      ABERTURA_WHATSAPP,
      '',
      'Nome: Ana Teste',
      'Evento: Aniversário',
      `Data: ${dataBR}`,
      'Convidados: 30',
      'Bairro ou cidade: Messejana, Fortaleza',
      'Observações: Duas crianças de 4 e 7 anos.',
    ].join('\n'),
  )
})

test('as três rotas não estouram a largura no celular de 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })

  for (const rota of ROTAS) {
    await page.goto(rota)
    const larguraDaPagina = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(larguraDaPagina, rota).toBeLessThanOrEqual(390)
  }
})

test('os valores dos canais de /contato ficam alinhados com o rótulo, em celular e desktop', async ({
  page,
}) => {
  for (const largura of [390, 1440]) {
    await page.setViewportSize({ width: largura, height: 900 })
    await page.goto('/contato')

    const canais = page.locator('#canais dl > div')
    await expect(canais).toHaveCount(4)

    for (const canal of await canais.all()) {
      const rotulo = await canal.locator('dt').boundingBox()
      const valor = await canal.locator('dd').boundingBox()
      expect(rotulo, `${largura}px: rótulo`).not.toBeNull()
      expect(valor, `${largura}px: valor`).not.toBeNull()
      expect(Math.abs((valor?.x ?? 0) - (rotulo?.x ?? 0)), `${largura}px`).toBeLessThan(0.5)
    }
  }
})

test('a navegação leva a /contato a partir da home', async ({ page }) => {
  await page.goto('/')

  await page
    .getByRole('navigation', { name: 'Navegação principal' })
    .getByRole('link', { name: 'Contato' })
    .click()

  await expect(page).toHaveURL(/\/contato$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Fale com a Maná')
})
