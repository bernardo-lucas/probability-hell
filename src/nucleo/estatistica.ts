export const TAMANHO_HISTORICO = 20;

export interface Estatistica {
  contagens: Record<string, number>;
  total: number;
  /** Mais recente primeiro. */
  historico: string[];
}

export function estatisticaVazia(ids: readonly string[]): Estatistica {
  return { contagens: Object.fromEntries(ids.map((id) => [id, 0])), total: 0, historico: [] };
}

export function registrar(atual: Estatistica, novos: readonly string[]): Estatistica {
  const contagens = { ...atual.contagens };
  for (const id of novos) contagens[id] = (contagens[id] ?? 0) + 1;
  return {
    contagens,
    total: atual.total + novos.length,
    historico: [...novos.slice(-TAMANHO_HISTORICO).reverse(), ...atual.historico].slice(
      0,
      TAMANHO_HISTORICO,
    ),
  };
}

export function frequencia(e: Estatistica, id: string): number {
  return e.total === 0 ? 0 : (e.contagens[id] ?? 0) / e.total;
}

/** Qui-quadrado de aderência: quanto as contagens se afastam do esperado. */
export function quiQuadrado(observado: readonly number[], probabilidades: readonly number[]): number {
  const total = observado.reduce((a, b) => a + b, 0);
  return observado.reduce((soma, o, i) => {
    const esperado = total * probabilidades[i];
    return soma + (o - esperado) ** 2 / esperado;
  }, 0);
}
