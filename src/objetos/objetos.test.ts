import { describe, expect, it } from 'vitest';
import { criarGerador } from '../nucleo/gerador.ts';
import { objetos } from './registro.ts';

describe.each(objetos)('$nome', (objeto) => {
  it('tem probabilidades que somam 1', () => {
    expect(objeto.resultados.reduce((a, r) => a + r.probabilidade, 0)).toBeCloseTo(1);
  });

  it('sorteia todos os resultados e nada além deles', () => {
    const gerador = criarGerador({ semente: 'teste', toque: { x: 1, y: 2, instante: 3 }, mundo: [1, 0, 1] });
    const vistos = new Set(Array.from({ length: 500 }, () => objeto.sortear(gerador)));
    expect([...vistos].sort()).toEqual(objeto.resultados.map((r) => r.id).sort());
  });
});
