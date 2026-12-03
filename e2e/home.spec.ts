import { expect, test } from '@playwright/test'

test('a home exibe a marca e o caminho de contato', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Orçar pelo WhatsApp' }).first()).toBeVisible()
})

test('a navegação principal aponta para as rotas do site', async ({ page }) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Navegação principal' })

  await expect(nav.getByRole('link', { name: 'Cardápio' })).toHaveAttribute('href', '/cardapio')
  await expect(nav.getByRole('link', { name: 'Planos' })).toHaveAttribute('href', '/planos')
})
