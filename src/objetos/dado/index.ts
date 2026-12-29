import type { ObjetoDeProbabilidade } from '../../nucleo/tipos.ts';
import { sortearUniforme } from '../../nucleo/uniforme.ts';
import { AnimacaoDado } from './Animacao.tsx';
import { resultados } from './definicao.ts';

export const dado: ObjetoDeProbabilidade = {
  id: 'dado',
  nome: 'Dado',
  resultados,
  duracaoMs: 900,
  sortear: (fonte) => sortearUniforme(resultados, fonte),
  Animacao: AnimacaoDado,
};
