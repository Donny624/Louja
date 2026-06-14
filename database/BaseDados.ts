import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('filfil.db');

export const inicializarBanco = () => {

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

  db.execSync(`
  CREATE TABLE IF NOT EXISTS pedidos (
    id TEXT PRIMARY KEY NOT NULL,
    usuario_email TEXT NOT NULL,
    valor_total REAL NOT NULL,
    data TEXT NOT NULL
  );
`);

db.execSync(`
  CREATE TABLE IF NOT EXISTS itens_pedido (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pedido_id TEXT NOT NULL,
    produto_nome TEXT NOT NULL,
    preco REAL NOT NULL,
    quantidade INTEGER NOT NULL,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id)
  );
`);

  try {
    const colunas = db.getAllSync<{ name: string }>('PRAGMA table_info(carrinho)');
    if (!colunas.some(col => col.name === 'usuario_email')) {
      db.execSync('ALTER TABLE carrinho ADD COLUMN usuario_email TEXT DEFAULT "convidado@filfil.com"');
    }
  } catch (e) {
    console.error("Erro ao migrar tabela carrinho:", e);
  }
};