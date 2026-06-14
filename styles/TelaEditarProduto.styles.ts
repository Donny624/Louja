import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop: 50 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingBottom: 15, 
    borderBottomWidth: 1
  },
  botaoVoltar: { 
    paddingRight: 15 
  },
  setaVoltar: { 
    fontSize: 26, 
    fontWeight: 'bold' 
  },
  tituloHeader: { 
    fontSize: 18, 
    fontWeight: '700' 
  },
  formulario: { 
    padding: 20, 
    paddingBottom: 60 
  },
  botaoSalvar: { 
    borderRadius: 8, 
    paddingVertical: 14, 
    alignItems: 'center', 
    marginTop: 10 
  },
  textoBotao: { 
    fontSize: 16, 
    fontWeight: '600' 
  }
});