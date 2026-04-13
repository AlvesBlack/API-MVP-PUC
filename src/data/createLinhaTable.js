import pool from '../config/db.js'

const createLinhaTable = async () => {
  const queryText = `
  CREATE TABLE IF NOT EXISTS linhas (
  id SERIAL PRIMARY KEY,
  comprador_id INTEGER NOT NULL,
  cor VARCHAR(50) NOT NULL,
  espessura VARCHAR(20) NOT NULL,
  quantidade INTEGER NOT NULL,
  valor DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (comprador_id) REFERENCES compradores(id) ON DELETE CASCADE
)`

  try {
    pool.query(queryText)
    console.log('Tabela Linha criada, se não existia')
  } catch (error) {
    console.log('Erro ao criar tabela de Linhas:', error)
  }
}

export default createLinhaTable
