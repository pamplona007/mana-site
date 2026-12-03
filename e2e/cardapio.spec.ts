import { expect, test } from '@playwright/test'
import { SABORES, saboresPorCategoria } from '../src/data/cardapio'

test('a página do cardápio abre com todos os sabores do catálogo', async ({ page }) => {
  await page.goto('/cardapio')

  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'O cardápio inteiro, sabor por sabor.',
  )

  const painel = page.getByRole('tabpanel')
  await expect(painel.getByRole('listitem')).toHaveCount(SABORES.length)
})

test('o filtro por categoria troca a lista exibida e é anunciado', async ({ page }) => {
  await page.goto('/cardapio')

  const doces = page.getByRole('tab', { name: /^Doces/ })
  await expect(doces).toHaveAttribute('aria-selected', 'false')

  await doces.click()

  await expect(doces).toHaveAttribute('aria-selected', 'true')

  const painel = page.getByRole('tabpanel')
  await expect(painel.getByRole('listitem')).toHaveCount(saboresPorCategoria('doce').length)
  await expect(painel.getByText('Banoffe')).toBeVisible()
  await expect(painel.getByText('Calabresa')).toHaveCount(0)
  await expect(page.getByRole('status')).toContainText('Doces')
})

test('o filtro responde ao teclado', async ({ page }) => {
  await page.goto('/cardapio')

  await page.getByRole('tab', { name: /^Todas/ }).focus()
  await page.keyboard.press('ArrowRight')

  await expect(page.getByRole('tab', { name: /^Salgadas/ })).toHaveAttribute(
    'aria-selected',
    'true',
  )
})

test('o CTA do fim da página leva ao WhatsApp', async ({ page }) => {
  await page.goto('/cardapio')

  const cta = page.getByRole('link', { name: 'Orçar pelo WhatsApp' }).last()
  await expect(cta).toHaveAttribute('href', /^https:\/\/wa\.me\/5585992803884/)
})
