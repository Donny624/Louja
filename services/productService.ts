import * as SQLite from 'expo-sqlite';

export interface Produto {
  id: string;
  nome: string;
  preco: number;
  imagem: string;
  categoria: string;
  descricao?: string;
}

const db = SQLite.openDatabaseSync('filfil.db'); 

const productService = {

  async inicializarTabela() {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS produtos (
        id TEXT PRIMARY KEY NOT NULL,
        nome TEXT NOT NULL,
        preco REAL NOT NULL,
        imagem TEXT NOT NULL,
        categoria TEXT NOT NULL,
        descricao TEXT
      );
    `);

    db.execSync(`
      CREATE TABLE IF NOT EXISTS carrinho (
        id TEXT PRIMARY KEY NOT NULL,
        nome TEXT NOT NULL,
        preco REAL NOT NULL,
        imagem TEXT NOT NULL,
        quantidade INTEGER NOT NULL,
        usuario_email TEXT
      );
    `);

    db.execSync(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        senha TEXT NOT NULL
      );
    `);

    try {
      const colunas = db.getAllSync<{ name: string }>('PRAGMA table_info(carrinho)');
      if (!colunas.some(col => col.name === 'usuario_email')) {
        db.execSync('ALTER TABLE carrinho ADD COLUMN usuario_email TEXT DEFAULT "convidado@filfil.com"');
      }
    } catch (e) { console.error("Erro na migração:", e); }

    const count = db.getFirstSync<{ count: number }>('SELECT COUNT(*) as count FROM produtos')?.count || 0;
    
    if (count === 0) {
      const produtosPadrao = [
        ['1', 'Vestido Midi Canelado', 189.90, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', 'Vestidos', 'Vestido elegante e confortável.'],
        ['2', 'Regata Silk Mindset', 69.90, 'https://unsplash.com/pt-br/fotografias/fotos-em-tons-de-cinza-de-cinco-camisolas-fSN3Q_imqrA', 'Blusas & Tops', 'Regata essencial para o dia a dia.'],
        ['3', 'Calça Alfaiataria', 219.90, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500', 'Alfaiataria', 'Calça com corte impecável.'],
        ['4', 'Jaqueta Jeans', 259.90, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 'Jeans', 'Jaqueta clássica e durável.'],
        ['5', 'Bolsa Couro', 159.00, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500', 'Acessórios', 'Bolsa elegante em couro sintético.']
      ];

      produtosPadrao.forEach(p => {
        db.runSync(
          'INSERT OR REPLACE INTO produtos (id, nome, preco, imagem, categoria, descricao) VALUES (?, ?, ?, ?, ?, ?)',
          p
        );
      });
    }
  },

  async buscarProdutos(): Promise<Produto[]> {
    return db.getAllSync<Produto>('SELECT * FROM produtos');
  },

  async salvarProduto(novoProd: Omit<Produto, 'id'>): Promise<Produto[]> {
    const id = Math.random().toString(36).substring(2, 9);
    db.runSync(
      'INSERT INTO produtos (id, nome, preco, imagem, categoria, descricao) VALUES (?, ?, ?, ?, ?, ?)',
      [id, novoProd.nome, novoProd.preco, novoProd.imagem, novoProd.categoria, novoProd.descricao || '']
    );
    return this.buscarProdutos();
  },

  async atualizarProduto(id: string, atualizacao: Partial<Produto>): Promise<Produto[]> {
    db.runSync(
      'UPDATE produtos SET nome = ?, preco = ?, categoria = ?, imagem = ?, descricao = ? WHERE id = ?',
      [atualizacao.nome!, atualizacao.preco!, atualizacao.categoria!, atualizacao.imagem!, atualizacao.descricao || '', id]
    );
    return this.buscarProdutos();
  },

  async deletarProduto(id: string): Promise<Produto[]> {
    db.runSync('DELETE FROM produtos WHERE id = ?', [id]);
    return this.buscarProdutos();
  }
};

productService.inicializarTabela();

export { db };
export default productService;