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

  try {
    const colunas = db.getAllSync<{ name: string }>('PRAGMA table_info(carrinho)');
    if (!colunas.some(col => col.name === 'usuario_email')) {
      db.execSync('ALTER TABLE carrinho ADD COLUMN usuario_email TEXT DEFAULT "convidado@filfil.com"');
    }
  } catch (e) {
    console.error("Erro ao migrar tabela carrinho:", e);
  }
};