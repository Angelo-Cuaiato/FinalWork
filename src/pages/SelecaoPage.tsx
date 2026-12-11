import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { ActivityIndicator, Button, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Cabecalho } from '../components/Cabecalho';
import { PokemonCard } from '../components/PokemonCard';
import { INICIAIS } from '../data/pokemons';
import { buscarPokemon } from '../services/pokeApi';
import { estilos } from '../styles/paginas';
import { Pokemon } from '../types/pokemon';

interface Props {
  aoEscolher: (pokemon: Pokemon) => void;
}

export function SelecaoPage({ aoEscolher }: Props) {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [erro, setErro] = useState(false);

  // Busca todos os iniciais ao mesmo tempo na PokéAPI.
  async function carregar() {
    setErro(false);
    try {
      setPokemons(await Promise.all(INICIAIS.map(buscarPokemon)));
    } catch {
      setErro(true);
    }
  }

  // O array vazio faz a busca acontecer uma única vez, quando a tela abre.
  useEffect(() => {
    carregar();
  }, []);

  return (
    <SafeAreaView style={estilos.pagina} edges={['top']}>
      <Cabecalho />
      <ScrollView style={[estilos.pagina, estilos.rolagem]} contentContainerStyle={estilos.conteudo}>
        <Text style={estilos.titulo}>Escolha seu Pokémon inicial!</Text>

        {erro && (
          <View style={estilos.centro}>
            <Text style={estilos.texto}>
              Não foi possível carregar os Pokémon. Verifique sua internet.
            </Text>
            <Button mode="contained" onPress={carregar}>
              Tentar novamente
            </Button>
          </View>
        )}

        {!erro && pokemons.length === 0 && (
          <View style={estilos.centro}>
            <ActivityIndicator size="large" />
            <Text style={estilos.texto}>Carregando...</Text>
          </View>
        )}

        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            aoPressionar={() => aoEscolher(pokemon)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
