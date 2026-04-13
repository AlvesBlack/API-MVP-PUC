import pool from '../config/db.js'

// Criar linha
export const createLinhaService = async (
  comprador_id,
  cor,
  espessura,
  quantidade,
  valor
) => {
  const result = await pool.query(
    `INSERT INTO linhas (comprador_id, cor, espessura, quantidade, valor) 
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [comprador_id, cor, espessura, quantidade, valor]
  )
  return result.rows[0]
}

// Listar todas linhas com JOIN
export const getAllLinhasService = async () => {
  const result = await pool.query(`
    SELECT l.*, c.nome as comprador_nome 
    FROM linhas l
    JOIN compradores c ON l.comprador_id = c.id
    ORDER BY l.id ASC
  `)
  return result.rows
}

// Buscar linha por ID
export const getLinhaByIdService = async id => {
  const result = await pool.query(
    `SELECT l.*, c.nome as comprador_nome 
     FROM linhas l
     JOIN compradores c ON l.comprador_id = c.id
     WHERE l.id = $1`,
    [id]
  )
  return result.rows[0]
}

// Atualizar linha
export const updateLinhaService = async (
  id,
  comprador_id,
  cor,
  espessura,
  quantidade,
  valor
) => {
  const result = await pool.query(
    `UPDATE linhas 
     SET comprador_id = $1, cor = $2, espessura = $3, quantidade = $4, valor = $5, updated_at = CURRENT_TIMESTAMP
     WHERE id = $6 RETURNING *`,
    [comprador_id, cor, espessura, quantidade, valor, id]
  )
  return result.rows[0]
}

// Deletar linha
export const deleteLinhaService = async id => {
  const result = await pool.query(
    'DELETE FROM linhas WHERE id = $1 RETURNING *',
    [id]
  )
  return result.rows[0]
}

// Verificar se linha existe
export const linhaExistsService = async id => {
  const result = await pool.query('SELECT id FROM linhas WHERE id = $1', [id])
  return result.rows.length > 0
}
