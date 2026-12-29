/**
 * Misturador próprio (somar, girar, combinar) que acumula o que observamos do mundo.
 * Ele não cria imprevisibilidade: só espalha a que vem das entradas.
 */
export interface Misturador {
  /** Absorve palavras de 32 bits no estado interno. */
  absorver(palavras: readonly number[]): void;
  /** Tira um bit do estado atual. */
  extrairBit(): 0 | 1;
}

const girar = (x: number, n: number) => ((x << n) | (x >>> (32 - n))) >>> 0;

export function criarMisturador(): Misturador {
  const s = new Uint32Array([0x9e3779b9, 0x243f6a88, 0xb7e15162, 0x71374491]);

  let contador = 0;

  function agitar(voltas: number) {
    for (let i = 0; i < voltas; i++) {
      s[0] += s[1]; s[3] = girar(s[3] ^ s[0], 16);
      s[2] += s[3]; s[1] = girar(s[1] ^ s[2], 12);
      s[0] += s[1]; s[3] = girar(s[3] ^ s[0], 8);
      s[2] += s[3]; s[1] = girar(s[1] ^ s[2], 7);
    }
  }

  return {
    absorver(palavras) {
      for (const p of palavras) {
        s[0] ^= p >>> 0;
        agitar(2);
      }
      agitar(8);
    },
    extrairBit() {
      s[1] += ++contador;
      agitar(4);
      return ((s[0] ^ s[2]) >>> 31) as 0 | 1;
    },
  };
}
