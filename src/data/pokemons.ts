import { Evolucao } from '../types/pokemon';

// Pokémon disponíveis na tela de seleção.
export const INICIAIS = ['bulbasaur', 'charmander', 'squirtle'];

// Para cada Pokémon: em quem ele evolui e em qual nível.
// Quem não está na lista já está na forma final.
export const EVOLUCOES: Record<string, Evolucao | undefined> = {
  bulbasaur: { nome: 'ivysaur', nivel: 16 },
  ivysaur: { nome: 'venusaur', nivel: 32 },
  charmander: { nome: 'charmeleon', nivel: 16 },
  charmeleon: { nome: 'charizard', nivel: 36 },
  squirtle: { nome: 'wartortle', nivel: 16 },
  wartortle: { nome: 'blastoise', nivel: 36 },
};

// Nome em português e cor de cada tipo (a API devolve os tipos em inglês).
export const TIPOS: Record<string, { nome: string; cor: string } | undefined> = {
  grass: { nome: 'Planta', cor: '#4E9A3B' },
  poison: { nome: 'Veneno', cor: '#9141A8' },
  fire: { nome: 'Fogo', cor: '#D9601A' },
  flying: { nome: 'Voador', cor: '#6C7FC4' },
  water: { nome: 'Água', cor: '#3B7DD8' },
};
