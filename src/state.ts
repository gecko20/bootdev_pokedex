import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
    rl: Interface;
    commandsRegistry: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL?: string;
    prevLocationsURL?: string;
};

export type CLICommand = {
    name: string;
    description: string;
    //callback: (commands: Record<string, CLICommand>) => void;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > "
        }),
        commandsRegistry: getCommands(),
        pokeAPI: new PokeAPI(2000),
    }
}
