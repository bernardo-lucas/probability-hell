import type { Edicao } from './evento.ts';
import { palavrasDaEdicao } from './evento.ts';
import { criarMisturador } from './misturador.ts';

export interface Bit {
  valor: 0 | 1;
  /** Título da edição que gerou o bit. */
  origem: string;
}

/** Guarda um bit por edição observada. Cada bit é usado uma única vez. */
export class Reserva {
  private bits: Bit[] = [];
  private misturador = criarMisturador();
  private ouvintes = new Set<() => void>();
  private versao = 0;
  readonly capacidade: number;

  constructor(capacidade = 1000) {
    this.capacidade = capacidade;
  }

  get tamanho() {
    return this.bits.length;
  }

  alimentar(edicao: Edicao, chegadaMs: number) {
    this.misturador.absorver(palavrasDaEdicao(edicao, chegadaMs));
    const valor = this.misturador.extrairBit();
    if (this.bits.length >= this.capacidade) return;
    this.bits.push({ valor, origem: edicao.titulo });
    this.avisar();
  }

  /** Tira exatamente `quantidade` bits, ou null (sem gastar nada) se não houver. */
  retirar(quantidade: number): Bit[] | null {
    if (this.bits.length < quantidade) return null;
    const retirados = this.bits.splice(0, quantidade);
    this.avisar();
    return retirados;
  }

  assinar = (ouvinte: () => void) => {
    this.ouvintes.add(ouvinte);
    return () => {
      this.ouvintes.delete(ouvinte);
    };
  };

  obterVersao = () => this.versao;

  private avisar() {
    this.versao++;
    this.ouvintes.forEach((o) => o());
  }
}
