// Importa a classe mãe
import { Usuario } from './Usuario.js';

// Classe filha (especialização): Cliente é um Usuario (extends = herda)
export class Cliente extends Usuario {
  // Atributos próprios do cliente
  nome;
  cpf;

  constructor(id, email, senha, nome, cpf) {
    // Executa o construtor da classe mãe (id, email e senha)
    super(id, email, senha);
    this.nome = nome;
    this.cpf = cpf;
  }

  // Mostra um dado desta classe (nome) e um da classe mãe (email)
  info() {
    console.log('----- Cliente -----');
    console.log('Nome: ' + this.nome);
    console.log('CPF: ' + this.cpf);
    console.log('Email: ' + this.email);
  }
}
