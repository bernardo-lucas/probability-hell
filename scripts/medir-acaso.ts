/** Coleta edições reais e mede o que o misturador produz. Uso: npm run medir -- 90 */
import { quiQuadrado } from '../src/nucleo/estatistica.ts';
import { lerEdicao } from '../src/nucleo/evento.ts';
import { BITS_DO_MUNDO, criarGerador } from '../src/nucleo/gerador.ts';
import { Reserva } from '../src/nucleo/reserva.ts';

const segundos = Number(process.argv[2] ?? 60);
const reserva = new Reserva(Number.MAX_SAFE_INTEGER);
const inicio = performance.now();
const parar = new AbortController();
setTimeout(() => parar.abort(), segundos * 1000);

try {
  const resposta = await fetch('https://stream.wikimedia.org/v2/stream/recentchange', {
    headers: { 'User-Agent': 'probability-demo', Accept: 'text/event-stream' },
    signal: parar.signal,
  });
  if (!resposta.ok) throw new Error(`Fluxo respondeu ${resposta.status}`);
  let resto = '';
  for await (const pedaco of resposta.body!.pipeThrough(new TextDecoderStream())) {
    const linhas = (resto + pedaco).split('\n');
    resto = linhas.pop()!;
    for (const linha of linhas) {
      if (!linha.startsWith('data:')) continue;
      const edicao = lerEdicao(linha.slice(5));
      if (edicao) reserva.alimentar(edicao, performance.timeOrigin + performance.now());
    }
  }
} catch (erro) {
  if (!parar.signal.aborted) throw erro;
}

const decorrido = (performance.now() - inicio) / 1000;
console.log(`${reserva.tamanho} bits em ${decorrido.toFixed(0)} s (${(reserva.tamanho / decorrido).toFixed(1)}/s)`);

function relatar(nome: string, bits: number[]) {
  const uns = bits.reduce((a, b) => a + b, 0);
  const pares = [0, 0, 0, 0];
  for (let i = 1; i < bits.length; i++) pares[bits[i - 1] * 2 + bits[i]]++;
  console.log(`\n${nome} (${bits.length} bits)`);
  console.log(`Proporção de 1: ${((uns / bits.length) * 100).toFixed(2)}%`);
  console.log(`Qui-quadrado 0/1: ${quiQuadrado([bits.length - uns, uns], [0.5, 0.5]).toFixed(2)} (suspeito acima de 10,83)`);
  console.log(`Qui-quadrado pares: ${quiQuadrado(pares, [0.25, 0.25, 0.25, 0.25]).toFixed(2)} (suspeito acima de 16,27)`);
}

const mundo = reserva.retirar(reserva.tamanho)!.map((b) => b.valor);
relatar('Edições reais', mundo);

// Um gerador por bloco de bits do mundo, como no site.
const saida: number[] = [];
for (let i = 0; i + BITS_DO_MUNDO <= mundo.length; i += BITS_DO_MUNDO) {
  const gerador = criarGerador({
    semente: 'medicao',
    toque: { x: 0, y: 0, instante: performance.timeOrigin + performance.now() },
    mundo: mundo.slice(i, i + BITS_DO_MUNDO),
  });
  for (let j = 0; j < 1000; j++) saida.push(gerador.inteiro(2));
}
relatar('Saída do gerador', saida);
