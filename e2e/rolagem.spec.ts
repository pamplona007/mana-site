import { expect, test } from '@playwright/test'

test('trocar de rota pelo rodapé abre a página no topo, sem rolagem animada', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)

  await page.getByRole('navigation', { name: 'Navegação do rodapé' }).getByRole('link', { name: 'Cardápio' }).click()
  await page.waitForURL('**/cardapio')

  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})
