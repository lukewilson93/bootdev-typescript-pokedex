import { initState } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.toLowerCase().trim().split(" ");
}

export async function startREPL() {
    const state = initState();

    state.interface.prompt();
    state.interface.on("line", async (input) => {
        const inputCommands = cleanInput(input);

        if (inputCommands.length === 0) {
            state.interface.prompt();
        }

        if (inputCommands[0] in state.commands) {
            try {
                await state.commands[inputCommands[0]].callback(state, ...inputCommands);
            } catch (error) {
                console.error(error);
            }
        } else {
            console.log("Could not find any commands by that name...");
        }

        state.interface.prompt();
    })
}