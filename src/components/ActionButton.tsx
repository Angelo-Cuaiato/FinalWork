import { Button } from 'react-native-paper';
import { estilos } from '../styles/componentes';

interface Props {
  texto: string;
  cor: string;
  aoPressionar: () => void;
}

// Botão de uma ação do jogador.
export function ActionButton({ texto, cor, aoPressionar }: Props) {
  return (
    <Button
      mode="contained"
      buttonColor={cor}
      textColor="#FFFFFF"
      style={estilos.botao}
      labelStyle={estilos.botaoTexto}
      onPress={aoPressionar}
    >
      {texto}
    </Button>
  );
}
