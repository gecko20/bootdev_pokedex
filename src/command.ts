import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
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
        catch: {
            name: "catch",
            description: "Attempts to catch the given pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspects a caught pokemon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Prints out all pokemon that you caught",
            callback: commandPokedex,
        },
        // Add more commands
    };
}
