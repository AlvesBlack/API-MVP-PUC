-- Criar tabela de compradores
CREATE TABLE IF NOT EXISTS compradores (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) UNIQUE NOT NULL,
  cep VARCHAR(10) NOT NULL,
  address VARCHAR(200) NOT NULL,
  num VARCHAR(10) NOT NULL,
  comp VARCHAR(100),
  nbr VARCHAR(50) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Criar tabela de linhas
CREATE TABLE IF NOT EXISTS linhas (
  id SERIAL PRIMARY KEY,
  comprador_id INTEGER NOT NULL,
  cor VARCHAR(50) NOT NULL,
  espessura VARCHAR(20) NOT NULL,
  quantidade INTEGER NOT NULL,
  valor DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (comprador_id) REFERENCES compradores(id) ON DELETE CASCADE
);
-- Criar índices
CREATE INDEX IF NOT EXISTS idx_linhas_comprador_id ON linhas(comprador_id);
CREATE INDEX IF NOT EXISTS idx_compradores_nome ON compradores(nome);