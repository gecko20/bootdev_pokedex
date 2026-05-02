import { CLICommand, State } from "./state.js";
import { Pokemon } from "./pokeapi.js";

export async function commandPokedex(state: State) {
    console.log(`Your Pokedex:`);

    for(const [name, pokemon] of Object.entries(state.pokedex)) {
        console.log(`- ${name}`);
    }
};
