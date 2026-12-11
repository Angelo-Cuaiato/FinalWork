// Dados do Pokémon que vêm da PokéAPI (só o que o jogo usa).
export interface Pokemon {
  id: number; // número da Pokédex
  nome: string;
  imagem: string;
  tipos: string[];
  altura: number; // em metros
  peso: number; // em quilos
}

// Atributos do Pokémon, sempre entre 0 e 100.
export interface Atributos {
  fome: number;
  felicidade: number;
  energia: number;
  higiene: number;
}

// Próxima evolução de um Pokémon e o nível necessário para ela.
export interface Evolucao {
  nome: string;
  nivel: number;
}
