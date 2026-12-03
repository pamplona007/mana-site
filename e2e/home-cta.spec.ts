import { expect, test } from '@playwright/test'

test('o hero leva ao cardápio', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Ver cardápio' }).click()

  await expect(page).toHaveURL(/\/cardapio$/)
})

test('a ação primária do hero aponta para o WhatsApp da Maná', async ({ page }) => {
  await page.goto('/')

  const cta = page.getByRole('link', { name: 'Orçar pelo WhatsApp' }).first()

  await expect(cta).toHaveAttribute('href', /^https:\/\/wa\.me\/5585992803884/)
  await expect(cta).toHaveAttribute('target', '_blank')
})

test('os quatro planos aparecem com o Premium em destaque', async ({ page }) => {
  await page.goto('/')

  const planos = page.locator('#planos article')
  await expect(planos).toHaveCount(4)
  await expect(page.getByRole('heading', { level: 3, name: 'Rodízio Premium' })).toBeVisible()
  await expect(page.getByText('Recomendado')).toBeVisible()
  await expect(page.getByText('R$ 99,96')).toBeVisible()
})
