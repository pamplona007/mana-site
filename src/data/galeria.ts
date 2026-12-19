/**
 * Fotos da galeria: as 3 que já estavam em `public/images/` e as 23 aprovadas na curadoria do cliente (PAMP-336).
 * Nenhuma é foto de evento; a página diz isso.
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
    src: '/images/preparo-maos-molho-carne.jpg',
    alt: 'Mãos espalhando molho e carne sobre a massa de pizza',
    legenda: 'Molho e carne sendo espalhados na massa',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/preparo-maos-queijo-carne.jpg',
    alt: 'Mãos finalizando a pizza com queijo ralado e carne sobre o molho',
    legenda: 'Queijo e carne finalizados sobre o molho',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/preparo-chef-bone-azul.jpg',
    alt: 'Chef de boné azul e camisa da marca montando uma pizza sobre a bancada',
    legenda: 'O chef montando a pizza na bancada',
    largura: 1280,
    altura: 1920,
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
  {
    src: '/images/queijo-puxado-fatia.jpg',
    alt: 'Fatia de pizza de queijo sendo puxada, com o queijo esticado e a camisa da marca ao fundo',
    legenda: 'O queijo puxado na fatia',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/pizza-pepperoni-papel.jpg',
    alt: 'Pizza de pepperoni sobre papel, vista de cima, numa bancada de pedra',
    legenda: 'Pepperoni sobre o papel',
    largura: 1920,
    altura: 1280,
  },
  {
    src: '/images/pizza-pepperoni-retrato-fatias.jpg',
    alt: 'Pizza de pepperoni cortada em fatias, com a borda dourada e o queijo derretido',
    legenda: 'Pepperoni em fatias',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/pizza-pepperoni-close.jpg',
    alt: 'Close de pizza de pepperoni, com as rodelas bem definidas sobre o queijo',
    legenda: 'Pepperoni em close',
    largura: 1920,
    altura: 1280,
  },
  {
    src: '/images/pizza-bacon-tabua-madeira.jpg',
    alt: 'Pizza de bacon servida sobre uma tábua de madeira, com queijo derretido',
    legenda: 'Pizza de bacon na tábua',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/pizza-bandeja-bacon.jpg',
    alt: 'Pizza de bacon na bandeja de alumínio, vista de cima, com queijo derretido',
    legenda: 'Pizza de bacon na bandeja',
    largura: 1920,
    altura: 1280,
  },
  {
    src: '/images/pizza-inteira-bacon.jpg',
    alt: 'Pizza de bacon inteira sobre a bandeja, com queijo derretido e bacon espalhado',
    legenda: 'Pizza de bacon inteira',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/pizza-camarao-espatula.jpg',
    alt: 'Pizza de camarão sendo servida com a espátula, com legumes e massa dourada',
    legenda: 'Pizza de camarão, servida com a espátula',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/pizza-doce-banana-inteira.jpg',
    alt: 'Pizza doce de banana inteira sobre a assadeira, com fatias de banana e cobertura cremosa',
    legenda: 'Pizza doce de banana inteira',
    largura: 1920,
    altura: 1280,
  },
  {
    src: '/images/pizza-doce-banana-fatia-puxada.jpg',
    alt: 'Fatia de pizza doce de banana sendo puxada, com creme branco escorrendo',
    legenda: 'Pizza doce de banana, fatia puxada',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/pizza-doce-chocolate-topo.jpg',
    alt: 'Pizza doce de chocolate vista de cima, já cortada em fatias',
    legenda: 'Pizza doce de chocolate, vista de cima',
    largura: 1920,
    altura: 1280,
  },
  {
    src: '/images/pizza-doce-puxada-chef.jpg',
    alt: 'Fatia de pizza doce de chocolate sendo puxada pelo chef, com a cobertura escorrendo',
    legenda: 'Pizza doce de chocolate, fatia puxada',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/caixa-pizza-frase-marca.jpg',
    alt: 'Caixa de pizza com ilustração de pizza e a frase da marca impressa',
    legenda: 'A frase da marca na caixa de pizza',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/atendente-bandeja-paisagem.jpg',
    alt: 'Atendente sorridente com a camisa da marca segurando uma bandeja de batata frita e salgados',
    legenda: 'Batata frita e salgados na bandeja',
    largura: 1920,
    altura: 1280,
  },
  {
    src: '/images/atendente-bandeja-retrato.jpg',
    alt: 'Atendente de camisa da marca e calça preta, sorrindo, com uma bandeja de batata frita e salgados',
    legenda: 'Atendente com a bandeja, em fundo claro',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/atendente-sorriso-pizza-bandeja.jpg',
    alt: 'Atendente sorrindo, com a camisa da marca, estendendo uma pizza na bandeja de papel',
    legenda: 'A pizza servida com um sorriso',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/equipe-dupla-fundo-creme-retrato.jpg',
    alt: 'Dupla da equipe de costas uma para a outra, de braços cruzados, em fundo creme liso',
    legenda: 'Parte da equipe da Maná',
    largura: 1280,
    altura: 1920,
  },
  {
    src: '/images/equipe-dupla-fundo-creme-paisagem.jpg',
    alt: 'Dupla da equipe de costas uma para a outra, de braços cruzados, em fundo creme, na horizontal',
    legenda: 'A dupla da equipe, de costas uma para a outra',
    largura: 1920,
    altura: 1280,
  },
  {
    src: '/images/equipe-completa-fundo-rosa.jpg',
    alt: 'Integrantes da equipe de camisa azul diante de um fundo rosa com balões',
    legenda: 'A equipe diante do fundo rosa',
    largura: 1920,
    altura: 1280,
  },
  {
    src: '/images/equipe-completa-chef-central.jpg',
    alt: 'Integrantes da equipe em pé, com o chef no centro, diante de um fundo com balões',
    legenda: 'A equipe reunida, com o chef no centro',
    largura: 1920,
    altura: 1280,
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
