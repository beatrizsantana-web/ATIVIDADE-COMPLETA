
class Pessoa {
  constructor(nome, idade) {
      this.nome = nome;
      this.idade = idade;
  }

  apresentar() {
      console.log(`Olá! Meu nome é ${this.nome} e tenho ${this.idade} anos.`);
  }
}

console.log("--- Teste Classe Pessoa ---");
const pessoa1 = new Pessoa("Maria", 20);
const pessoa2 = new Pessoa("Carlos", 35);

pessoa1.apresentar();
pessoa2.apresentar();


class ContaBancaria {
  constructor(titular, saldoInicial) {
      this.titular = titular;
      this.saldo = saldoInicial;
  }

  depositar(valor) {
      this.saldo += valor;
  }

  sacar(valor) {
      if (valor <= this.saldo) {
          this.saldo -= valor;
      } else {
          console.log("Saldo insuficiente.");
      }
  }

  mostrarSaldo() {
      console.log(`Titular: ${this.titular}`);
      console.log(`Saldo: R$ ${this.saldo}`);
  }
}

console.log("\n--- Teste Classe ContaBancaria ---");
const minhaConta = new ContaBancaria("João", 1000);
minhaConta.depositar(500);
minhaConta.sacar(300);
minhaConta.mostrarSaldo();

class Produto {
  constructor(nome, preco, quantidade) {
      this.nome = nome;
      this.preco = preco;
      this.quantidade = quantidade;
  }

  adicionarEstoque(qtd) {
      this.quantidade += qtd;
  }

  vender(qtd) {
      if (qtd <= this.quantidade) {
          this.quantidade -= qtd;
      } else {
          console.log("Estoque insuficiente.");
      }
  }

  mostrarProduto() {
      console.log(`Produto: ${this.nome}`);
      console.log(`Preço: R$ ${this.