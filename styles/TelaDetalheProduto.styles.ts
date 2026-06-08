import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  headerNav: { 
    height: 50, 
    justifyContent: 'center', 
    paddingHorizontal: 20, 
    backgroundColor: '#fff', 
    borderBottomWidth: 1, 
    borderColor: '#eee', 
    zIndex: 10 
  },
  botaoVoltar: { 
    paddingVertical: 5 
  },
  textoBotaoVoltar: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#1a1d20' 
  },
  scrollContent: { 
    paddingBottom: 100 
  },
  containerImagem: { 
    width: '100%', 
    height: 450, 
    backgroundColor: '#f5f5f5' 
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
    color: '#1a1d20', 
    lineHeight: 28, 
    marginBottom: 8 
  },
  preco: { 
    fontSize: 20, 
    fontWeight: '800', 
    color: '#1a1d20', 
    marginBottom: 25 
  },
  subtitulo: { 
    fontSize: 14, 
    fontWeight: '700', 
    color: '#1a1d20', 
    textTransform: 'uppercase', 
    letterSpacing: 1, 
    marginBottom: 10, 
    marginTop: 5 
  },
  descricao: { 
    fontSize: 14, 
    color: '#666', 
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
    borderColor: '#ddd', 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#fff' 
  },
  botaoTamanhoAtivo: { 
    backgroundColor: '#1a1d20', 
    borderColor: '#1a1d20' 
  },
  textoTamanho: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#1a1d20' 
  },
  textoTamanhoAtivo: { 
    color: '#fff' 
  },
  containerBotaoFixo: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    backgroundColor: '#fff', 
    padding: 20, 
    borderTopWidth: 1, 
    borderColor: '#eee' 
  },
  botaoComprar: { 
    backgroundColor: '#1a1d20', 
    borderRadius: 12, 
    height: 54, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    shadowOffset: { width: 0, height: 2 } 
  },
  botaoComprarAdicionado: { 
    backgroundColor: '#28a745' 
  },
  textoBotaoComprar: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '700' 
  }
});