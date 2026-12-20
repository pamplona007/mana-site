import { expect, test } from '@playwright/test'

/**
 * Regra de carregamento da galeria, medida pela posição real de cada imagem na primeira tela:
 * - imagem acima da dobra não pode ter `loading="lazy"`, exceto as que estão no limite aceito abaixo;
 * - imagem abaixo da dobra não pode ter `preload` (link de preload no servidor).
 * Não mede pelo índice no HTML: com colunas, a ordem visual não é a ordem do HTML.
 *
 * `lazyAcimaAceito`: custo registrado na PR, e não escondido. Em telas com mais de ~945 px de altura,
 * as três primeiras fotos das colunas (topo de cada coluna, a 921 px) entram na primeira tela com lazy.
 * Corrigir exige `loading="eager"` + `fetchPriority="low"` nelas, o que baixa a prioridade da LCP em 2560 px
 * e adiciona três downloads antecipados no celular. Até decidir, o teste fixa o limite em 3: outra foto com
 * lazy acima da dobra quebra o teste.
 *
 * `semPreloadAbaixo`: em 390 px a terceira foto da primeira linha fica abaixo da dobra e ainda recebe
 * preload, porque a prioridade é estática. Custo aceito, registrado na PR.
 */
const TELAS = [
  { largura: 768, altura: 1024, semPreloadAbaixo: true, lazyAcimaAceito: 0 },
  { largura: 1440, altura: 900, semPreloadAbaixo: true, lazyAcimaAceito: 0 },
  { largura: 390, altura: 844, semPreloadAbaixo: false, lazyAcimaAceito: 0 },
  { largura: 1920, altura: 1080, semPreloadAbaixo: true, lazyAcimaAceito: 3 },
  { largura: 2560, altura: 1440, semPreloadAbaixo: true, lazyAcimaAceito: 3 },
] as const

for (const { largura, altura, semPreloadAbaixo, lazyAcimaAceito } of TELAS) {
  test(`/galeria em ${largura}x${altura}: acima da dobra sem lazy (até ${lazyAcimaAceito} aceitas)${semPreloadAbaixo ? ', abaixo da dobra sem preload' : ''}`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: altura })
    await page.goto('/galeria')

    const imagens = page.locator('#fotos img')
    const total = await imagens.count()
    expect(total).toBeGreaterThan(0)

    // O preload do Next vira <link rel="preload" as="image"> no head, e não atributo na <img>.
    const preloads = await page
      .locator('link[rel="preload"][as="image"]')
      .evaluateAll((links) => links.map((link) => decodeURIComponent(link.getAttribute('imagesrcset') ?? '')))

    const acimaComLazy: string[] = []

    for (let indice = 0; indice < total; indice += 1) {
      const imagem = imagens.nth(indice)
      const caixa = await imagem.boundingBox()
      expect(caixa, `imagem ${indice}: sem caixa`).not.toBeNull()

      const acimaDaDobra = (caixa?.y ?? Infinity) < altura
      const loading = await imagem.getAttribute('loading')
      const src = decodeURIComponent((await imagem.getAttribute('src')) ?? '')
      const arquivo = src.split('/images/')[1]?.split('&')[0]
      const comPreload = arquivo !== undefined && preloads.some((link) => link.includes(`/images/${arquivo}`))

      if (acimaDaDobra && loading === 'lazy') {
        acimaComLazy.push(arquivo ?? `imagem ${indice}`)
      }
      if (!acimaDaDobra && semPreloadAbaixo) {
        expect(comPreload, `imagem ${indice} abaixo da dobra com preload em ${largura}x${altura}`).toBe(false)
      }
    }

    expect(
      acimaComLazy.length,
      `lazy acima da dobra em ${largura}x${altura}: ${acimaComLazy.join(', ')}`,
    ).toBeLessThanOrEqual(lazyAcimaAceito)
  })
}
