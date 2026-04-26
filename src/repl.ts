import * as readline from "readline";
import { CLICommand, getCommands } from "./command.js";


export function startREPL() {
    let rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });

    rl.prompt();

    rl.on("line", (input: string) => {
        let inputWords = cleanInput(input);

        if(inputWords.length === 0) {
            rl.prompt();
        } else {
            //console.log(`Your command was: ${inputWords[0]}`);
            const availableCommands = getCommands();

            try {
                const command = availableCommands[inputWords[0]];

                if(command === undefined) {
                    console.log("Unknown command");
                } else {
                    command.callback(availableCommands);
                }
            } catch (e) {
                console.log(e);
            }
            

            rl.prompt();
        }
    });

}

export function cleanInput(input: string): string[] {
    let newStr = input.trim().toLowerCase();
    if(!newStr) return [];

    return newStr.split(/\s+/);
}
