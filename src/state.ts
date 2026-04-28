import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";

export type State = {
    rl: Interface;
    commandsRegistry: Record<string, CLICommand>;
};

export type CLICommand = {
    name: string;
    description: string;
    //callback: (commands: Record<string, CLICommand>) => void;
    callback: (state: State) => void;
};

export function initState(): State {
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > "
        }),
        commandsRegistry: getCommands(),
    }
}
