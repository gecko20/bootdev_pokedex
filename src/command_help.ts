import { getCommands } from "./command.js";
import { CLICommand, State } from "./state.js";

export async function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");

    for(const command of Object.values(state.commandsRegistry)) {
        console.log(`${command.name}: ${command.description}`);
    }
};
