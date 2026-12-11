import { Atributos } from '../types/pokemon';

// Regras do jogo. Altere estes valores para deixá-lo mais fácil ou mais difícil.

export const NIVEL_INICIAL = 5;
export const EXP_POR_NIVEL = 100;

// De quanto em quanto tempo os atributos mudam sozinhos (em milissegundos).
export const INTERVALO_TEMPO = 5000;

// Energia mínima para brincar ou treinar.
export const ENERGIA_MINIMA = 15;

export const ATRIBUTOS_INICIAIS: Atributos = {
  fome: 30,
  felicidade: 70,
  energia: 80,
  higiene: 80,
};

// Quanto cada atributo muda a cada intervalo de tempo.
export const EFEITO_TEMPO: Atributos = { fome: 2, felicidade: -2, energia: -1, higiene: -1 };

// Quanto cada ação soma (ou subtrai) de cada atributo e quanta experiência ela dá.
export const ACOES = {
  alimentar: { efeito: { fome: -25, felicidade: 0, energia: 0, higiene: 0 }, exp: 0 },
  brincar: { efeito: { fome: 5, felicidade: 20, energia: -10, higiene: -5 }, exp: 20 },
  dormir: { efeito: { fome: 5, felicidade: 0, energia: 30, higiene: 0 }, exp: 0 },
  limpar: { efeito: { fome: 0, felicidade: 0, energia: 0, higiene: 30 }, exp: 0 },
  treinar: { efeito: { fome: 10, felicidade: 0, energia: -15, higiene: -5 }, exp: 50 },
};

// 'alimentar' | 'brincar' | 'dormir' | 'limpar' | 'treinar'
export type NomeAcao = keyof typeof ACOES;
