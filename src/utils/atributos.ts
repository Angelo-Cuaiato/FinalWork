import { Atributos } from '../types/pokemon';

// Mantém o valor sempre entre 0 e 100.
function limitar(valor: number) {
  return Math.max(0, Math.min(100, valor));
}

// Soma um efeito (de uma ação ou da passagem do tempo) aos atributos atuais.
export function aplicarEfeito(atual: Atributos, efeito: Atributos): Atributos {
  return {
    fome: limitar(atual.fome + efeito.fome),
    felicidade: limitar(atual.felicidade + efeito.felicidade),
    energia: limitar(atual.energia + efeito.energia),
    higiene: limitar(atual.higiene + efeito.higiene),
  };
}

// Escolhe a mensagem de estado. O primeiro problema encontrado tem prioridade.
export function mensagemDeEstado(atributos: Atributos) {
  if (atributos.fome >= 70) return '🍎 Estou com fome!';
  if (atributos.energia <= 30) return '😴 Estou cansado.';
  if (atributos.higiene <= 30) return '🛁 Preciso de um banho.';
  if (atributos.felicidade <= 30) return '😢 Estou triste.';
  return '😄 Estou ótimo!';
}
