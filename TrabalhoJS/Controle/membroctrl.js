var formPokemon = document.getElementById("formPokemon");
formPokemon.onsubmit=validacao()
function validacao(evento) {
    if (formPokemon.checkValidity()) {
    let nome = document.getElementById("nome").value;
    let numeropokedex = document.getElementById("numeropokedex").value;
    let pc = document.getElementById("pc").value;
    let elemento = document.getElementById("elemento").value;
    let pokemon = new Pokemon(nome, numeropokedex, pc, elemento);
    const PokemonDAO = new PokemonDAO();
    PokemonDAO.adicionarPokemon(pokemon);
    }
    else{
        formPokemon.classList.add('was-validated');
    }
    if (nome && numeropokedex && pc && elemento) {
        let pokemon = new Pokedex(nome, numeropokedex, pc, elemento);
        const PokemonDAO= new PokemonDAO();
        PokemonDAO.adicionarPokemon(pokemon);
    }
    else {
        prompt("Favor, preencher corretamente");
    }

    evento.preventDefault();
    evento.stopPropagation();

}
