import * as readline from "readline";
import { getCommands } from "./command.js";
import { CLICommand, State, initState } from "./state.js";

export async function startREPL() {
    let state = initState();

    state.rl.prompt();

    state.rl.on("line", async (input: string) => {
        let inputWords = cleanInput(input);

        if(inputWords.length === 0) {
            state.rl.prompt();
        } else {
            //console.log(`Your command was: ${inputWords[0]}`);
            const availableCommands = getCommands();

            try {
                const command = availableCommands[inputWords[0]];

                if(command === undefined) {
                    console.log("Unknown command");
                } else {
                    // TODO: try-catch for network errors
                    await command.callback(state, ...inputWords.slice(1));
                }
            } catch (e) {
                console.log(e);
            }
            

            state.rl.prompt();
        }
    });

}

export function cleanInput(input: string): string[] {
    let newStr = input.trim().toLowerCase();
    if(!newStr) return [];

    return newStr.split(/\s+/);
}
