import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    paddingTop: 50 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingBottom: 15, 
    borderBottomWidth: 1, 
    borderColor: '#f5f5f5' 
  },
  botaoVoltar: { 
    paddingRight: 15 
  },
  setaVoltar: { 
    fontSize: 26, 
    color: '#000', 
    fontWeight: 'bold' 
  },
  tituloHeader: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#1a1d20' 
  },
  formulario: { 
    padding: 20, 
    paddingBottom: 60 
  },
  botaoSalvar: { 
    backgroundColor: '#1a1d20', 
    borderRadius: 8, 
    paddingVertical: 14, 
    alignItems: 'center', 
    marginTop: 10 
  },
  textoBotao: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '600' 
  }
});