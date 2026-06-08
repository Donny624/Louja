import { db } from '../database/BaseDados';

interface RespostaAutenticacao {
  sucesso: boolean;
  email?: string;
  isAdmin?: boolean;
  mensagem: string;
  nome?: string;
}

const authService = {
  validarFormatoEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
  },

  async verificarLogin(email: string, senha: string): Promise<RespostaAutenticacao> {
    const emailLimpo = email.trim().toLowerCase();
    
    if (emailLimpo === 'admin@filfil.com' && senha === '1234') {
      return { sucesso: true, email: 'admin@filfil.com', isAdmin: true, nome: 'Admin', mensagem: 'Bem-vindo, Admin!' };
    }

    try {
      const usuario = db.getFirstSync<{ nome: string }>(
        'SELECT nome FROM usuarios WHERE email = ? AND senha = ?',
        [emailLimpo, senha]
      );

      if (usuario) {
        return { 
          sucesso: true, 
          email: emailLimpo, 
          isAdmin: false, 
          nome: usuario.nome, 
          mensagem: `Bem-vindo(a), ${usuario.nome}!` 
        };
      }
      return { sucesso: false, mensagem: 'E-mail ou senha incorretos.' };
    } catch (error) {
      console.error("Erro no login:", error);
      return { sucesso: false, mensagem: 'Erro ao acessar o banco.' };
    }
  },

  async cadastrarUsuario(nome: string, email: string, senha: string): Promise<RespostaAutenticacao> {
    const emailLimpo = email.trim().toLowerCase();
    try {
      db.runSync(
        'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
        [nome.trim(), emailLimpo, senha]
      );
      return { sucesso: true, mensagem: `Conta criada para ${nome}! Faça seu login.` };
    } catch (error: any) {
      if (error.message && error.message.includes('UNIQUE')) {
        return { sucesso: false, mensagem: 'Este e-mail já está cadastrado!' };
      }
      return { sucesso: false, mensagem: 'Erro ao cadastrar usuário.' };
    }
  }
};

export default authService;