import AsyncStorage from '@react-native-async-storage/async-storage';

interface SessaoUsuario {
  email: string | null;
  isAdmin: boolean;
}

const secureSessionService = {
  async salvarSessao(email: string, isAdmin: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem('@email_usuario', email);
      await AsyncStorage.setItem('@admin_logado', isAdmin ? 'true' : 'false');
    } catch (e) {
      console.error("Erro ao salvar sessão", e);
    }
  },

  async buscarSessao(): Promise<SessaoUsuario> {
    try {
      const email = await AsyncStorage.getItem('@email_usuario');
      const adminLogado = await AsyncStorage.getItem('@admin_logado');
      return {
        email,
        isAdmin: adminLogado === 'true'
      };
    } catch (e) {
      console.error("Erro ao buscar sessão", e);
      return { email: null, isAdmin: false };
    }
  },

  async limparSessao(): Promise<void> {
    try {
      await AsyncStorage.removeItem('@email_usuario');
      await AsyncStorage.removeItem('@admin_logado');
    } catch (e) {
      console.error("Erro ao limpar sessão", e);
    }
  }
};

export default secureSessionService;