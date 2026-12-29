import { describe, expect, it } from 'vitest';
import { estatisticaVazia, frequencia, quiQuadrado, registrar } from './estatistica.ts';

describe('estatística', () => {
  const vazia = estatisticaVazia(['a', 'b']);

  it('começa zerada', () => {
    expect(frequencia(vazia, 'a')).toBe(0);
    expect(vazia.total).toBe(0);
  });

  it('conta e calcula a frequência', () => {
    const e = registrar(vazia, ['a', 'a', 'b', 'a']);
    expect(e.contagens).toEqual({ a: 3, b: 1 });
    expect(frequencia(e, 'a')).toBe(0.75);
    expect(vazia.total).toBe(0);
  });

  it('guarda só as últimas 20, da mais recente para a mais antiga', () => {
    const e = registrar(registrar(vazia, Array(30).fill('a')), ['b', 'a', 'b']);
    expect(e.historico).toHaveLength(20);
    expect(e.historico.slice(0, 3)).toEqual(['b', 'a', 'b']);
  });

  it('calcula o qui-quadrado', () => {
    expect(quiQuadrado([60, 40], [0.5, 0.5])).toBeCloseTo(4);
  });
});
