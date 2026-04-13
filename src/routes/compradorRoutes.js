import express from 'express'
import * as compradorController from '../controllers/compradorController.js'

const router = express.Router()

/**
 * @swagger
 * /api/compradores:
 *   post:
 *     summary: Criar um novo comprador
 *     tags: [Compradores]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/CompradorInput'
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/CompradorInput'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CompradorInput'
 *     responses:
 *       201:
 *         description: Comprador criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CompradorResponse'
 *       400:
 *         description: Dados inválidos
 *       409:
 *         description: Nome já existe
 */
router.post('/compradores', compradorController.createComprador)

/**
 * @swagger
 * /api/compradores:
 *   get:
 *     summary: Listar todos os compradores
 *     tags: [Compradores]
 *     responses:
 *       200:
 *         description: Lista de compradores
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/CompradorResponse'
 */
router.get('/compradores', compradorController.getAllCompradores)

/**
 * @swagger
 * /api/compradores/{id}:
 *   get:
 *     summary: Buscar comprador por ID
 *     tags: [Compradores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do comprador
 *     responses:
 *       200:
 *         description: Comprador encontrado
 *       404:
 *         description: Comprador não encontrado
 */
router.get('/compradores/:id', compradorController.getCompradorById)

/**
 * @swagger
 * /api/compradores/{id}:
 *   put:
 *     summary: Atualizar comprador
 *     tags: [Compradores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/CompradorInput'
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/CompradorInput'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CompradorInput'
 *     responses:
 *       200:
 *         description: Comprador atualizado
 *       404:
 *         description: Comprador não encontrado
 */
router.put('/compradores/:id', compradorController.updateComprador)

/**
 * @swagger
 * /api/compradores/{id}:
 *   delete:
 *     summary: Deletar comprador
 *     tags: [Compradores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Comprador removido
 *       404:
 *         description: Comprador não encontrado
 */
router.delete('/compradores/:id', compradorController.deleteComprador)

export default router
