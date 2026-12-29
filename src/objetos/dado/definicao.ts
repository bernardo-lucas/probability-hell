import type { Resultado } from '../../nucleo/tipos.ts';

export const resultados: Resultado[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: String(n),
  rotulo: String(n),
  probabilidade: 1 / 6,
}));
