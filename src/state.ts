import { createInterface, type Interface } from "readline"
import { getCommands } from "./command_registry.js";
import { PokeAPI } from "./pokeapi.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
}

export interface State {
    interface: Interface,
    commands: Record<string, CLICommand>,
    PokeAPI: PokeAPI,
    nextLocationsURL: string,
    prevLocationsURL: string,
    pokedex: Record<string, object>,
}

export function initState(): State {
    const rl = createInterface(
        {
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > "
        });

    return {
        interface: rl,
        commands: getCommands(),
        PokeAPI: new PokeAPI(),
        nextLocationsURL: "",
        prevLocationsURL: "",
        pokedex: {}
    }
}