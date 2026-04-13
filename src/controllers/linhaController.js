import {
  createLinhaService,
  getAllLinhasService,
  getLinhaByIdService,
  updateLinhaService,
  deleteLinhaService,
  linhaExistsService
} from '../models/linhaModel.js'
import { compradorExistsService } from '../models/compradorModel.js'

// Criar linha
export const createLinha = async (req, res, next) => {
  const { comprador_id, cor, espessura, quantidade, valor } = req.body

  if (!comprador_id || !cor || !espessura || !quantidade || !valor) {
    return res.status(400).json({
      message:
        'Campos obrigatórios: comprador_id, cor, espessura, quantidade, valor'
    })
  }

  try {
    // Verificar se comprador existe
    const compradorExists = await compradorExistsService(comprador_id)
    if (!compradorExists) {
      return res.status(404).json({ message: 'Comprador não encontrado' })
    }

    const linha = await createLinhaService(
      comprador_id,
      cor,
      espessura,
      quantidade,
      valor
    )

    res.status(201).json({
      id: linha.id,
      comprador_id: linha.comprador_id,
      cor: linha.cor,
      espessura: linha.espessura,
      quantidade: linha.quantidade,
      valor: parseFloat(linha.valor),
      createdAt: linha.created_at,
      updatedAt: linha.updated_at
    })
  } catch (error) {
    next(error)
  }
}

// Listar todas linhas
export const getAllLinhas = async (req, res, next) => {
  try {
    const linhas = await getAllLinhasService()

    const linhasFormatadas = linhas.map(linha => ({
      id: linha.id,
      comprador_id: linha.comprador_id,
      comprador: linha.comprador_nome,
      cor: linha.cor,
      espessura: linha.espessura,
      quantidade: linha.quantidade,
      valor: parseFloat(linha.valor),
      createdAt: linha.created_at,
      updatedAt: linha.updated_at
    }))

    res.status(200).json(linhasFormatadas)
  } catch (error) {
    next(error)
  }
}

// Buscar linha por ID
export const getLinhaById = async (req, res, next) => {
  const { id } = req.params

  try {
    const linha = await getLinhaByIdService(id)

    if (!linha) {
      return res.status(404).json({ message: 'Linha não encontrada' })
    }

    res.status(200).json({
      id: linha.id,
      comprador_id: linha.comprador_id,
      comprador: linha.comprador_nome,
      cor: linha.cor,
      espessura: linha.espessura,
      quantidade: linha.quantidade,
      valor: parseFloat(linha.valor),
      createdAt: linha.created_at,
      updatedAt: linha.updated_at
    })
  } catch (error) {
    next(error)
  }
}

// Atualizar linha
export const updateLinha = async (req, res, next) => {
  const { id } = req.params
  const { comprador_id, cor, espessura, quantidade, valor } = req.body

  try {
    // Verificar se linha existe
    const linhaExists = await linhaExistsService(id)
    if (!linhaExists) {
      return res.status(404).json({ message: 'Linha não encontrada' })
    }

    // Se comprador_id foi enviado, verificar se existe
    if (comprador_id) {
      const compradorExists = await compradorExistsService(comprador_id)
      if (!compradorExists) {
        return res.status(404).json({ message: 'Comprador não encontrado' })
      }
    }

    // Buscar dados atuais para manter os que não foram enviados
    const currentLinha = await getLinhaByIdService(id)

    const updatedLinha = await updateLinhaService(
      id,
      comprador_id !== undefined ? comprador_id : currentLinha.comprador_id,
      cor !== undefined ? cor : currentLinha.cor,
      espessura !== undefined ? espessura : currentLinha.espessura,
      quantidade !== undefined ? quantidade : currentLinha.quantidade,
      valor !== undefined ? valor : currentLinha.valor
    )

    res.status(200).json({
      id: updatedLinha.id,
      comprador_id: updatedLinha.comprador_id,
      cor: updatedLinha.cor,
      espessura: updatedLinha.espessura,
      quantidade: updatedLinha.quantidade,
      valor: parseFloat(updatedLinha.valor),
      createdAt: updatedLinha.created_at,
      updatedAt: updatedLinha.updated_at
    })
  } catch (error) {
    next(error)
  }
}

// Deletar linha
export const deleteLinha = async (req, res, next) => {
  const { id } = req.params

  try {
    const linhaExists = await linhaExistsService(id)
    if (!linhaExists) {
      return res.status(404).json({ message: 'Linha não encontrada' })
    }

    await deleteLinhaService(id)
    res
      .status(200)
      .json({ message: 'Linha removida com sucesso', id: parseInt(id) })
  } catch (error) {
    next(error)
  }
}
