import { StyleSheet } from 'react-native';
import { cores } from './tema';

// Estilos dos componentes reutilizáveis.
export const estilos = StyleSheet.create({
  // Cabecalho
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: cores.vermelho,
    borderBottomWidth: 5,
    borderBottomColor: cores.vermelhoEscuro,
  },
  lente: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 4,
    borderColor: cores.branco,
    backgroundColor: cores.azulClaro,
  },
  cabecalhoTitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: cores.branco,
  },

  // TiposPokemon
  tipo: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 12,
  },
  tipoTexto: {
    color: cores.branco,
    fontSize: 13,
    fontWeight: 'bold',
  },
  tipos: {
    flexDirection: 'row',
    gap: 6,
  },

  // PokemonCard
  card: {
    backgroundColor: cores.branco,
    borderLeftWidth: 8,
  },
  cardConteudo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  cardImagem: {
    width: 100,
    height: 100,
  },
  cardInfo: {
    flex: 1,
    gap: 4,
  },
  numero: {
    fontSize: 13,
    color: cores.textoSuave,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: cores.texto,
  },

  // PokemonPainel
  painel: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    borderWidth: 4,
    overflow: 'hidden',
  },
  painelTela: {
    alignItems: 'center',
    padding: 12,
    gap: 8,
  },
  painelImagem: {
    width: 150,
    height: 150,
  },
  balao: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  balaoTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: cores.texto,
  },
  painelInfo: {
    padding: 14,
    gap: 8,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nivel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.azul,
  },

  // StatBar
  rotulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: cores.texto,
  },
  barra: {
    height: 12,
    borderRadius: 6,
    marginTop: 4,
    backgroundColor: cores.trilho,
  },

  // ActionButton
  botao: {
    flexGrow: 1,
    flexBasis: '45%',
    borderRadius: 14,
  },
  botaoTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingVertical: 4,
  },
});
