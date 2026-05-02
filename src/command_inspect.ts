import { CLICommand, State } from "./state.js";
import { Pokemon, Stat3, Stat4, Type } from "./pokeapi.js";

export async function commandInspect(state: State, ...args: string[]) {
    if(args.length != 1) {
        console.log("command 'inspect' expects exactly one argument");
        for(let arg of args) {
            console.log(arg);
        }
        return;
    }

    //let pokemon: Pokemon = await state.pokeAPI.fetchPokemon(args[0]);
    let pokemon: Pokemon = state.pokedex[args[0]];

    if(!pokemon) {
        console.log(`you have not caught that pokemon`);
    } else {
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log(`Stats:`);
        //console.log(`\t-hp: ${pokemon.stats.}`);
        for(const stat of pokemon.stats) {
            console.log(`\t- ${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log(`Types:`);
        for(const t of pokemon.types) {
            console.log(`\t- ${t.type.name}`);
        }
    }
};

