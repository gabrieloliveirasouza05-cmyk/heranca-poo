-- Herança no banco de dados (generalização / especialização)
-- usuario = tabela mãe | cliente e lojista = tabelas filhas
-- O id da tabela filha é ao mesmo tempo chave primária e chave estrangeira

CREATE DATABASE IF NOT EXISTS heranca_renato
  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE heranca_renato;

-- Tabela mãe (generalização)
CREATE TABLE usuario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(50),
  senha VARCHAR(8)
);

-- Tabela filha: cliente (pessoa física)
CREATE TABLE cliente (
  nome VARCHAR(50),
  cpf VARCHAR(11),
  id_c INT PRIMARY KEY,
  FOREIGN KEY (id_c) REFERENCES usuario(id)
);

-- Tabela filha: lojista (pessoa jurídica) - atividade
CREATE TABLE lojista (
  razao_social VARCHAR(100),
  cnpj VARCHAR(14),
  id_l INT PRIMARY KEY,
  FOREIGN KEY (id_l) REFERENCES usuario(id)
);

-- Cadastra os usuários
INSERT INTO usuario (email, senha) VALUES
  ('renato@gmail.com', '12345678'),
  ('marcos@gmail.com', '87654321');

-- Renato (id 1) é cliente
INSERT INTO cliente (nome, cpf, id_c) VALUES
  ('Renato Gabriel', '12345678901', 1);

-- Marcos (id 2) é lojista
INSERT INTO lojista (razao_social, cnpj, id_l) VALUES
  ('Marcos Comércio LTDA', '12345678000199', 2);

-- Relatório de clientes: nome e CPF (cliente) + email (usuario)
SELECT cliente.nome, cliente.cpf, usuario.email
FROM cliente
INNER JOIN usuario ON cliente.id_c = usuario.id;

-- Relatório de lojistas: razão social e CNPJ (lojista) + email (usuario)
SELECT lojista.razao_social, lojista.cnpj, usuario.email
FROM lojista
INNER JOIN usuario ON lojista.id_l = usuario.id;
