import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const larguraProduto = (width - 45) / 2;

export default StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: 50 
  },
  headerInterno: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingBottom: 15, 
    borderBottomWidth: 1, 
    marginBottom: 15 
  },
  botaoVoltar: { 
    paddingRight: 15 
  },
  setaVoltar: { 
    fontSize: 26, 
    fontWeight: 'bold' 
  },
  tituloCategoria: { 
    fontSize: 18, 
    fontWeight: '700', 
    flex: 1 
  },
  gradeContainer: { 
    paddingHorizontal: 16, 
    paddingBottom: 100 
  },
  linhaProdutos: { 
    justifyContent: 'space-between' 
  },
  produtoCard: { 
    width: larguraProduto, 
    marginBottom: 25,
    borderRadius: 12,
    padding: 8
  },
  produtoImagemContainer: { 
    width: '100%', 
    height: 240, 
    borderRadius: 12, 
    overflow: 'hidden', 
    marginBottom: 8, 
    position: 'relative' 
  },
  produtoImagem: { 
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover' 
  },
  containerAcoesAdmin: { 
    position: 'absolute', 
    top: 8, 
    right: 8, 
    flexDirection: 'row', 
    gap: 6,
    zIndex: 999,
    elevation: 10 
  },
  botaoAcaoAdmin: {
    width: 32, 
    height: 32, 
    borderRadius: 16,
    justifyContent: 'center', 
    alignItems: 'center',
    shadowColor: '#000', 
    shadowOpacity: 0.2, 
    shadowRadius: 3,
    elevation: 5
  },
  produtoNome: { 
    fontSize: 14, 
    fontWeight: '400', 
    marginBottom: 4 
  },
  produtoPreco: { 
    fontSize: 15, 
    fontWeight: '700' 
  }
});