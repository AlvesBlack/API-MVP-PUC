// Middleware de erro global
const errorHandling = (err, req, res, next) => {
  console.error(err)

  if (err.code === 'P2002') {
    return res.status(409).json({
      message: 'Conflito: Já existe um registro com este nome'
    })
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      message: 'Registro não encontrado'
    })
  }

  res.status(500).json({
    message: 'Erro interno do servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  })
}

export default errorHandling
