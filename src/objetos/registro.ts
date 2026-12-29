import type { ObjetoDeProbabilidade } from '../nucleo/tipos.ts';
import { dado } from './dado/index.ts';
import { moeda } from './moeda/index.ts';

/** Para criar um objeto novo: uma pasta em `objetos/` e uma linha aqui. */
export const objetos: ObjetoDeProbabilidade[] = [moeda, dado];
