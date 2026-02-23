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

    atacar(alvo) {
        const danoTotal = this.poderDeAtaque + this.forcaFisica;

        return `${this.nome} aplica um golpe de espada brutal. ${alvo.receberDano(danoTotal)}`
    }
}

const meuGuerreiro = new Guerreiro('Gladiador das Chamas', 100, 500, 220);


class Mago extends Personagem {
    constructor(nome, poderDeAtaque, hpInicial, poderMagico) {
        super(nome, poderDeAtaque, hpInicial);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const danoTotal = this.poderDeAtaque + this.poderMagico * 2;

        return `${this.nome} desfere um golpe mágico brutal. ${alvo.receberDano(danoTotal)}`;
    }
}

const meuMago = new Mago('Baltazar', 100, 800, 230);

console.log('-------Batalha---------');
console.log(meuGuerreiro.atacar(meuMago));
console.log(meuMago.atacar(meuGuerreiro));
