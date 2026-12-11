import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { JogoPage } from './src/pages/JogoPage';
import { SelecaoPage } from './src/pages/SelecaoPage';
import { tema } from './src/styles/tema';
import { Pokemon } from './src/types/pokemon';

export default function App() {
  // Guarda o Pokémon escolhido. Enquanto for null, mostramos a tela de seleção.
  const [inicial, setInicial] = useState<Pokemon | null>(null);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={tema}>
        <StatusBar style="light" />
        {inicial === null ? (
          <SelecaoPage aoEscolher={setInicial} />
        ) : (
          <JogoPage inicial={inicial} />
        )}
      </PaperProvider>
    </SafeAreaProvider>
  );
}
