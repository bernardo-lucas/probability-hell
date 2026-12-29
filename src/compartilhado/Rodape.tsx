import { useState } from 'react';
import { flushSync } from 'react-dom';
import { normalizarSemente } from '../nucleo/semente.ts';
import type { EstadoFluxo } from './fluxo.ts';
import type { useSemente } from './useSemente.ts';

const textos: Record<EstadoFluxo, string> = {
  conectando: 'Conectando ao fluxo de edições…',
  coletando: 'Coletando edições ao vivo',
  cheia: 'Coleta em pausa, reserva cheia',
  pausado: 'Coleta em pausa',
  erro: 'Sem conexão com o fluxo. Tentando de novo…',
};

interface Props {
  semente: ReturnType<typeof useSemente>;
  estado: EstadoFluxo;
}

export function Rodape({ semente: s, estado }: Props) {
  const [aberto, setAberto] = useState(false);
  return (
    <footer>
      {estado === 'erro' && <p className="erro" role="alert">⚠ {textos.erro}</p>}
      <p>
        Semente <b>{s.semente || (s.gerando ? '…' : 'aleatória')}</b> ·{' '}
        <button className="link" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
          {aberto ? 'fechar' : 'trocar'}
        </button>
      </p>
      {aberto && (
        <div className="semente">
          <label htmlFor="semente">De 1 a 8 letras ou números</label>
          <div>
            <input
              id="semente"
              value={s.semente}
              placeholder={s.gerando ? 'sorteando…' : 'aleatória'}
              // Saiu do campo sem escrever nada: sorteia uma.
              onBlur={() => !s.semente && s.sortearOutra()}
              onChange={(e) => {
                const campo = e.target;
                const cursor = normalizarSemente(campo.value.slice(0, campo.selectionStart ?? 0)).length;
                // Atualiza já e devolve o cursor para onde a pessoa estava digitando.
                flushSync(() => s.escrever(campo.value));
                campo.setSelectionRange(cursor, cursor);
              }}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
            />
            <button onClick={s.sortearOutra} disabled={s.gerando}>Sortear outra</button>
          </div>
          <p>
            Cada jogada mistura a semente, o seu toque e edições feitas agora na Wikipédia e em
            projetos irmãos. {textos[estado]}.
          </p>
        </div>
      )}
    </footer>
  );
}
