import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { dimensoesJpeg, temExif } from './jpeg'

const PASTA_IMAGENS = join(process.cwd(), 'public', 'images')

/** Fotos que já estavam em public/images antes da curadoria. Não podem ser sobrescritas. */
const FOTOS_EXISTENTES = ['pizza-artesao.jpg', 'pizza-premium.jpg', 'pizza-queijo.jpg']

/** Fotos aprovadas na curadoria do cliente (PAMP-336), já tratadas para web. */
const FOTOS_APROVADAS = [
  'atendente-bandeja-paisagem.jpg',
  'atendente-bandeja-retrato.jpg',
  'atendente-sorriso-pizza-bandeja.jpg',
  'caixa-pizza-frase-marca.jpg',
  'equipe-completa-chef-central.jpg',
  'equipe-completa-fundo-rosa.jpg',
  'equipe-dupla-fundo-creme-paisagem.jpg',
  'equipe-dupla-fundo-creme-retrato.jpg',
  'pizza-bacon-tabua-madeira.jpg',
  'pizza-bandeja-bacon.jpg',
  'pizza-camarao-espatula.jpg',
  'pizza-doce-banana-fatia-puxada.jpg',
  'pizza-doce-banana-inteira.jpg',
  'pizza-doce-chocolate-topo.jpg',
  'pizza-doce-puxada-chef.jpg',
  'pizza-inteira-bacon.jpg',
  'pizza-pepperoni-close.jpg',
  'pizza-pepperoni-papel.jpg',
  'pizza-pepperoni-retrato-fatias.jpg',
  'preparo-chef-bone-azul.jpg',
  'preparo-maos-molho-carne.jpg',
  'preparo-maos-queijo-carne.jpg',
  'queijo-puxado-fatia.jpg',
]

/** Peso máximo por foto, para a página não ficar pesada. */
const TAMANHO_MAXIMO_BYTES = 600 * 1024

describe('fotos curadas em public/images', () => {
  it('tem todas as fotos aprovadas e mantém as 3 que já existiam', () => {
    for (const arquivo of [...FOTOS_EXISTENTES, ...FOTOS_APROVADAS]) {
      expect(existsSync(join(PASTA_IMAGENS, arquivo)), arquivo).toBe(true)
    }
  })

  it('não tem arquivo extra em public/images além das fotos conhecidas', () => {
    const esperadas = new Set([...FOTOS_EXISTENTES, ...FOTOS_APROVADAS])
    const encontradas = readdirSync(PASTA_IMAGENS)

    expect(encontradas.filter((arquivo) => !esperadas.has(arquivo))).toEqual([])
  })

  it('nomes das fotos aprovadas em kebab-case, minúsculos e sem acento', () => {
    for (const arquivo of FOTOS_APROVADAS) {
      expect(arquivo, arquivo).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*\.jpg$/)
    }
  })

  it('cada foto aprovada tem pelo menos 1280 px de largura', () => {
    for (const arquivo of FOTOS_APROVADAS) {
      expect(dimensoesJpeg(join(PASTA_IMAGENS, arquivo)).largura, arquivo).toBeGreaterThanOrEqual(1280)
    }
  })

  it('nenhuma foto aprovada traz dados Exif, como GPS e modelo da câmera', () => {
    for (const arquivo of FOTOS_APROVADAS) {
      expect(temExif(join(PASTA_IMAGENS, arquivo)), arquivo).toBe(false)
    }
  })

  it('cada foto aprovada pesa até 600 KB', () => {
    for (const arquivo of FOTOS_APROVADAS) {
      expect(statSync(join(PASTA_IMAGENS, arquivo)).size, arquivo).toBeLessThanOrEqual(TAMANHO_MAXIMO_BYTES)
    }
  })
})
