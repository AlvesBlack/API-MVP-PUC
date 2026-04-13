# Minha API back 🧵 Compra Coletiva de Linhas

Essa é uma API RESTful para gerenciamento de compras coletivas de linhas para artesanato. O projeto foi pensado para substituir tabelas de excel,
que necessitavam ser criadas manualmente a cada novo integrante da compra coletiva.
Essa é a segunda versão

- Essa versão ainda permanece a cargo de uma única pessoa o cadastro de todos os participantes e as suas escolhas, porém com melhoias de usabilidade.

## Funcionalidades

**Compradores**

✅ CRUD compradores

✅ Busca automática de endereço por CEP (ViaCEP)

**Linhas**

✅ CRUD linhas

✅ Cadastro por comprador selecionado

✅ Listagem em cards

✅ Edição individual

## 🛠️ Stack Tecnológica

### Backend

- **Node.js** (v20+)
- **Express** (v5.2.1)
- **PostgreSQL** (v16+)
- **Prisma** (v7.7.0) - ORM
- **Swagger UI** - Documentação interativa
- **Docker** - Containerização

---

## 📦 Instalação/ Execução

## Instale as dependências

npm install

# Executar com Docker Compose (Opção utilizada na gravação)

docker-compose up -d

# Parar tudo

docker-compose down -v

# Executando a API com Docker sem compose

### Pré-requisitos

- Docker Desktop instalado
- PostgreSQL (ou use o container abaixo)

**Passos para executar**

Inicie o PostgreSQL

docker run -d --name postgres-db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=linhasMvpPUC -e POSTGRES_DB=linha-mvp -p 5432:5432 postgres:16-alpine

Build da imagem da API

docker build -t api-compra-coletiva .

Execute a API

docker run -d --name api-compra-coletiva -p 3000:3000 -e DATABASE_URL="postgresql://postgres:linhasMvpPUC@host.docker.internal:5432 linha-mvp?schema=public" api-compra-coletiva
