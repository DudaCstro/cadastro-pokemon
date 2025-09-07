

const Pokedex=PokemonDAO.recuperar()

for (let i=0; i< Pokedex.length; i++){
    document.getElementById("pokemon")
    .innerHTML+=JSON.stringify(Pokedex[i]) + "<br/>"
}