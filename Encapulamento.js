class Personagem {
    #hp;

    constructor(nome, poderDeAtaque, hpInicial) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.#hp = hpInicial;
    }

    receberDano(valor) {
        this.#hp -= valor

        if (this.#hp < 0) {
            this.#hp = 0;
        }

        return `${this.nome} recebeu ${valor} de dano. Pontos de vida atual: ${this.#hp}`
    }

    exibirStatus() {
        if (this.#hp <= 0) {
            return `Personagem derrotado. Pontos de vida: ${this.#hp} `
        } else {
            return `Personagem vivo. Pontos de vida: ${this.#hp}`
        }
    }
}


const meuPersonagem = new Personagem('Ash', 100, 200);

console.log(meuPersonagem);
console.log("--------------");

console.log(meuPersonagem.receberDano(50));
console.log(meuPersonagem.exibirStatus());
