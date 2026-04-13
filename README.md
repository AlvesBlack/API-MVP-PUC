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

## 1. Instale as dependências

npm install

## 3. Configure o banco de dados

Certifique-se de ter o PostgreSQL instalado e rodando:

**Ubuntu/Debian**
sudo systemctl start postgresql

**macOS**
brew services start postgresql

**Windows**
choco install postgresql

## 4. Crie o banco de dados

CREATE DATABASE compra_coletiva;
CREATE USER admin WITH PASSWORD 'sua_senha';
GRANT ALL PRIVILEGES ON DATABASE compra_coletiva TO admin;

## 4.1 Criar banco Docker desktop

No terminal docker:
**Criar imagem**
docker pull postgres

**Executar/ atribuir nome e senha/ especificar porta**
Docker run --name postgres-db -e POSTGRES_PASSWORD='senha' -p 5432:5432 -d postgres

## 5. Configure as variáveis de ambiente

cp .env.example .env

## Edite o arquivo .env com suas configurações:

**Database**
DB_USER=admin
DB_HOST=localhost
DB_DATABASE=compra_coletiva
DB_PASSWORD=sua_senha
DB_PORT=5432

**Server**
PORT=3000
NODE_ENV=development

## 6. Execute as migrações do Prisma

npx prisma migrate dev --name init
npx prisma generate

## 7. Inicie o servidor

**Modo desenvolvimento**
npm run dev

O servidor estará rodando em http://localhost:3000

# Executar com Docker

docker-compose up -d
