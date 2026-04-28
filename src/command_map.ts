import { CLICommand, State } from "./state.js";
import { PokeAPI, ShallowLocations, ShallowLocationsResult } from "./pokeapi.js";

export async function commandMap(state: State) {
    let results: ShallowLocations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);

    state.prevLocationsURL = results.previous;
    state.nextLocationsURL = results.next;

    for(let result of results.results) {
        console.log(result.name);
    }
};

export async function commandMapb(state: State) {
    if(!state.prevLocationsURL) {
        console.log("you're on the first page");
        return;
    }

    let results: ShallowLocations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);

    state.prevLocationsURL = results.previous;
    state.nextLocationsURL = results.next;

    for(let result of results.results) {
        console.log(result.name);
    }
}
