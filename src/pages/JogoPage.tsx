import { useEffect, useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { Button, Dialog, Portal, Snackbar, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActionButton } from '../components/ActionButton';
import { Cabecalho } from '../components/Cabecalho';
import { PokemonPainel } from '../components/PokemonPainel';
import { StatBar } from '../components/StatBar';
import {
  ACOES,
  ATRIBUTOS_INICIAIS,
  EFEITO_TEMPO,
  ENERGIA_MINIMA,
  EXP_POR_NIVEL,
  INTERVALO_TEMPO,
  NIVEL_INICIAL,
  NomeAcao,
} from '../data/jogo';
import { EVOLUCOES } from '../data/pokemons';
import { buscarPokemon } from '../services/pokeApi';
import { estilos } from '../styles/paginas';
import { cores } from '../styles/tema';
import { Pokemon } from '../types/pokemon';
import { aplicarEfeito, mensagemDeEstado } from '../utils/atributos';
import { formatarNome } from '../utils/texto';

interface Props {
  inicial: Pokemon;
}

export function JogoPage({ inicial }: Props) {
  const [pokemon, setPokemon] = useState(inicial); // muda quando ele evolui
  const [atributos, setAtributos] = useState(ATRIBUTOS_INICIAIS);
  const [nivel, setNivel] = useState(NIVEL_INICIAL);
  const [experiencia, setExperiencia] = useState(0);
  const [aviso, setAviso] = useState(''); // aviso rápido no rodapé
  const [evolucao, setEvolucao] = useState(''); // texto da janela de evolução

  // PASSAGEM DO TEMPO
  // Cria um intervalo que altera os atributos automaticamente.
  // Usamos "atual => ..." para sempre partir do valor mais recente do estado.
  // O return é a limpeza: para o intervalo quando a tela é fechada.
  useEffect(() => {
    const intervalo = setInterval(() => {
      setAtributos((atual) => aplicarEfeito(atual, EFEITO_TEMPO));
    }, INTERVALO_TEMPO);

    return () => clearInterval(intervalo);
  }, []);

  // EVOLUÇÃO
  // Roda quando o nível ou o Pokémon mudam e verifica se já é hora de evoluir.
  useEffect(() => {
    const proxima = EVOLUCOES[pokemon.nome];
    if (!proxima || nivel < proxima.nivel) return;

    // Se o efeito rodar de novo antes da API responder, a resposta antiga é ignorada.
    let cancelado = false;

    buscarPokemon(proxima.nome)
      .then((novo) => {
        if (cancelado) return;
        setEvolucao(`${formatarNome(pokemon.nome)} evoluiu para ${formatarNome(novo.nome)}!`);
        setPokemon(novo);
      })
      .catch(() => {
        // Sem internet: tentará evoluir novamente no próximo nível.
        if (!cancelado) setAviso('Não foi possível evoluir. Verifique sua internet.');
      });

    return () => {
      cancelado = true;
    };
  }, [nivel, pokemon]);

  // EXPERIÊNCIA E NÍVEL
  // Ao juntar EXP_POR_NIVEL pontos, sobe de nível e guarda a experiência que sobrou.
  function ganharExperiencia(quantidade: number) {
    const total = experiencia + quantidade;

    if (total >= EXP_POR_NIVEL) {
      setNivel(nivel + 1);
      setExperiencia(total - EXP_POR_NIVEL);
      setAviso(`⭐ ${formatarNome(pokemon.nome)} subiu para o nível ${nivel + 1}!`);
    } else {
      setExperiencia(total);
    }
  }

  // AÇÕES
  // Aplica nos atributos o efeito da ação escolhida.
  function realizarAcao(nome: NomeAcao) {
    // Pokémon sem energia não pode brincar nem treinar.
    const gastaEnergia = nome === 'brincar' || nome === 'treinar';
    if (gastaEnergia && atributos.energia < ENERGIA_MINIMA) {
      setAviso('Seu Pokémon está cansado demais. Coloque-o para dormir!');
      return;
    }

    const acao = ACOES[nome];
    setAtributos((atual) => aplicarEfeito(atual, acao.efeito));
    ganharExperiencia(acao.exp);
  }

  return (
    <SafeAreaView style={estilos.pagina} edges={['top']}>
      <Cabecalho />
      <ScrollView style={[estilos.pagina, estilos.rolagem]} contentContainerStyle={estilos.conteudo}>
        <PokemonPainel
          pokemon={pokemon}
          nivel={nivel}
          experiencia={experiencia}
          mensagem={mensagemDeEstado(atributos)}
        />

        <View style={estilos.cartao}>
          <StatBar rotulo="Fome" valor={atributos.fome} maximo={100} cor={cores.fome} />
          <StatBar rotulo="Felicidade" valor={atributos.felicidade} maximo={100} cor={cores.felicidade} />
          <StatBar rotulo="Energia" valor={atributos.energia} maximo={100} cor={cores.energia} />
          <StatBar rotulo="Higiene" valor={atributos.higiene} maximo={100} cor={cores.higiene} />
        </View>

        <View style={estilos.acoes}>
          <ActionButton texto="🍎 Alimentar" cor={cores.alimentar} aoPressionar={() => realizarAcao('alimentar')} />
          <ActionButton texto="🎾 Brincar" cor={cores.brincar} aoPressionar={() => realizarAcao('brincar')} />
          <ActionButton texto="😴 Dormir" cor={cores.dormir} aoPressionar={() => realizarAcao('dormir')} />
          <ActionButton texto="🛁 Limpar" cor={cores.limpar} aoPressionar={() => realizarAcao('limpar')} />
          <ActionButton texto="💪 Treinar" cor={cores.treinar} aoPressionar={() => realizarAcao('treinar')} />
        </View>
      </ScrollView>

      {/* Aviso rápido: subiu de nível, está cansado... */}
      <Snackbar visible={aviso !== ''} onDismiss={() => setAviso('')} duration={2500}>
        {aviso}
      </Snackbar>

      {/* Janela que aparece quando o Pokémon evolui */}
      <Portal>
        <Dialog visible={evolucao !== ''} onDismiss={() => setEvolucao('')} style={estilos.dialogo}>
          <Dialog.Title>✨ Parabéns!</Dialog.Title>
          <Dialog.Content>
            <Image source={{ uri: pokemon.imagem }} style={estilos.dialogoImagem} />
            <Text style={estilos.texto}>{evolucao}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setEvolucao('')}>Continuar</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}
