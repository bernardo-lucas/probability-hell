import type { FonteDeSorteio } from './gerador.ts';

export const PESSOAS_EM_CAMPO = 23; // 22 jogadores e o juiz
const DIAS = 365; // sem 29 de fevereiro

/** Um dia do ano (0 a 364) para cada pessoa. */
export function sortearAniversarios(fonte: FonteDeSorteio, pessoas = PESSOAS_EM_CAMPO): number[] {
  return Array.from({ length: pessoas }, () => fonte.inteiro(DIAS));
}

/** Dias em que duas ou mais pessoas coincidem. */
export function diasRepetidos(dias: readonly number[]): Set<number> {
  const vistos = new Set<number>();
  const repetidos = new Set<number>();
  for (const d of dias) (vistos.has(d) ? repetidos : vistos).add(d);
  return repetidos;
}

/** Probabilidade teórica de haver ao menos uma coincidência. */
export function chanceDeCoincidencia(pessoas = PESSOAS_EM_CAMPO): number {
  let semNenhuma = 1;
  for (let i = 0; i < pessoas; i++) semNenhuma *= (DIAS - i) / DIAS;
  return 1 - semNenhuma;
}
