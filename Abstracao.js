class Personagem {
    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
    }

    receberDano(valor) {
        return `${this.nome} recebeu ${valor} de dano.`
    }
}

const meuPersonagem = new Personagem("Ash", 100);

console.log(meuPersonagem);

console.log(`${meuPersonagem.receberDano(10)}.`);
