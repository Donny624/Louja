import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    paddingTop: 60, 
    paddingHorizontal: 20 
  },
  titulo: { 
    fontSize: 26, 
    fontWeight: '900', 
    color: '#000', 
    marginBottom: 25, 
    letterSpacing: 0.5 
  },
  lista: { 
    paddingBottom: 100 
  },
  linhaItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 18, 
    borderBottomWidth: 1, 
    borderColor: '#f5f5f5' 
  },
  textoItem: { 
    fontSize: 16, 
    color: '#333', 
    fontWeight: '500' 
  },
  setinha: { 
    fontSize: 22, 
    color: '#ccc', 
    fontWeight: '300' 
  }
});