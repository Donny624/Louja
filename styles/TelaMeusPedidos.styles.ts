import { StyleSheet } from 'react-native';


export default StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 24, 
    paddingTop: 60
   },
  card: { 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 10 
  },
  modalView: { 
    flex: 1, 
    padding: 40 
  },
  itemRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingVertical: 10 
  },
  titulo: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  botaoVoltar: { 
    marginTop: 20, 
    alignItems: 'center' 
  }
});