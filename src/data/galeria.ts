/**
 * Fotos da galeria: só as que existem em `public/images/`.
 * Não há foto de evento; a página diz isso em vez de montar uma parede de fotos.
 * `largura` e `altura` são as dimensões reais do arquivo: o teste em
 * `tests/unit/galeria.test.tsx` lê o JPEG e confere.
 * O `alt` descreve o que aparece na foto, e a `legenda` vai na página.
 */
export const FOTOS_GALERIA = [
  {
    src: '/images/pizza-artesao.jpg',
    alt: 'Mãos enfarinhadas abrindo a massa sobre a mesa, com o forno aceso ao fundo',
    legenda: 'Massa aberta à mão, com o forno ao fundo',
    largura: 1280,
    altura: 720,
  },
  {
    src: '/images/pizza-premium.jpg',
    alt: 'Pizza com presunto fatiado, tomate-cereja, folhas de manjericão e queijo branco sobre uma prancha escura',
    legenda: 'Pizza com presunto, tomate-cereja e manjericão',
    largura: 1280,
    altura: 720,
  },
  {
    src: '/images/pizza-queijo.jpg',
    alt: 'Fatia de pizza sendo levantada, com o queijo derretido esticando e vapor subindo',
    legenda: 'O queijo puxado no momento da fatia',
    largura: 1280,
    altura: 720,
  },
] as const

/**
 * Foto da galeria pelo arquivo em `public/images/`. Usada pelas outras seções
 * (home) para que cada arquivo tenha uma única declaração de `alt`.
 * Arquivo fora da galeria é erro de dados, não de tela.
 */
export function fotoPorArquivo(src: string) {
  const foto = FOTOS_GALERIA.find((item) => item.src === src)
  if (!foto) throw new Error(`Foto fora de src/data/galeria.ts: ${src}`)
  return foto
}
