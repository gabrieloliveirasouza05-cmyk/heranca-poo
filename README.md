# Herança — Generalização e Especialização (POO)

Atividade 3T P2 — Modelagem de Dados e Classes (POO).

## 01 — Banco de dados (MySQL)

- `banco-de-dados/heranca.sql`: tabela mãe `usuario` (id, email, senha) e tabelas filhas `cliente` (nome, cpf) e `lojista` (razão social, cnpj). O id da filha é chave primária e estrangeira ao mesmo tempo.
- Consultas com `INNER JOIN` juntando os dados da filha com o email da tabela mãe.
- `banco-de-dados/print-mysql.png`: código e resultado executado.

## 02 — Herança em JavaScript

```
backend/
  src/
    models/
      Usuario.js   // classe mãe
      Cliente.js   // extends Usuario
      Lojista.js   // extends Usuario
    app.js         // importa e instancia
```

Como rodar:

```
cd backend
npm start
```

Saída:

```
renato@gmail.com está logado
----- Cliente -----
Nome: Renato Gabriel
CPF: 12345678901
Email: renato@gmail.com

marcos@gmail.com está logado
----- Lojista -----
Razão social: Marcos Comércio LTDA
CNPJ: 12345678000199
Email: marcos@gmail.com
```
