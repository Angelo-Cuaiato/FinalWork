import { Image, View } from 'react-native';
import { Text } from 'react-native-paper';
import { EXP_POR_NIVEL } from '../data/jogo';
import { estilos } from '../styles/componentes';
import { cores } from '../styles/tema';
import { Pokemon } from '../types/pokemon';
import { corDoTipo, formatarNome, formatarNumero } from '../utils/texto';
import { StatBar } from './StatBar';
import { TiposPokemon } from './TiposPokemon';

interface Props {
  pokemon: Pokemon;
  nivel: number;
  experiencia: number;
  mensagem: string;
}

// Painel principal do jogo: imagem, mensagem e informações do Pokémon.
export function PokemonPainel({ pokemon, nivel, experiencia, mensagem }: Props) {
  // O painel usa a cor do tipo principal do Pokémon.
  const cor = corDoTipo(pokemon.tipos[0]);

  return (
    <View style={[estilos.painel, { borderColor: cor }]}>
      {/* '55' no final da cor a deixa transparente, destacando a imagem */}
      <View style={[estilos.painelTela, { backgroundColor: cor + '55' }]}>
        <View style={estilos.balao}>
          <Text style={estilos.balaoTexto}>{mensagem}</Text>
        </View>
        <Image source={{ uri: pokemon.imagem }} style={estilos.painelImagem} />
      </View>

      <View style={estilos.painelInfo}>
        <Text style={estilos.numero}>{formatarNumero(pokemon.id)}</Text>
        <View style={estilos.linha}>
          <Text style={estilos.nome}>{formatarNome(pokemon.nome)}</Text>
          <Text style={estilos.nivel}>Nível {nivel}</Text>
        </View>
        <TiposPokemon tipos={pokemon.tipos} />
        <StatBar rotulo="Experiência" valor={experiencia} maximo={EXP_POR_NIVEL} cor={cores.azul} />
      </View>
    </View>
  );
}
