import type { State } from "src/state.js";

export async function commandExit(state: State): Promise<void> {
    console.log("Closing the Pokedex... Goodbye!");
    state.interface.close();
    process.exit(0);
}