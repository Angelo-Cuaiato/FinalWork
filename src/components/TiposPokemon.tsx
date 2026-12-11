import { View } from 'react-native';
import { Text } from 'react-native-paper';
import { estilos } from '../styles/componentes';
import { corDoTipo, nomeDoTipo } from '../utils/texto';

interface Props {
  tipos: string[];
}

// Etiquetas coloridas com os tipos do Pokémon.
export function TiposPokemon({ tipos }: Props) {
  return (
    <View style={estilos.tipos}>
      {tipos.map((tipo) => (
        <View key={tipo} style={[estilos.tipo, { backgroundColor: corDoTipo(tipo) }]}>
          <Text style={estilos.tipoTexto}>{nomeDoTipo(tipo)}</Text>
        </View>
      ))}
    </View>
  );
}
