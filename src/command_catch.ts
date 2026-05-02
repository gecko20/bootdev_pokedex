import { CLICommand, State } from "./state.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export async function commandCatch(state: State, ...args: string[]) {
    if(args.length != 1) {
        console.log("command 'catch' expects exactly one argument");
        for(let arg of args) {
            console.log(arg);
        }
        return;
    }

    let pokemon: Pokemon = await state.pokeAPI.fetchPokemon(args[0]);


    console.log(`Throwing a Pokeball at ${pokemon.name}...`);

    const K = 55;
    const rawChance = K / (pokemon.base_experience);
    const chance = Math.max(0.05, Math.min(0.95, rawChance));


    if(Math.random() < chance) {
        // We caught the pokemon
        state.pokedex[pokemon.name] = pokemon;
        console.log(`${pokemon.name} was caught!`);
    } else {
        console.log(`${pokemon.name} escaped!`);
    }
};


//export type Pokemon = {
//  abilities: Ability[];
//  base_experience: number;
//  cries: Cries;
//  forms: Form[];
//  game_indices: Index[];
//  height: number;
//  held_items: HeldItem[];
//  id: number;
//  is_default: boolean;
//  location_area_encounters: string;
//  moves: Mfe[];
//  name: string;
//  order: number;
//  past_abilities: PastAbility[];
//  past_stats: PastStat[];
//  past_types: any[];
//  species: Species;
//  sprites: Sprites;
//  stats: Stat3[];
//  types: Type[];
//  weight: number;
//};
