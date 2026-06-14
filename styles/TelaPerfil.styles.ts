import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { 
    flex: 1, 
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
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 15 
  },
  avatarTexto: { 
    fontSize: 28, 
    fontWeight: '700' 
  },
  nomeUsuario: { 
    fontSize: 20, 
    fontWeight: '700'
  },
  emailUsuario: { 
    fontSize: 14, 
    marginTop: 4 
  },
  opcoesContainer: { 
    gap: 10 
  },
  opcao: { 
    paddingVertical: 16, 
    paddingHorizontal: 20, 
    borderRadius: 12 
  },
  opcaoTexto: { 
    fontSize: 15, 
    fontWeight: '500'
  },
  opcaoTextoAdmin: { 
    fontSize: 15, 
    fontWeight: '700'
  },
  botaoSair: { 
    marginTop: 'auto', 
    marginBottom: 85 
  }
});