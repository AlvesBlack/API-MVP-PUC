import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Compra Coletiva de Linhas',
      version: '1.0.0',
      description:
        'API para gerenciamento de compras coletivas de linhas para artesanato',
      contact: {
        name: 'Suporte',
        email: 'suporte@compracoletiva.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de Desenvolvimento'
      }
    ],
    components: {
      schemas: {
        // Comprador Schemas
        CompradorInput: {
          type: 'object',
          required: ['nome', 'cep', 'address', 'num', 'nbr', 'city', 'state'],
          properties: {
            nome: {
              type: 'string',
              description: 'Nome do comprador',
              example: 'Maria Silva'
            },
            cep: {
              type: 'string',
              description: 'CEP',
              example: '01001-000',
              pattern: '^\\d{5}-\\d{3}$'
            },
            address: {
              type: 'string',
              description: 'Endereço',
              example: 'Rua das Flores'
            },
            num: {
              type: 'string',
              description: 'Número',
              example: '100'
            },
            comp: {
              type: 'string',
              description: 'Complemento',
              example: 'Apto 101'
            },
            nbr: {
              type: 'string',
              description: 'Bairro',
              example: 'Centro'
            },
            city: {
              type: 'string',
              description: 'Cidade',
              example: 'São Paulo'
            },
            state: {
              type: 'string',
              description: 'Estado (UF)',
              example: 'SP',
              minLength: 2,
              maxLength: 2
            }
          }
        },
        CompradorResponse: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            nome: { type: 'string', example: 'Maria Silva' },
            cep: { type: 'string', example: '01001-000' },
            address: { type: 'string', example: 'Rua das Flores' },
            num: { type: 'string', example: '100' },
            comp: { type: 'string', example: 'Apto 101' },
            nbr: { type: 'string', example: 'Centro' },
            city: { type: 'string', example: 'São Paulo' },
            state: { type: 'string', example: 'SP' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        // Linha Schemas
        LinhaInput: {
          type: 'object',
          required: ['comprador_id', 'cor', 'espessura', 'quantidade', 'valor'],
          properties: {
            comprador_id: {
              type: 'integer',
              description: 'ID do comprador',
              example: 1
            },
            cor: {
              type: 'string',
              description: 'Cor da linha',
              example: 'Vermelho'
            },
            espessura: {
              type: 'string',
              description: 'Espessura',
              example: '2mm',
              enum: ['1mm', '0,75mm', '0,5mm', '0,35mm']
            },
            quantidade: {
              type: 'integer',
              description: 'Quantidade',
              example: 10,
              minimum: 1
            },
            valor: {
              type: 'number',
              description: 'Valor unitário',
              example: 5.5,
              minimum: 0
            }
          }
        },
        LinhaResponse: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            comprador_id: { type: 'integer', example: 1 },
            comprador: { type: 'string', example: 'Maria Silva' },
            cor: { type: 'string', example: 'Vermelho' },
            espessura: { type: 'string', example: '2mm' },
            quantidade: { type: 'integer', example: 10 },
            valor: { type: 'number', example: 5.5 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Erro ao processar requisição' }
          }
        }
      }
    },
    tags: [
      { name: 'Compradores', description: 'Gerenciamento de compradores' },
      { name: 'Linhas', description: 'Gerenciamento de linhas' }
    ]
  },
  apis: ['./src/routes/*.js']
}

export const swaggerSpec = swaggerJsdoc(options)
export const swaggerUiSetup = swaggerUi.setup(swaggerSpec, {
  explorer: true,
  swaggerOptions: {
    docExpansion: 'list',
    defaultModelsExpandDepth: 3,
    defaultModelExpandDepth: 3,
    tryItOutEnabled: true,
    displayRequestDuration: true,
    requestSnippetsEnabled: true
  }
})
