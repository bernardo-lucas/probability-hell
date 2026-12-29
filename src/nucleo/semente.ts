import type { FonteDeSorteio } from './gerador.ts';

export const TAMANHO_DA_SEMENTE = 8;
export const SIMBOLOS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/** Deixa só letras maiúsculas sem acento e números, no máximo 8. */
export function normalizarSemente(texto: string): string {
  return texto
    .normalize('NFD') // separa o acento da letra
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, TAMANHO_DA_SEMENTE);
}

export function sortearSemente(fonte: FonteDeSorteio): string {
  return Array.from({ length: TAMANHO_DA_SEMENTE }, () => SIMBOLOS[fonte.inteiro(SIMBOLOS.length)]).join('');
}
