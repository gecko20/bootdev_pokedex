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
//
//
//export interface Stat3 {
//  base_stat: number
//  effort: number
//  stat: Stat4
//}
//
//export interface Stat4 {
//  name: string
//  url: string
//}
//
//export interface Type {
//  slot: number
//  type: Type2
//}
//
//export interface Type2 {
//  name: string
//  url: string
//}
