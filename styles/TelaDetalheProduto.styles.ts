import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1 },
  headerNav: { 
    height: 50, 
    justifyContent: 'center', 
    paddingHorizontal: 20, 
    borderBottomWidth: 1, 
    zIndex: 10 
  },
  botaoVoltar: { 
    paddingVertical: 5 
  },
  textoBotaoVoltar: { 
    fontSize: 16, 
    fontWeight: '600' 
  },
  scrollContent: { 
    paddingBottom: 120 
  },
  containerImagem: { 
    width: '100%', 
    height: 450 
  },
  imagem: { 
    width: '100%', 
    height: '100%' 
  },
  blocoInfo: { 
    padding: 20 
  },
  nome: { 
    fontSize: 22, 
    fontWeight: '700', 
    lineHeight: 28, 
    marginBottom: 8 
  },
  preco: { 
    fontSize: 20, 
    fontWeight: '800', 
    marginBottom: 25 
  },
  subtitulo: { 
    fontSize: 14, 
    fontWeight: '700', 
    textTransform: 'uppercase', 
    letterSpacing: 1, 
    marginBottom: 10, 
    marginTop: 5 
  },
  descricao: { 
    fontSize: 14, 
    lineHeight: 22, 
    marginBottom: 25 
  },
  gradeTamanhos: { 
    flexDirection: 'row', 
    gap: 12, 
    marginBottom: 20 
  },
  botaoTamanho: { 
    width: 46, 
    height: 46, 
    borderRadius: 8, 
    borderWidth: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  textoTamanho: { 
    fontSize: 14, 
    fontWeight: '600' 
  },
  containerBotaoFixo: { 
    position: 'absolute', 
    bottom: 0, left: 0, 
    right: 0, 
    padding: 20, 
    borderTopWidth: 1 
  },
  botaoComprar: { 
    borderRadius: 12, 
    height: 54, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 2, 
    shadowOpacity: 0.1, 
    shadowRadius: 4 
  },
  botaoComprarAdicionado: { 
    backgroundColor: '#28a745' 
  },
  textoBotaoComprar: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '700' }
});