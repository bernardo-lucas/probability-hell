import { describe, expect, it } from 'vitest';
import { lerEdicao, palavrasDaEdicao } from './evento.ts';

const json = (extra: object = {}) =>
  JSON.stringify({
    meta: { domain: 'pt.wikipedia.org' },
    title: 'Dado',
    wiki: 'ptwiki',
    timestamp: 10,
    user: 'alguem',
    length: { old: 1, new: 2 },
    revision: { new: 3 },
    ...extra,
  });

describe('evento', () => {
  it('lê a edição sem guardar o usuário', () => {
    const e = lerEdicao(json())!;
    expect(e).toMatchObject({ titulo: 'Dado', tamanhoDepois: 2, revisao: 3 });
    expect(JSON.stringify(e)).not.toContain('alguem');
  });

  it('ignora eventos artificiais e texto inválido', () => {
    expect(lerEdicao(json({ meta: { domain: 'canary' } }))).toBeNull();
    expect(lerEdicao('não é json')).toBeNull();
  });

  it('o momento de chegada muda as palavras', () => {
    const e = lerEdicao(json())!;
    expect(palavrasDaEdicao(e, 1)).not.toEqual(palavrasDaEdicao(e, 2));
  });
});
