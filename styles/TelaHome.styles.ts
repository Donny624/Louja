import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const larguraProduto = (width - 45) / 2;

export const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 
  },
  header: { 
    paddingHorizontal: 20, 
    paddingVertical: 12, 
    backgroundColor: '#fff' 
  },
  logo: { 
    fontSize: 24, 
    fontWeight: '900', 
    letterSpacing: 3, 
    color: '#000' 
  },
  categoriasContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    marginBottom: 20,
    marginTop: 10,
  },
  categoriaBotao: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 25,
    backgroundColor: '#fff',
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  categoriaBotaoAtivo: { 
    backgroundColor: '#1a1d20', 
    borderColor: '#1a1d20' 
  },
  categoriaTexto: { 
    fontSize: 14, 
    color: '#444', 
    fontWeight: '500' 
  },
  categoriaTextoAtivo: { 
    color: '#fff', 
    fontWeight: '600' 
  },
  containerCarrossel: { 
    paddingVertical: 10, 
    marginBottom: 5, 
    height: 180, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  cardBanner: { 
    flex: 1, 
    borderRadius: 16, 
    overflow: 'hidden', 
    backgroundColor: '#eee', 
    marginHorizontal: 5 
  },
  imagemBanner: { 
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover' 
  },
  mascaraBanner: { 
    ...StyleSheet.absoluteFill, 
    backgroundColor: 'rgba(0,0,0,0.2)', 
    justifyContent: 'flex-end', 
    padding: 18 
  },
  tituloBanner: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: '800' 
  },
  secaoTitulo: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: '#1a1d20', 
    marginLeft: 16, 
    marginBottom: 15 
  },
  produtoCard: { 
    width: larguraProduto, 
    marginBottom: 25 
  },
  produtoImagemContainer: { 
    width: '100%', 
    height: 240, 
    borderRadius: 12, 
    backgroundColor: '#f5f5f5', 
    overflow: 'hidden', 
    marginBottom: 8 
  },
  produtoImagem: { 
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover' 
  },
  botaoAcaoAdmin: { 
    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 3 
  },
  produtoNome: { 
    fontSize: 14, 
    color: '#333', 
    marginBottom: 4 
  },
  produtoPreco: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: '#000' 
  }
});

export default styles;