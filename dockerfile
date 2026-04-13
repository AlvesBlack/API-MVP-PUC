# Dockerfile
FROM node:20-alpine

WORKDIR /app

# Copiar tudo
COPY . .

# Instalar dependências
RUN npm install

EXPOSE 3000

CMD ["npm", "run", "dev"]