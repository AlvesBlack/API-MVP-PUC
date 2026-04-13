import {
  createCompradorService,
  getAllCompradoresService,
  getCompradorByIdService,
  updateCompradorService,
  deleteCompradorService,
  compradorExistsService,
  compradorNomeExistsService
} from '../models/compradorModel.js'

const handleResponse = (res, status, message, data = null) => {
  return res.status(status).json({
    status,
    message,
    data
  })
}

export const createComprador = async (req, res, next) => {
  const { nome, cep, address, num, comp, nbr, city, state } = req.body

  // Validação
  if (!nome || !cep || !address || !num || !nbr || !city || !state) {
    return handleResponse(
      res,
      400,
      'Campos obrigatórios: nome, cep, address, num, nbr, city, state'
    )
  }

  try {
    // Verificar se nome já existe
    const nomeExists = await compradorNomeExistsService(nome)
    if (nomeExists) {
      return handleResponse(res, 409, 'Nome de comprador já existe')
    }

    const newComprador = await createCompradorService(
      nome,
      cep,
      address,
      num,
      comp,
      nbr,
      city,
      state
    )
    handleResponse(res, 201, 'Comprador cadastrado com sucesso', newComprador)
  } catch (error) {
    next(error)
  }
}

export const getAllCompradores = async (req, res, next) => {
  try {
    const compradores = await getAllCompradoresService()
    handleResponse(res, 200, 'Consulta realizada com sucesso', compradores)
  } catch (error) {
    next(error)
  }
}

export const getCompradorById = async (req, res, next) => {
  try {
    const comprador = await getCompradorByIdService(req.params.id)
    if (!comprador) {
      return handleResponse(res, 404, 'Comprador não encontrado')
    }
    handleResponse(res, 200, 'Consulta realizada com sucesso', comprador)
  } catch (error) {
    next(error)
  }
}

export const updateComprador = async (req, res, next) => {
  const { id } = req.params
  const { nome, cep, address, num, comp, nbr, city, state } = req.body

  try {
    // Verificar se comprador existe
    const exists = await compradorExistsService(id)
    if (!exists) {
      return handleResponse(res, 404, 'Comprador não encontrado')
    }

    // Verificar se nome já existe (excluindo o atual)
    if (nome) {
      const nomeExists = await compradorNomeExistsService(nome, id)
      if (nomeExists) {
        return handleResponse(res, 409, 'Nome de comprador já existe')
      }
    }

    const updatedComprador = await updateCompradorService(
      id,
      nome,
      cep,
      address,
      num,
      comp,
      nbr,
      city,
      state
    )
    handleResponse(
      res,
      200,
      'Comprador atualizado com sucesso',
      updatedComprador
    )
  } catch (error) {
    next(error)
  }
}

export const deleteComprador = async (req, res, next) => {
  try {
    const exists = await compradorExistsService(req.params.id)
    if (!exists) {
      return handleResponse(res, 404, 'Comprador não encontrado')
    }

    const deletedComprador = await deleteCompradorService(req.params.id)
    handleResponse(res, 200, 'Comprador deletado com sucesso', deletedComprador)
  } catch (error) {
    next(error)
  }
}
