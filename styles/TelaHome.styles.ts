import { StyleSheet, Platform, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const larguraProduto = (width - 45) / 2;

export const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: Platform.OS === 'android' ? 40 : 0 
  },
  header: { 
    paddingHorizontal: 20, 
    paddingVertical: 12 
  },
  logo: { 
    fontSize: 24, 
    fontWeight: '900', 
    letterSpacing: 3 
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
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
  },
  categoriaBotaoAtivo: { 
    borderWidth: 0 
  },
  categoriaTexto: { 
    fontSize: 14, 
    fontWeight: '500' 
  },
  categoriaTextoAtivo: { 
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
    marginLeft: 16, 
    marginBottom: 15 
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
    elevation: 3,
    position: 'absolute',
    top: 5,
    right: 5
  },
  produtoNome: { 
    fontSize: 14, 
    marginBottom: 4 
  },
  produtoPreco: { 
    fontSize: 15, 
    fontWeight: '700' 
  }
});

export default styles;