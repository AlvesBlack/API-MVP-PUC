import express from 'express'
import * as linhaController from '../controllers/linhaController.js'

const router = express.Router()

/**
 * @swagger
 * /api/linhas:
 *   post:
 *     summary: Criar uma nova linha
 *     tags: [Linhas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/LinhaInput'
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/LinhaInput'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LinhaInput'
 *     responses:
 *       201:
 *         description: Linha criada com sucesso
 *       400:
 *         description: Dados inválidos
 *       404:
 *         description: Comprador não encontrado
 */
router.post('/linhas', linhaController.createLinha)

/**
 * @swagger
 * /api/linhas:
 *   get:
 *     summary: Listar todas as linhas
 *     tags: [Linhas]
 *     responses:
 *       200:
 *         description: Lista de linhas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/LinhaResponse'
 */
router.get('/linhas', linhaController.getAllLinhas)

/**
 * @swagger
 * /api/linhas/{id}:
 *   get:
 *     summary: Buscar linha por ID
 *     tags: [Linhas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Linha encontrada
 *       404:
 *         description: Linha não encontrada
 */
router.get('/linhas/:id', linhaController.getLinhaById)

/**
 * @swagger
 * /api/linhas/{id}:
 *   put:
 *     summary: Atualizar linha
 *     tags: [Linhas]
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
 *             $ref: '#/components/schemas/LinhaInput'
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/LinhaInput'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LinhaInput'
 *     responses:
 *       200:
 *         description: Linha atualizada
 *       404:
 *         description: Linha não encontrada
 */
router.put('/linhas/:id', linhaController.updateLinha)

/**
 * @swagger
 * /api/linhas/{id}:
 *   delete:
 *     summary: Deletar linha
 *     tags: [Linhas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Linha removida
 *       404:
 *         description: Linha não encontrada
 */
router.delete('/linhas/:id', linhaController.deleteLinha)

export default router
