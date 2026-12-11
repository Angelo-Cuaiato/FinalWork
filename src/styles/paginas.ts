import { StyleSheet } from 'react-native';
import { cores } from './tema';

// Estilos das páginas.
export const estilos = StyleSheet.create({
  pagina: {
    flex: 1,
    backgroundColor: cores.vermelho, // aparece atrás da barra de status
  },
  rolagem: {
    backgroundColor: cores.fundo,
  },
  conteudo: {
    padding: 16,
    paddingBottom: 48, // espaço para a barra inferior do celular
    gap: 14,
    // Em telas largas (web/tablet) o conteúdo fica centralizado.
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: cores.texto,
    textAlign: 'center',
  },
  centro: {
    paddingVertical: 60,
    gap: 16,
    alignItems: 'center',
  },
  texto: {
    fontSize: 16,
    color: cores.textoSuave,
    textAlign: 'center',
  },
  cartao: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  acoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  dialogo: {
    backgroundColor: cores.branco,
  },
  dialogoImagem: {
    width: 180,
    height: 180,
    alignSelf: 'center',
  },
});
