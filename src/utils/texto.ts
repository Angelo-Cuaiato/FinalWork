import { TIPOS } from '../data/pokemons';

// "bulbasaur" -> "Bulbasaur"
export function formatarNome(nome: string) {
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

// 1 -> "Nº 001"
export function formatarNumero(id: number) {
  return 'Nº ' + String(id).padStart(3, '0');
}

export function nomeDoTipo(tipo: string) {
  return TIPOS[tipo]?.nome ?? formatarNome(tipo);
}

// Se o tipo não estiver cadastrado, usa cinza.
export function corDoTipo(tipo: string) {
  return TIPOS[tipo]?.cor ?? '#777777';
}
