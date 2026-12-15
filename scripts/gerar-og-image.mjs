// Gera public/og-image.png (1200×630) a partir de scripts/og/og-image.html.
// Uso: node scripts/gerar-og-image.mjs — rodar de novo só quando a arte mudar.
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const navegador = await chromium.launch()

try {
  const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await pagina.goto(`file://${join(raiz, 'scripts/og/og-image.html')}`)
  await pagina.evaluate(() => document.fonts.ready)
  await pagina.screenshot({ path: join(raiz, 'public/og-image.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } })
  console.log('public/og-image.png gerado (1200×630)')
} finally {
  await navegador.close()
}
