// Importa as classes filhas
import { Cliente } from './models/Cliente.js';
import { Lojista } from './models/Lojista.js';

// Instancia um cliente (tem acesso aos atributos do Usuario e do Cliente)
const c1 = new Cliente(1, 'renato@gmail.com', '12345678', 'Renato Gabriel', '12345678901');

// Instancia um lojista
const l1 = new Lojista(2, 'marcos@gmail.com', '87654321', 'Marcos Comércio LTDA', '12345678000199');

// Método herdado da classe mãe (Usuario)
console.log(c1.logar());
// Método da classe filha (Cliente)
c1.info();

console.log('');

console.log(l1.logar());
l1.info();
