import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    paddingHorizontal: 20, 
    paddingTop: 50 
  },
  headerPerfil: { 
    alignItems: 'center', 
    marginBottom: 40 
  },
  avatar: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: '#1a1d20', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 15 
  },
  avatarTexto: { 
    color: '#fff', 
    fontSize: 28, 
    fontWeight: '700' 
  },
  nomeUsuario: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: '#000' 
  },
  emailUsuario: { 
    fontSize: 14, 
    color: '#777', 
    marginTop: 4 
  },
  opcoesContainer: { 
    gap: 10 
  },
  opcao: { 
    backgroundColor: '#f8f9fa', 
    paddingVertical: 16, 
    paddingHorizontal: 20, 
    borderRadius: 12 
  },
  opcaoAdmin: { 
    backgroundColor: '#1a1d20' 
  },
  opcaoTexto: { 
    fontSize: 15, 
    fontWeight: '500', 
    color: '#1a1d20' 
  },
  opcaoTextoAdmin: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: '#fff' 
  },
  botaoSair: { 
    marginTop: 'auto', 
    marginBottom: 85 
  }
});