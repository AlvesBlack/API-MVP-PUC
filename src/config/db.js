import pkg from 'pg'
import dotenv from 'dotenv'

// Só carrega .env se não existir DATABASE_URL no ambiente
if (!process.env.DATABASE_URL) {
  dotenv.config()
}

const { Pool } = pkg

// Usa DATABASE_URL se disponível, senão monta a string de conexão
let pool

if (process.env.DATABASE_URL) {
  // Modo produção/Docker - usa URL completa
  console.log('Conectando via DATABASE_URL')
  pool = new Pool({
    connectionString: process.env.DATABASE_URL
  })
} else {
  // Modo desenvolvimento local
  console.log('Conectando via variáveis individuais')
  pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_DATABASE || 'linha-mvp',
    password: process.env.DB_PASSWORD || 'linhasMvpPUC',
    port: parseInt(process.env.DB_PORT || '5432')
  })
}

export default pool
