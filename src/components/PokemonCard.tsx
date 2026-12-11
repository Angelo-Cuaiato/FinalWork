import { Image, View } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { estilos } from '../styles/componentes';
import { Pokemon } from '../types/pokemon';
import { corDoTipo, formatarNome, formatarNumero } from '../utils/texto';
import { TiposPokemon } from './TiposPokemon';

interface Props {
  pokemon: Pokemon;
  aoPressionar: () => void;
}

// Card da tela de seleção.
export function PokemonCard({ pokemon, aoPressionar }: Props) {
  return (
    <Card
      style={[estilos.card, { borderLeftColor: corDoTipo(pokemon.tipos[0]) }]}
      onPress={aoPressionar}
    >
      <Card.Content style={estilos.cardConteudo}>
        <Image source={{ uri: pokemon.imagem }} style={estilos.cardImagem} />
        <View style={estilos.cardInfo}>
          <Text style={estilos.numero}>{formatarNumero(pokemon.id)}</Text>
          <Text style={estilos.nome}>{formatarNome(pokemon.nome)}</Text>
          <TiposPokemon tipos={pokemon.tipos} />
          <Text style={estilos.numero}>
            Altura: {pokemon.altura} m | Peso: {pokemon.peso} kg
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}
