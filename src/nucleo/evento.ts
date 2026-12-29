/** O que aproveitamos de uma edição. Nomes de usuários nunca são lidos. */
export interface Edicao {
  titulo: string;
  wiki: string;
  /** Segundo em que a edição foi salva. */
  instante: number;
  tamanhoAntes: number;
  tamanhoDepois: number;
  revisao: number;
}

/** Converte o JSON do fluxo da Wikimedia; devolve null para o que não serve. */
export function lerEdicao(json: string): Edicao | null {
  let d: any;
  try {
    d = JSON.parse(json);
  } catch {
    return null;
  }
  // "canary" são eventos artificiais de monitoramento, não são gente.
  if (d?.meta?.domain === 'canary' || typeof d?.title !== 'string') return null;
  return {
    titulo: d.title,
    wiki: String(d.wiki ?? ''),
    instante: Number(d.timestamp ?? 0),
    tamanhoAntes: Number(d.length?.old ?? 0),
    tamanhoDepois: Number(d.length?.new ?? 0),
    revisao: Number(d.revision?.new ?? d.id ?? 0),
  };
}

/** Transforma a edição (mais o momento em que chegou) em palavras de 32 bits. */
export function palavrasDaEdicao(e: Edicao, chegadaMs: number): number[] {
  const palavras = [
    e.instante,
    e.tamanhoAntes,
    e.tamanhoDepois,
    e.revisao,
    Math.floor(chegadaMs * 1000),
  ];
  const texto = `${e.wiki}/${e.titulo}`;
  for (let i = 0; i < texto.length; i += 2) {
    palavras.push(texto.charCodeAt(i) | ((texto.charCodeAt(i + 1) || 0) << 16));
  }
  return palavras;
}
