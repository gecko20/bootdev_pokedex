import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { CLICommand } from "./state.js";


export function getCommands(): Record<string, CLICommand> {
    return {
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        map: {
            name: "map",
            description: "Prints out the next 20 locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Prints out the previous 20 locations",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Explores the Pokemon which can be encountered at the provided location",
            callback: commandExplore,
        },
        // Add more commands
    };
}
