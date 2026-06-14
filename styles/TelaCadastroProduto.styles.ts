import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    flex: 1,
    padding: 24, 
    paddingTop: 60 
  },
  titulo: { 
    fontSize: 22, 
    fontWeight: '700', 
    marginBottom: 20 
  },
  label: { 
    fontSize: 14, 
    fontWeight: '600', 
    marginBottom: 6 
  },
  input: { 
    borderWidth: 1, 
    borderRadius: 8, 
    padding: 12, 
    marginBottom: 20, 
    fontSize: 15 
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
    borderWidth: 1 
  },
  textoCat: { 
    fontSize: 13, 
    fontWeight: '600' 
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
    fontSize: 14, 
    fontWeight: '600', 
    textDecorationLine: 'underline' 
  }
});