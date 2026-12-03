import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 390, height: 844 } })

test('o menu mobile abre, fecha com Escape e devolve o foco ao botão', async ({ page }) => {
  await page.goto('/')

  const abrir = page.getByRole('button', { name: 'Abrir menu' })
  await expect(abrir).toHaveAttribute('aria-expanded', 'false')

  await abrir.click()

  const drawer = page.getByRole('dialog', { name: 'Menu de navegação' })
  await expect(drawer).toBeVisible()
  await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true')
  await expect(drawer.getByRole('link', { name: 'Cardápio' })).toHaveAttribute('href', '/cardapio')
  await expect(page.locator('main')).toHaveJSProperty('inert', true)
  await expect(page.locator('footer')).toHaveJSProperty('inert', true)

  await page.keyboard.press('Escape')

  await expect(drawer).toBeHidden()
  await expect(abrir).toHaveAttribute('aria-expanded', 'false')
  await expect(abrir).toBeFocused()
  await expect(page.locator('main')).toHaveJSProperty('inert', false)
  await expect(page.locator('footer')).toHaveJSProperty('inert', false)
})

test('navega para /cardapio pelo menu mobile', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'Abrir menu' }).click()
  await page.getByRole('dialog', { name: 'Menu de navegação' }).getByRole('link', { name: 'Cardápio' }).click()

  await expect(page).toHaveURL(/\/cardapio$/)
})

test('fecha o menu ao clicar fora do drawer', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'Abrir menu' }).click()
  const drawer = page.getByRole('dialog', { name: 'Menu de navegação' })
  await expect(drawer).toBeVisible()

  const caixa = await drawer.boundingBox()
  expect(caixa).not.toBeNull()
  const abaixoDoDrawer = caixa ? Math.min(caixa.y + caixa.height + 40, 840) : 780

  await page.mouse.click(20, abaixoDoDrawer)

  await expect(drawer).toBeHidden()
  await expect(page.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
})
