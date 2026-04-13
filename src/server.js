// src/server.js
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import swaggerUi from 'swagger-ui-express'
import { swaggerSpec } from './swagger.js'
import compradorRoutes from './routes/compradorRoutes.js'
import linhaRoutes from './routes/linhaRoutes.js'
import pool from './config/db.js'
import errorHandling from './middlewares/errorHandler.js'
import createCompradorTable from './data/createCompradorTable.js'
import createLinhaTable from './data/createLinhaTable.js'

if (process.env.NODE_ENV !== 'production' && !process.env.DOCKER) {
  dotenv.config()
}
dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000
const HOST = '0.0.0.0'

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Documentação Swagger
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, { explorer: true })
)
app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json')
  res.send(swaggerSpec)
})

// Rotas
app.use('/api', compradorRoutes)
app.use('/api', linhaRoutes)

// Rota inicial
app.get('/', (req, res) => {
  res.json({
    message: 'API Compra Coletiva de Linhas',
    version: '1.0.0',
    documentation: 'http://localhost:3000/api-docs',
    database: process.env.DB_DATABASE,
    endpoints: {
      compradores: {
        list: 'GET /api/compradores',
        create: 'POST /api/compradores',
        get: 'GET /api/compradores/:id',
        update: 'PUT /api/compradores/:id',
        delete: 'DELETE /api/compradores/:id'
      },
      linhas: {
        list: 'GET /api/linhas',
        create: 'POST /api/linhas',
        get: 'GET /api/linhas/:id',
        update: 'PUT /api/linhas/:id',
        delete: 'DELETE /api/linhas/:id'
      }
    }
  })
})

//Criar tabela antes de iniciar servidor
createCompradorTable()
createLinhaTable()

// Teste de conexão com banco
app.get('/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()')
    res.json({
      status: 'OK',
      database: process.env.DB_DATABASE,
      time: result.rows[0].now
    })
  } catch (error) {
    res.status(500).json({ status: 'ERROR', message: error.message })
  }
})

// Middleware de erro global
app.use(errorHandling)

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`)
  console.log(`📚 Documentação Swagger: http://localhost:${PORT}/api-docs`)
  console.log(`🏠 Home: http://localhost:${PORT}`)
  console.log(`❤️  Health check: http://localhost:${PORT}/health`)
})
