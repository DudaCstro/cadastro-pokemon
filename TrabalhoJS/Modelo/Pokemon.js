class Pokemon{
    #nome;
    #numeropokedex;
    #pc;
    #elemento;

    constructor(nome, numeropokedex, pc, elemento){
        this.#nome = nome;
        this.#numeropokedex = numeropokedex;
        this.pc = pc;
        this.#elemento = elemento;
    }

    get nome(){
        return this.#nome;
    }

    set nome(novoNome){
        this.#nome = novoNome;
    }

    get numeropokedex(){
        return this.#numeropokedex;
    }
    set numeropokedex(novoNumeroPokedex){
        this.#numeropokedex = novoNumeroPokedex;
    }

    get pc(){
        return this.#pc;
    }
    set pc(novopc){
        this.#pc=novopc;
    }
    get elemento(){
        return this.#elemento;
    }
    set elemento(novoElemento){
        this.#elemento= novoElemento;
    }
    
}
