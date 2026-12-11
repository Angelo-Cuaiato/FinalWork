import { MD3LightTheme } from 'react-native-paper';

// Cores usadas em todo o aplicativo, inspiradas na Pokédex.
export const cores = {
  vermelho: '#CC2936',
  vermelhoEscuro: '#8E1B25',
  azul: '#2A5CAA',
  azulClaro: '#6FC3F0',
  fundo: '#FBF3E0',
  branco: '#FFFFFF',
  texto: '#2B2D42',
  textoSuave: '#5C5F73',
  trilho: '#E4E4EA',
  fome: '#D9601A',
  felicidade: '#D6457F',
  energia: '#C99700',
  higiene: '#2A8FC7',
  // Botões de ação
  alimentar: '#C2500F',
  brincar: '#C2356D',
  dormir: '#5B4B9A',
  limpar: '#1F78AB',
  treinar: '#4E7D3A',
};

// Tema do React Native Paper com as nossas cores.
export const tema = {
  ...MD3LightTheme,
  colors: { ...MD3LightTheme.colors, primary: cores.vermelho, background: cores.fundo },
};
