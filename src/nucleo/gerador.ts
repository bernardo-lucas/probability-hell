import { criarMisturador } from './misturador.ts';

/** Bits do mundo gastos em cada jogada (ou lote). */
export const BITS_DO_MUNDO = 64;

export interface Toque {
  /** Posição do dedo ou mouse; 0,0 quando a jogada vem do teclado. */
  x: number;
  y: number;
  /** Momento do toque, em milissegundos com fração. */
  instante: number;
}

export interface Ingredientes {
  semente: string;
  toque: Toque;
  mundo: readonly (0 | 1)[];
}

export interface FonteDeSorteio {
  /** Inteiro uniforme em [0, n). */
  inteiro(n: number): number;
}

function palavras({ semente, toque, mundo }: Ingredientes): number[] {
  // O tamanho vai na frente para que ingredientes diferentes não se confundam.
  const saida = [semente.length];
  for (let i = 0; i < semente.length; i++) saida.push(semente.charCodeAt(i));
  saida.push(Math.round(toque.x * 100), Math.round(toque.y * 100));
  saida.push(Math.floor(toque.instante / 1000), Math.floor((toque.instante % 1000) * 1000));
  for (let i = 0; i < mundo.length; i += 32) {
    saida.push(mundo.slice(i, i + 32).reduce<number>((p, b) => ((p << 1) | b) >>> 0, 0));
  }
  return saida;
}

/**
 * Gerador pseudoaleatório nosso: nasce dos três ingredientes e produz quantos
 * números forem precisos. Mesmos ingredientes, mesma sequência.
 */
export function criarGerador(ingredientes: Ingredientes): FonteDeSorteio {
  const misturador = criarMisturador();
  misturador.absorver(palavras(ingredientes));

  return {
    inteiro(n) {
      if (!Number.isInteger(n) || n < 2) throw new RangeError('n deve ser um inteiro maior que 1');
      const largura = 32 - Math.clz32(n - 1);
      // Rejeição: valores fora de [0, n) são descartados, para não haver viés.
      for (;;) {
        let valor = 0;
        for (let i = 0; i < largura; i++) valor = (valor << 1) | misturador.extrairBit();
        if (valor < n) return valor;
      }
    },
  };
}
