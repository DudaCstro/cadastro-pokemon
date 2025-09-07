class PokemonDAO{
    #Pokedex;
    constructor(){
        const Estoque = this.recuperar();
        if(Estoque){
            this.#Pokedex=Estoque;
        }
        else{
            this.#Pokedex=[];
            this.gravar();
        }
    }
    get Pokedex(){
        return this.#Pokedex;
    }
    set Pokedex(novoPokedex){
        this.#Pokedex=novoPokedex;
    }

    gravar(){
        localStorage.setItem('Pokedex', JSON.stringify(this.#Pokedex));
    }
    recuperar(){
        return this.#Pokedex=JSON.parse(localStorage.getItem('Pokedex'));
    }
    adicionarPokemon(pokemon){
        mensagem();
        if (pokemon instanceof Pokemon){
            this.#Pokedex.push(pokemon);    
            this.gravar();
        }
    }
    mensagem(){
        prompt("Pokemon adicionado ao seu Pokedex!");
    }
}