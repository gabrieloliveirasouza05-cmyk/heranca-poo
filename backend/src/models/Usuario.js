// Classe mãe (generalização): atributos comuns a todos os usuários
export class Usuario {
  id;
  email;
  senha;

  // Construtor: é por aqui que os dados entram para criar um usuário
  constructor(id, email, senha) {
    this.id = id;
    this.email = email;
    this.senha = senha;
  }

  // Método simples que simula o login
  logar() {
    return this.email + ' está logado';
  }
}
