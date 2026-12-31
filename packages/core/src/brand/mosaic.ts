/** Grafismo compartilhado entre a interface, as prévias e o certificado. */
export type MosaicVariant =
  | "vertical"
  | "horizontal"
  | "layered"
  | "organic"
  | "blob"
  | "band"
  | "art1"
  | "art2"
  | "art3"
  | "art4";

export interface MosaicPath {
  d: string;
  fill: string;
  /** Traço em vez de preenchimento. A largura vai em unidades do viewBox. */
  stroke?: string;
  strokeWidth?: number;
}

export interface MosaicShape {
  viewBox: string;
  preserveAspectRatio: string;
  paths: MosaicPath[];
}

/** Duas casas: o SVG não precisa de mais, e o arquivo encolhe. */
function f(n: number): string {
  return Number(n.toFixed(2)).toString();
}

/**
 * Curva longa, de canto a canto, com uma única inflexão.
 *
 * Os pontos de controle ficam FORA do segmento (a 40% e 60% do vão, deslocados
 * na perpendicular) para a curva sair aberta em vez de arqueada: é o traço da
 * arte institucional, que atravessa a peça sem fechar em nenhum ponto.
 */
function curva(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  desvio: number,
  cor: string,
  largura: number,
): MosaicPath {
  const dx = x2 - x1;
  const dy = y2 - y1;
  /* Perpendicular normalizada: é ela que empurra os controles para fora. */
  const comp = Math.hypot(dx, dy) || 1;
  const px = -dy / comp;
  const py = dx / comp;

  const c1x = x1 + dx * 0.4 + px * desvio;
  const c1y = y1 + dy * 0.4 + py * desvio;
  const c2x = x1 + dx * 0.6 - px * desvio;
  const c2y = y1 + dy * 0.6 - py * desvio;

  return {
    d: `M ${f(x1)} ${f(y1)} C ${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(x2)} ${f(y2)}`,
    fill: "none",
    stroke: cor,
    strokeWidth: largura,
  };
}

/** Kuri, recortada do símbolo oficial e centralizada na faixa anterior. */
function kuri(x: number, y: number, largura: number, cor: string): MosaicPath {
  const lado = largura * 0.68;
  const centroX = x + largura / 2;
  const centroY = y + largura * 0.155;
  const desenho = "M100 36 C110 44 134 54 148 72 C159 86 163 102 162 120 C163 146 146 162 118 162 L82 162 C54 162 37 146 38 120 C37 102 41 86 52 72 C66 54 90 44 100 36 Z M76 102 L76 126 L88 126 L88 102 Z M112 102 L112 126 L124 126 L124 102 Z M100 44 L89 22 L95 19 L100 30 L105 19 L111 22 Z";
  const d = desenho.replace(/(\d+) (\d+)/g, (_m, a: string, b: string) =>
    ` ${f(centroX + ((Number(a) - 100) * lado) / 140)} ${f(centroY + ((Number(b) - 92) * lado) / 140)}`,
  );
  return { d, fill: cor };
}

const CURVA = "var(--tile-blue)";
const CURVA_FRACA = "var(--tile-navy)";
const MARCA_DAGUA = "var(--tile-ghost)";

/**
 * As variantes.
 *
 * `slice` em quase todas: a curva é maior que a peça e sai pelas bordas. É o
 * corte que dá a sensação de continuidade — mostrar a curva inteira dentro da
 * caixa a transforma num arco desenhado ali, que é outra coisa.
 */
export const MOSAIC_SHAPES: Record<MosaicVariant, MosaicShape> = {
  /** Coluna do login e da recuperação de senha. */
  vertical: {
    viewBox: "0 0 520 720",
    preserveAspectRatio: "xMidYMid slice",
    paths: [
      kuri(250, 430, 380, MARCA_DAGUA),
      curva(-60, 200, 580, 40, 70, CURVA, 3),
      curva(-60, 760, 580, 520, 90, CURVA_FRACA, 2.5),
    ],
  },

  /** Faixas horizontais largas — cabeçalhos de seção. */
  horizontal: {
    viewBox: "0 0 800 420",
    preserveAspectRatio: "xMidYMid slice",
    paths: [
      kuri(520, 190, 420, MARCA_DAGUA),
      curva(-60, 120, 860, 30, 60, CURVA, 3),
      curva(-60, 440, 860, 300, 80, CURVA_FRACA, 2.5),
    ],
  },

  /** Hero do painel. A marca-d'água fica à direita, longe do texto. */
  layered: {
    viewBox: "0 0 900 360",
    preserveAspectRatio: "xMidYMid slice",
    paths: [
      kuri(200, 220, 600, MARCA_DAGUA),
      curva(-60, 90, 960, 20, 55, CURVA, 3),
      curva(-60, 400, 960, 250, 75, CURVA_FRACA, 2.5),
    ],
  },

  /** Capa de curso. */
  organic: {
    viewBox: "0 0 480 270",
    preserveAspectRatio: "xMidYMid slice",
    paths: [
      kuri(300, 100, 280, MARCA_DAGUA),
      curva(-40, 70, 520, 20, 40, CURVA, 2.5),
    ],
  },

  /** Hero do curso. */
  blob: {
    viewBox: "0 0 1000 580",
    preserveAspectRatio: "none",
    paths: [
      kuri(560, 200, 620, MARCA_DAGUA),
      curva(-60, 180, 1060, 60, 80, CURVA, 4),
      curva(-60, 640, 1060, 420, 100, CURVA_FRACA, 3),
    ],
  },

  /**
   * Faixa do certificado.
   *
   * NA CÉLULA UNITÁRIA (0..1), ao contrário das outras: o gerador do PDF escala
   * cada caminho por `largura/14` e desenha as 14 colunas. Um viewBox em pixels
   * aqui sairia 1400 vezes maior que a página.
   *
   * SEM TRAÇO, só preenchimento: o desenhador do PDF preenche caminho e não
   * pinta contorno.
   */
  band: {
    viewBox: "0 0 1 1",
    preserveAspectRatio: "none",
    paths: [
      { d: "M 0 0.46 L 1 0.46 L 1 0.56 L 0 0.56 Z", fill: CURVA_FRACA },
      kuri(0.2, 0.28, 0.6, CURVA),
    ],
  },

  /* Quatro capas de curso, para a grade não repetir o mesmo desenho. A
     diferença é a posição da marca e a inclinação da curva, não a cor: cor por
     variante brigaria com a personalização por cliente. */
  art1: {
    viewBox: "0 0 480 270",
    preserveAspectRatio: "xMidYMid slice",
    paths: [kuri(290, 90, 300, MARCA_DAGUA), curva(-40, 50, 520, 10, 35, CURVA, 2.5)],
  },
  art2: {
    viewBox: "0 0 480 270",
    preserveAspectRatio: "xMidYMid slice",
    paths: [kuri(-60, 120, 320, MARCA_DAGUA), curva(-40, 230, 520, 90, 45, CURVA, 2.5)],
  },
  art3: {
    viewBox: "0 0 480 270",
    preserveAspectRatio: "xMidYMid slice",
    paths: [kuri(240, 150, 340, MARCA_DAGUA), curva(-40, 120, 520, 40, 50, CURVA, 2.5)],
  },
  art4: {
    viewBox: "0 0 480 270",
    preserveAspectRatio: "xMidYMid slice",
    paths: [kuri(180, 40, 280, MARCA_DAGUA), curva(-40, 200, 520, 130, 40, CURVA, 2.5)],
  },
};
