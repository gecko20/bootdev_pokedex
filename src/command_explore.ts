import { CLICommand, State } from "./state.js";
import { PokeAPI, Location,  } from "./pokeapi.js";

export async function commandExplore(state: State, ...args: string[]) {
    if(args.length != 1) {
        console.log("command 'explore' expects exactly one argument");
        for(let arg of args) {
            console.log(arg);
        }
        return;
    }

    let result: Location = await state.pokeAPI.fetchLocation(args[0]);

    for(let encounter of result.pokemon_encounters) {
        console.log(encounter.pokemon.name);
    }
};
