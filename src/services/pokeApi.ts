import { Pokemon } from '../types/pokemon';

const URL_BASE = 'https://pokeapi.co/api/v2/pokemon';

// Busca um Pokémon na PokéAPI e devolve apenas os dados que o jogo usa.
export async function buscarPokemon(nome: string): Promise<Pokemon> {
  const resposta = await fetch(`${URL_BASE}/${nome}`);

  // O fetch não gera erro sozinho em respostas como 404, por isso verificamos aqui.
  if (!resposta.ok) {
    throw new Error('Não foi possível buscar o Pokémon.');
  }

  const dados = await resposta.json();

  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.sprites.other['official-artwork'].front_default,
    tipos: dados.types.map((item: { type: { name: string } }) => item.type.name),
    // A API informa a altura em decímetros e o peso em hectogramas.
    altura: dados.height / 10,
    peso: dados.weight / 10,
  };
}
