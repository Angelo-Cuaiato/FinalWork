import { View } from 'react-native';
import { Text } from 'react-native-paper';
import { estilos } from '../styles/componentes';

// Barra vermelha do topo, parecida com a Pokédex.
export function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <View style={estilos.lente} />
      <Text style={estilos.cabecalhoTitulo}>Pokégotchi</Text>
    </View>
  );
}
