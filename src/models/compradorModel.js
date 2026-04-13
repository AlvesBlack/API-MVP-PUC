// src/models/compradorModel.js
import pool from '../config/db.js'

// Criar comprador
export const createCompradorService = async (
  nome,
  cep,
  address,
  num,
  comp,
  nbr,
  city,
  state
) => {
  const result = await pool.query(
    `INSERT INTO compradores (nome, cep, address, num, comp, nbr, city, state) 
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
    [nome, cep, address, num, comp, nbr, city, state]
  )
  return result.rows[0]
}

// Listar todos compradores
export const getAllCompradoresService = async () => {
  const result = await pool.query(`
    SELECT c.*, COUNT(l.id) as total_linhas 
    FROM compradores c
    LEFT JOIN linhas l ON c.id = l.comprador_id
    GROUP BY c.id
    ORDER BY c.id ASC
  `)
  return result.rows
}

// Buscar comprador por ID
export const getCompradorByIdService = async id => {
  const result = await pool.query(
    `SELECT c.*, 
            COALESCE(json_agg(l.*) FILTER (WHERE l.id IS NOT NULL), '[]') as linhas
     FROM compradores c
     LEFT JOIN linhas l ON c.id = l.comprador_id
     WHERE c.id = $1
     GROUP BY c.id`,
    [id]
  )
  return result.rows[0]
}

// Atualizar comprador
export const updateCompradorService = async (
  id,
  nome,
  cep,
  address,
  num,
  comp,
  nbr,
  city,
  state
) => {
  const result = await pool.query(
    `UPDATE compradores 
     SET nome = $1, cep = $2, address = $3, num = $4, comp = $5, nbr = $6, city = $7, state = $8, updated_at = CURRENT_TIMESTAMP
     WHERE id = $9 RETURNING *`,
    [nome, cep, address, num, comp, nbr, city, state, id]
  )
  return result.rows[0]
}

// Deletar comprador
export const deleteCompradorService = async id => {
  const result = await pool.query(
    'DELETE FROM compradores WHERE id = $1 RETURNING *',
    [id]
  )
  return result.rows[0]
}

// Verificar se comprador existe
export const compradorExistsService = async id => {
  const result = await pool.query('SELECT id FROM compradores WHERE id = $1', [
    id
  ])
  return result.rows.length > 0
}

// Verificar se nome já existe
export const compradorNomeExistsService = async (nome, excludeId = null) => {
  let query = 'SELECT id FROM compradores WHERE nome = $1'
  const params = [nome]

  if (excludeId) {
    query += ' AND id != $2'
    params.push(excludeId)
  }

  const result = await pool.query(query, params)
  return result.rows.length > 0
}
