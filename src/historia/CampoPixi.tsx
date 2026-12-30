import { Application, Container, Graphics, Text } from 'pixi.js';
import { useEffect, useRef } from 'react';
import { diasRepetidos, PESSOAS_EM_CAMPO } from '../nucleo/aniversarios.ts';

interface Props {
  /** Aniversários já sorteados, ou null antes do apito. */
  dias: number[] | null;
  data: (dia: number) => string;
}

const COLUNAS = 5;
const ALTURA_LINHA = 76;
const ALTURA = Math.ceil(PESSOAS_EM_CAMPO / COLUNAS) * ALTURA_LINHA;

interface Jogador {
  no: Container;
  corpo: Graphics;
  data: Text;
  x: number;
  y: number;
}

const cor = (nome: string) => getComputedStyle(document.documentElement).getPropertyValue(nome).trim();

/** Palco em PixiJS: só mostra o que já foi sorteado. */
export default function CampoPixi({ dias, data }: Props) {
  const caixa = useRef<HTMLDivElement>(null);
  const atual = useRef(dias);
  const redesenhar = useRef<(novaJogada: boolean) => void>(() => {});

  useEffect(() => {
    const alvo = caixa.current!;
    const app = new Application();
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const escuro = matchMedia('(prefers-color-scheme: dark)');
    let pronto = false;
    let desmontado = false;
    let observador: ResizeObserver | undefined;
    let aoMudarTema: (() => void) | undefined;

    async function montar() {
      await document.fonts.load('600 12px Fredoka');
      await app.init({
        width: alvo.clientWidth || 340,
        height: ALTURA,
        backgroundAlpha: 0,
        antialias: true,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
      });
      pronto = true;
      if (desmontado) return app.destroy(true);
      alvo.appendChild(app.canvas);

      const ligacoes = new Graphics();
      app.stage.addChild(ligacoes);
      const jogadores: Jogador[] = Array.from({ length: PESSOAS_EM_CAMPO }, (_, i) => {
        const no = new Container();
        const corpo = new Graphics();
        const numero = new Text({
          text: i === PESSOAS_EM_CAMPO - 1 ? 'J' : String(i + 1),
          style: { fontFamily: 'Fredoka', fontSize: 11, fontWeight: '600' },
        });
        const rotulo = new Text({ text: '?', style: { fontFamily: 'Fredoka', fontSize: 12 } });
        numero.anchor.set(0.5);
        numero.y = 6;
        rotulo.anchor.set(0.5);
        rotulo.y = 30;
        no.addChild(corpo, numero, rotulo);
        app.stage.addChild(no);
        return { no, corpo, data: rotulo, x: 0, y: 0 };
      });

      let relogio = 0;
      let pulo = 0;

      redesenhar.current = (novaJogada) => {
        const tinta = cor('--texto');
        const papel = cor('--cartao');
        const sorteados = atual.current;
        const repetidos = sorteados ? diasRepetidos(sorteados) : new Set<number>();
        const passo = app.screen.width / COLUNAS;

        jogadores.forEach((j, i) => {
          const par = sorteados !== null && repetidos.has(sorteados[i]);
          j.x = passo * (i % COLUNAS) + passo / 2;
          j.y = ALTURA_LINHA * Math.floor(i / COLUNAS) + 30;
          j.corpo
            .clear()
            .circle(0, -14, 10)
            .roundRect(-15, -4, 30, 24, 11)
            .fill(par ? tinta : papel)
            .stroke({ width: 2, color: tinta });
          (j.no.children[1] as Text).style.fill = par ? papel : tinta;
          j.data.style.fill = tinta;
          j.data.style.fontWeight = par ? '700' : '400';
          j.data.text = sorteados ? data(sorteados[i]) : '?';
        });

        ligacoes.clear();
        for (const dia of repetidos) {
          const grupo = jogadores.filter((_, i) => sorteados![i] === dia);
          grupo.slice(1).forEach((j, k) => {
            ligacoes.moveTo(grupo[k].x, grupo[k].y).lineTo(j.x, j.y);
          });
        }
        if (repetidos.size) ligacoes.stroke({ width: 4, color: tinta, cap: 'round' });
        if (novaJogada) pulo = 0;
      };
      redesenhar.current(false);

      app.ticker.add((t) => {
        relogio += t.deltaMS;
        pulo += t.deltaMS;
        jogadores.forEach((j, i) => {
          // Entrada em campo: cada um vem de um lado, um pouco depois do anterior.
          const chegada = calmo ? 1 : Math.min(1, Math.max(0, (relogio - i * 45) / 600));
          const suave = 1 - (1 - chegada) ** 3;
          const origem = i % 2 ? app.screen.width + 40 : -40;
          const salto = calmo ? 0 : Math.sin(Math.PI * Math.min(1, Math.max(0, (pulo - i * 15) / 300))) * 9;
          j.no.x = origem + (j.x - origem) * suave;
          j.no.y = j.y - salto;
        });
        ligacoes.alpha = calmo ? 1 : Math.min(1, pulo / 500);
      });

      observador = new ResizeObserver(() => {
        if (!alvo.clientWidth) return;
        app.renderer.resize(alvo.clientWidth, ALTURA);
        redesenhar.current(false);
      });
      observador.observe(alvo);
      aoMudarTema = () => redesenhar.current(false);
      escuro.addEventListener('change', aoMudarTema);
    }
    montar();

    return () => {
      desmontado = true;
      redesenhar.current = () => {};
      observador?.disconnect();
      if (aoMudarTema) escuro.removeEventListener('change', aoMudarTema);
      if (pronto) app.destroy(true, { children: true });
    };
  }, []);

  useEffect(() => {
    atual.current = dias;
    redesenhar.current(true);
  }, [dias]);

  return <div ref={caixa} style={{ height: ALTURA }} aria-hidden="true" />;
}
