class Personagem {
    #hp;

    constructor(nome, poderDeAtaque, hpInicial) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.#hp = hpInicial;
    }

    receberDano(valor) {
        this.#hp -= valor;

        if (this.#hp < 0) {
            this.#hp = 0;
        }

        return `${this.nome} recebeu ${valor} de dano. Pontos de vida atual: ${this.#hp}`;
    }

    exibirStatus() {
        if (this.#hp <= 0) {
            return `Personagem derrotado. Pontos de vida: ${this.#hp} `;
        } else {
            return `Personagem vivo. Pontos de vida: ${this.#hp}`;
        }
    }
}

class Guerreiro extends Personagem {
    constructor(nome, poderDeAtaque, hpInicial, forcaFisica) {
        super(nome, poderDeAtaque, hpInicial);
        this.forcaFisica = forcaFisica;
    }
}

const meuGuerreiro = new Guerreiro('Gladiador das Chamas', 100, 200, 220);

console.log(meuGuerreiro);
console.log('--------------');

console.log(meuGuerreiro.receberDano(50));
console.log(meuGuerreiro.exibirStatus());
console.log('----------------');

class Mago extends Personagem {
    constructor(nome, poderDeAtaque, hpInicial, poderMagico) {
        super(nome, poderDeAtaque, hpInicial);
        this.poderMagico = poderMagico;
    }
}

const meuMago = new Mago('Baltazar', 100, 200, 230);

console.log('----------------');
console.log(meuMago);

console.log('----------------');
console.log(meuMago.receberDano(70));
console.log(meuMago.exibirStatus());
