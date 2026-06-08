import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    backgroundColor: '#fff', 
    padding: 24, 
    paddingTop: 60 
  },
  titulo: { 
    fontSize: 22, 
    fontWeight: '700', 
    color: '#1a1d20', 
    marginBottom: 4 
  },
  label: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#1a1d20', 
    marginBottom: 6 
  },
  input: { 
    backgroundColor: '#f8f9fa', 
    borderWidth: 1, 
    borderColor: '#eaeaea', 
    borderRadius: 8, 
    padding: 12, 
    marginBottom: 20, 
    fontSize: 15, 
    color: '#000' 
  },
  inputGrande: { 
    height: 80, 
    textAlignVertical: 'top' 
  },
  gradeCategorias: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8, 
    marginBottom: 30 
  },
  botaoCat: { 
    paddingHorizontal: 14, 
    paddingVertical: 8, 
    borderRadius: 16, 
    backgroundColor: '#f0f0f0', 
    borderWidth: 1, 
    borderColor: '#f0f0f0' 
  },
  botaoCatAtivo: { 
    backgroundColor: '#1a1d20', 
    borderColor: '#1a1d20' 
  },
  textoCat: { 
    fontSize: 13, 
    fontWeight: '600', 
    color: '#555' 
  },
  textoCatAtivo: { 
    color: '#fff' 
  },
  botoesContainer: { 
    gap: 15, 
    marginTop: 10 
  },
  botaoVoltar: { 
    alignItems: 'center', 
    paddingVertical: 10 
  },
  textoVoltar: { 
    color: '#666', 
    fontSize: 14, 
    fontWeight: '600', 
    textDecorationLine: 'underline' 
  }
});