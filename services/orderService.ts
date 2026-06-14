import { db } from '../database/BaseDados';
import { ItemCarrinho } from './cartService';

export interface Pedido {
  id: string;
  usuario_email: string;
  valor_total: number;
  data: string;
}

const orderService = {
  /**
   * Finaliza o pedido:
   * 1. Insere o cabeçalho do pedido na tabela 'pedidos'
   * 2. Insere cada item na tabela 'itens_pedido'
   * 3. Remove os itens do carrinho do usuário
   */
  async finalizarPedido(email: string, itens: ItemCarrinho[], total: number): Promise<boolean> {
    try {
      const pedidoId = Date.now().toString();
      // Ajuste para o horário de Brasília (UTC-3)
      const data = new Date().toLocaleString('pt-BR', { 
        timeZone: 'America/Sao_Paulo' 
      });

      // 1. Salvar o registro do pedido
      db.runSync(
        'INSERT INTO pedidos (id, usuario_email, valor_total, data) VALUES (?, ?, ?, ?)', 
        [pedidoId, email, total, data]
      );

      // 2. Salvar cada produto do carrinho como um item do pedido
      for (const item of itens) {
        db.runSync(
          'INSERT INTO itens_pedido (pedido_id, produto_nome, preco, quantidade) VALUES (?, ?, ?, ?)', 
          [pedidoId, item.nome, item.preco, item.quantidade]
        );
      }

      // 3. Limpar o carrinho do usuário após o sucesso
      db.runSync('DELETE FROM carrinho WHERE usuario_email = ?', [email]);
      
      return true;
    } catch (e) {
      console.error("Erro ao finalizar pedido:", e);
      return false;
    }
  },

  /**
   * Busca todos os pedidos de um usuário específico ordenados por data
   */
  async buscarHistorico(email: string): Promise<Pedido[]> {
    try {
      return db.getAllSync<Pedido>(
        'SELECT * FROM pedidos WHERE usuario_email = ? ORDER BY data DESC', 
        [email]
      );
    } catch (e) {
      console.error("Erro ao buscar histórico:", e);
      return [];
    }
  },

  async buscarItensDoPedido(pedidoId: string): Promise<any[]> {
    try {
      return db.getAllSync('SELECT * FROM itens_pedido WHERE pedido_id = ?', [pedidoId]);
    } catch (e) {
      console.error("Erro ao buscar itens do pedido:", e);
      return [];
    }
  }
};

export default orderService;