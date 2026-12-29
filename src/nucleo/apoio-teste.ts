import type { Edicao } from './evento.ts';

/** Edições artificiais e repetíveis, só para testes. */
export const edicaoFalsa = (i: number): Edicao => ({
  titulo: `Página ${i}`,
  wiki: 'ptwiki',
  instante: 1_700_000_000 + i,
  tamanhoAntes: 1000,
  tamanhoDepois: 1000 + (i % 7),
  revisao: i,
});
