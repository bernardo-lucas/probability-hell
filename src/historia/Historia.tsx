import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { porcento } from '../compartilhado/formato.ts';
import { lerToque } from '../compartilhado/toque.ts';
import { useSorteio } from '../compartilhado/useSorteio.ts';
import {
  chanceDeCoincidencia,
  diasRepetidos,
  PESSOAS_EM_CAMPO,
  sortearAniversarios,
} from '../nucleo/aniversarios.ts';
import type { Reserva } from '../nucleo/reserva.ts';
import { moeda } from '../objetos/moeda/index.ts';
import './historia.css';

interface Props {
  reserva: Reserva;
  semente: string;
  abrirLaboratorio: () => void;
}

// O PixiJS só é baixado quando o campo aparece.
const CampoPixi = lazy(() => import('./CampoPixi.tsx'));

type Cena = 'moeda' | 'campo' | 'fim';

const data = (dia: number) =>
  new Date(2025, 0, 1 + dia).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

function Fala({ children }: { children: React.ReactNode }) {
  return (
    <div className="fala" role="status">
      {children}
    </div>
  );
}

export function Historia({ reserva, semente, abrirLaboratorio }: Props) {
  const sorteio = useSorteio(reserva, semente);
  const [cena, setCena] = useState<Cena>('moeda');
  const [face, setFace] = useState<string | null>(null);
  const [jogando, setJogando] = useState(false);
  const [duvidou, setDuvidou] = useState(false);
  const [dias, setDias] = useState<number[] | null>(null);
  const [placar, setPlacar] = useState({ partidas: 0, com: 0 });
  const relogio = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(relogio.current), []);

  const repetidos = dias ? diasRepetidos(dias) : new Set<number>();

  function apitar(quantas: number, toque: ReturnType<typeof lerToque>) {
    sorteio.pedir(toque, (g) => {
      const partidas = Array.from({ length: quantas }, () => sortearAniversarios(g));
      setDias(partidas[partidas.length - 1]);
      setPlacar((p) => ({
        partidas: p.partidas + quantas,
        com: p.com + partidas.filter((d) => diasRepetidos(d).size > 0).length,
      }));
    });
  }

  if (cena === 'moeda') {
    const rotulo = moeda.resultados.find((r) => r.id === face)?.rotulo.toLowerCase();
    const revelado = face !== null && !jogando;
    return (
      <section className="cena">
        <Fala>
          {!revelado ? (
            <p className="grande">Olá, bem-vindo. Jogue uma moeda!</p>
          ) : (
            <>
              <p className="grande">Deu {rotulo}!</p>
              <p>Nada de mais. Isso era bem provável.</p>
              <p>
                Tão provável quanto, num jogo de futebol, duas pessoas em campo fazerem aniversário
                no mesmo dia, contando o juiz.
              </p>
            </>
          )}
        </Fala>
        <div className="palco">
          <moeda.Animacao resultado={face} jogando={jogando} />
        </div>
        <div className="escolhas">
          {!revelado ? (
            <button
              className="principal"
              disabled={jogando || sorteio.esperando}
              onClick={(e) =>
                sorteio.pedir(lerToque(e), (g) => {
                  setFace(moeda.sortear(g));
                  setJogando(true);
                  relogio.current = window.setTimeout(() => setJogando(false), moeda.duracaoMs);
                })
              }
            >
              {sorteio.esperando ? 'Ouvindo o mundo…' : 'Jogar a moeda'}
            </button>
          ) : (
            <>
              <button onClick={() => { setDuvidou(true); setCena('campo'); }}>Ah, não é possível</button>
              <button onClick={() => { setDuvidou(false); setCena('campo'); }}>Faz sentido</button>
            </>
          )}
        </div>
      </section>
    );
  }

  if (cena === 'campo') {
    return (
      <section className="cena">
        <Fala>
          {!dias ? (
            <>
              <p className="grande">{duvidou ? 'Duvida? Ótimo.' : 'Faz mesmo? Vamos ver.'}</p>
              <p>22 jogadores e o juiz. Cada um nasceu em um dia qualquer do ano. Apite o jogo.</p>
            </>
          ) : repetidos.size ? (
            <p className="grande">
              Coincidência! {[...repetidos].map(data).join(' e ')}.
            </p>
          ) : (
            <>
              <p className="grande">Desta vez, ninguém.</p>
              <p>Calma. Isso acontece em quase metade dos jogos.</p>
            </>
          )}
        </Fala>

        <Suspense fallback={<p className="placar">Chamando o time…</p>}>
          <CampoPixi dias={dias} data={data} />
        </Suspense>
        {/* A mesma informação em texto, para leitores de tela. */}
        <ul className="so-leitor" aria-label="Aniversários das pessoas em campo">
          {Array.from({ length: PESSOAS_EM_CAMPO }, (_, i) => (
            <li key={i}>
              {i === PESSOAS_EM_CAMPO - 1 ? 'Juiz' : `Jogador ${i + 1}`}: {dias ? data(dias[i]) : 'sem data'}
              {dias && repetidos.has(dias[i]) && ', data repetida'}
            </li>
          ))}
        </ul>

        <div className="escolhas">
          <button className="principal" disabled={sorteio.esperando} onClick={(e) => apitar(1, lerToque(e))}>
            {sorteio.esperando ? 'Ouvindo o mundo…' : dias ? 'Outra partida' : 'Apitar'}
          </button>
          {dias && (
            <button disabled={sorteio.esperando} onClick={(e) => apitar(100, lerToque(e))}>
              Jogar 100 partidas
            </button>
          )}
        </div>

        {dias && (
          <>
            <p className="placar">
              Houve coincidência em <b>{placar.com}</b> de <b>{placar.partidas}</b>{' '}
              {placar.partidas === 1 ? 'partida' : 'partidas'} ({porcento(placar.com / placar.partidas)}).
              A teoria diz {porcento(chanceDeCoincidencia())}.
            </p>
            <details>
              <summary>Por que tanto?</summary>
              <p>
                A conta não é sobre alguém fazer aniversário no <em>seu</em> dia. É sobre qualquer
                dupla em campo, e 23 pessoas formam 253 duplas diferentes.
              </p>
            </details>
            <div className="escolhas">
              <button onClick={() => setCena('fim')}>Continuar</button>
            </div>
          </>
        )}
      </section>
    );
  }

  return (
    <section className="cena">
      <Fala>
        <p className="grande">Se isso já te pegou, espere só.</p>
        <p>A próxima parada tem átomos, um baralho e uma ordem que nunca existiu. Ainda está em obras.</p>
      </Fala>
      <div className="escolhas">
        <button className="principal" onClick={abrirLaboratorio}>Brincar no laboratório</button>
        <button
          onClick={() => {
            setCena('moeda');
            setFace(null);
            setDias(null);
            setPlacar({ partidas: 0, com: 0 });
          }}
        >
          Recomeçar
        </button>
      </div>
    </section>
  );
}
