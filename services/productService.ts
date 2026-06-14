import * as SQLite from 'expo-sqlite';
import { Image } from 'react-native';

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
    
    // Executa o seed inicial
    await this.seedProdutos();
  },

  async seedProdutos() {
    const produtosPadrao = [
      [
        '1', 
        'Vestido', 
        189.90, 
        Image.resolveAssetSource(require('../imagem/produto/vestido.jpg')).uri, 
        'Vestidos', 
        'Vestido elegante.'
      ],
      [
        '2', 
        'Regata', 
        69.90, 
        Image.resolveAssetSource(require('../imagem/produto/Regata.jpg')).uri, 
        'Blusas & Tops', 
        'Regata essencial.'
      ],
      [
        '3', 
        'Short Jeans', 
        219.90, 
        Image.resolveAssetSource(require('../imagem/produto/shortsJeans.jpg')).uri, 
        'Jeans', 
        'Jeans confortáveis.'
      ],
      [
        '4', 
        'Bolsa', 
        159.00, 
        Image.resolveAssetSource(require('../imagem/produto/bolsa.jpg')).uri, 
        'Acessórios', 
        'Bolsa elegante.'
      ]
    ];

    produtosPadrao.forEach(p => {
      db.runSync(
        'INSERT OR REPLACE INTO produtos (id, nome, preco, imagem, categoria, descricao) VALUES (?, ?, ?, ?, ?, ?)',
        p
      );
    });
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