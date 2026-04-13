import pool from '../config/db.js'

const createCompradorTable = async () => {
  const queryText = `
  CREATE TABLE IF NOT EXISTS compradores (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) UNIQUE NOT NULL,
  cep VARCHAR(10) NOT NULL,
  address VARCHAR(200) NOT NULL,
  num VARCHAR(10) NOT NULL,
  comp VARCHAR(100),
  nbr VARCHAR(50) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
  `

  try {
    pool.query(queryText)
    console.log('Tabela comprador criada, se não existia')
  } catch (error) {
    console.log('Erro ao criar tabela de compradores:', error)
  }
}

export default createCompradorTable
