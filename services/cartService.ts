import { db } from '../database/BaseDados';

export interface ItemCarrinho {
  id: string;
  nome: string;
  preco: number;
  imagem: string;
  quantidade: number;
  usuario_email: string;
}

const cartService = {
  async buscarCarrinho(email: string): Promise<ItemCarrinho[]> {
    try {
      return db.getAllSync<ItemCarrinho>('SELECT * FROM carrinho WHERE usuario_email = ?', [email]);
    } catch (e) {
      console.error("Erro ao buscar carrinho:", e);
      return [];
    }
  },

  async adicionarAoCarrinho(produto: { id: string; nome: string; preco: number; imagem: string }, email: string): Promise<ItemCarrinho[]> {
    try {
      const itemExistente = db.getFirstSync<ItemCarrinho>(
        'SELECT * FROM carrinho WHERE id = ? AND usuario_email = ?', 
        [produto.id, email]
      );

      if (itemExistente) {
        db.runSync(
          'UPDATE carrinho SET quantidade = quantidade + 1 WHERE id = ? AND usuario_email = ?',
          [produto.id, email]
        );
      } else {
        db.runSync(
          'INSERT INTO carrinho (id, nome, preco, imagem, quantidade, usuario_email) VALUES (?, ?, ?, ?, ?, ?)',
          [produto.id, produto.nome, produto.preco, produto.imagem, 1, email]
        );
      }
      return await this.buscarCarrinho(email);
    } catch (e) {
      console.error("Erro ao adicionar:", e);
      return [];
    }
  },

  async atualizarQuantidade(id: string, acao: 'aumentar' | 'diminuir', email: string): Promise<ItemCarrinho[]> {
    try {
      const item = db.getFirstSync<ItemCarrinho>('SELECT * FROM carrinho WHERE id = ? AND usuario_email = ?', [id, email]);

      if (item) {
        if (acao === 'aumentar') {
          db.runSync('UPDATE carrinho SET quantidade = quantidade + 1 WHERE id = ? AND usuario_email = ?', [id, email]);
        } else if (item.quantidade > 1) {
          db.runSync('UPDATE carrinho SET quantidade = quantidade - 1 WHERE id = ? AND usuario_email = ?', [id, email]);
        } else {
          db.runSync('DELETE FROM carrinho WHERE id = ? AND usuario_email = ?', [id, email]);
        }
      }
      return await this.buscarCarrinho(email);
    } catch (e) {
      console.error("Erro ao atualizar:", e);
      return [];
    }
  },

  async limparCarrinho(email: string): Promise<void> {
    try {
      db.runSync('DELETE FROM carrinho WHERE usuario_email = ?', [email]);
    } catch (e) {
      console.error("Erro ao limpar:", e);
    }
  }
};

export default cartService;