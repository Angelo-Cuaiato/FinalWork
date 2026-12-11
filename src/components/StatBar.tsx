import { View } from 'react-native';
import { ProgressBar, Text } from 'react-native-paper';
import { estilos } from '../styles/componentes';

interface Props {
  rotulo: string;
  valor: number;
  maximo: number;
  cor: string;
}

// Barra de progresso usada nos atributos e na experiência.
export function StatBar({ rotulo, valor, maximo, cor }: Props) {
  return (
    <View>
      <View style={estilos.linha}>
        <Text style={estilos.rotulo}>{rotulo}</Text>
        <Text style={estilos.numero}>
          {valor}/{maximo}
        </Text>
      </View>
      {/* A ProgressBar do Paper recebe um valor entre 0 e 1 */}
      <ProgressBar progress={valor / maximo} color={cor} style={estilos.barra} />
    </View>
  );
}
