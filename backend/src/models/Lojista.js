// Importa a classe mãe
import { Usuario } from './Usuario.js';

// Classe filha (especialização): Lojista é um Usuario (extends = herda)
export class Lojista extends Usuario {
  // Atributos próprios do lojista
  razaoSocial;
  cnpj;

  constructor(id, email, senha, razaoSocial, cnpj) {
    // Executa o construtor da classe mãe (id, email e senha)
    super(id, email, senha);
    this.razaoSocial = razaoSocial;
    this.cnpj = cnpj;
  }

  // Mostra um dado desta classe (razão social) e um da classe mãe (email)
  info() {
    console.log('----- Lojista -----');
    console.log('Razão social: ' + this.razaoSocial);
    console.log('CNPJ: ' + this.cnpj);
    console.log('Email: ' + this.email);
  }
}
