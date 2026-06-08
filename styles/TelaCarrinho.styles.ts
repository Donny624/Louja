import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    paddingTop: 50 
  },
  titulo: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#1a1d20', 
    paddingHorizontal: 20, 
    marginBottom: 15 
  },
  lista: { 
    paddingHorizontal: 20, 
    paddingBottom: 120 
  },
  cardItem: { 
    flexDirection: 'row', 
    backgroundColor: '#f8f9fa', 
    borderRadius: 12, 
    padding: 12, 
    marginBottom: 12, 
    alignItems: 'center' 
  },
  imagemProduto: { 
    width: 70, 
    height: 85, 
    borderRadius: 8, 
    backgroundColor: '#eee' 
  },
  infoProduto: { 
    flex: 1, 
    marginLeft: 15, 
    justifyContent: 'center' 
  },
  nomeProduto: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#1a1d20' 
  },
  precoProduto: { 
    fontSize: 14, 
    color: '#777', 
    marginTop: 3, 
    marginBottom: 8 
  },
  seletorQuantidade: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12 
  },
  botaoQtd: { 
    width: 28, 
    height: 28, 
    borderRadius: 14, 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#eaeaea', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  textoBotaoQtd: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#1a1d20' 
  },
  numeroQtd: { 
    fontSize: 14, 
    fontWeight: '700', 
    color: '#1a1d20' 
  },
  rodape: { 
    position: 'absolute', 
    bottom: 100, 
    left: 0, 
    right: 0, 
    backgroundColor: '#fff', 
    paddingHorizontal: 20, 
    paddingVertical: 15, 
    borderTopWidth: 1, 
    borderColor: '#eee' 
  },
  linhaTotal: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 15 
  },
  textoTotal: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#777' 
  },
  valorTotal: { 
    fontSize: 22, 
    fontWeight: '800', 
    color: '#1a1d20' 
  },
  containerVazio: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    paddingHorizontal: 40 
  },
  emojiVazio: { 
    fontSize: 50, 
    marginBottom: 15 
  },
  textoVazio: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#1a1d20', 
    marginBottom: 5 
  },
  subtextoVazio: { 
    fontSize: 14, 
    color: '#777', 
    textAlign: 'center' 
  }
});