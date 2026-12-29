import type { FonteDeSorteio } from './gerador.ts';
import type { Resultado } from './tipos.ts';

/** Sorteio para objetos em que todos os resultados têm a mesma chance. */
export function sortearUniforme(resultados: readonly Resultado[], fonte: FonteDeSorteio): string {
  return resultados[fonte.inteiro(resultados.length)].id;
}
