import styles from './styles.module.scss'

/**
 * Ilustração da estrutura da Ilha de pizzas.
 *
 * Não existe foto oficial de barraca montada. Este é um desenho de linha,
 * rotulado como ilustração — nunca uma imagem apresentada como foto real.
 */
export function IlustracaoBarraca() {
  return (
    <figure className={styles.figura} data-ilustracao="barraca">
      <div className={styles.quadro}>
        <svg
          viewBox="0 40 520 380"
          role="img"
          aria-labelledby="ilustracao-barraca-titulo"
          aria-describedby="ilustracao-barraca-descricao"
          className={styles.desenho}
        >
          <title id="ilustracao-barraca-titulo">Ilustração da estrutura da Ilha de pizzas</title>
          <desc id="ilustracao-barraca-descricao">
            Desenho de linha de uma barraca com toldo, balcão de atendimento e uma pizza sobre o
            balcão. É uma ilustração da estrutura, não uma foto de um evento real.
          </desc>

          {/* chão */}
          <path className={styles.tracoFino} d="M36 396H484" />
          <path
            className={styles.tracoFino}
            d="M64 396v7M120 396v7M176 396v7M232 396v7M288 396v7M344 396v7M400 396v7M456 396v7"
          />

          {/* toldo e sanefa */}
          <path className={styles.tracoAcento} d="M70 210 260 108 450 210" />
          <path
            className={styles.tracoAcento}
            d="M70 210q19 22 38 0q19 22 38 0q19 22 38 0q19 22 38 0q19 22 38 0q19 22 38 0q19 22 38 0q19 22 38 0q19 22 38 0q19 22 38 0"
          />
          <path className={styles.tracoFino} d="M96 210 260 126 424 210" />

          {/* postes */}
          <path className={styles.traco} d="M96 210v186M424 210v186" />

          {/* balcão */}
          <path className={styles.tracoAcento} d="M128 312h264" />
          <rect className={styles.cheio} x="150" y="312" width="220" height="52" rx="3" />
          <rect className={styles.contorno} x="150" y="312" width="220" height="52" rx="3" />
          <path className={styles.traco} d="M162 364v32M358 364v32" />

          {/* placa da Ilha */}
          <rect className={styles.contornoAcento} x="214" y="326" width="92" height="24" rx="4" />
          <text className={styles.placa} x="260" y="343" textAnchor="middle">
            ILHA
          </text>

          {/* bebida sobre o balcão */}
          <path className={styles.tracoFino} d="M200 291v21h10v-21l-3-5v-6h-4v6z" />
          <path className={styles.tracoFino} d="M201 301h8" />
          <path className={styles.tracoFino} d="M326 294h12l-2 18h-8z" />
          <path className={styles.tracoFino} d="M344 294h12l-2 18h-8z" />

          {/* pizza */}
          <circle className={styles.pizza} cx="260" cy="280" r="32" />
          <circle className={styles.massa} cx="260" cy="280" r="26" />
          <path className={styles.tracoFino} d="M260 280h30M260 280v30M260 280h-30M260 280v-30" />
          <circle className={styles.tomate} cx="249" cy="268" r="3.2" />
          <circle className={styles.tomate} cx="271" cy="270" r="3.2" />
          <circle className={styles.tomate} cx="255" cy="292" r="3.2" />
          <circle className={styles.tomate} cx="274" cy="288" r="3.2" />
          <circle className={styles.manjericao} cx="243" cy="284" r="3.2" />
          <circle className={styles.manjericao} cx="267" cy="280" r="3.2" />
          <circle className={styles.queijo} cx="258" cy="266" r="1.8" />
          <circle className={styles.queijo} cx="247" cy="296" r="1.8" />
          <circle className={styles.queijo} cx="276" cy="279" r="1.8" />

          {/* vapor */}
          <path className={styles.vapor} d="M245 240c-6-8 6-12 0-20" />
          <path className={styles.vapor} d="M260 236c-6-8 6-12 0-22" />
          <path className={styles.vapor} d="M275 240c-6-8 6-12 0-20" />

          {/* brilhos */}
          <path className={styles.brilho} d="M132 150l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
          <path className={styles.brilho} d="M392 132l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
        </svg>
        <span className={styles.selo} aria-hidden="true">
          Ilustração
        </span>
      </div>
      <figcaption className={styles.legenda}>
        Desenho da estrutura de barraca — não é foto de um evento real.
      </figcaption>
    </figure>
  )
}
