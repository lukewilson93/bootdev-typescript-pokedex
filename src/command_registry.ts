import type { CLICommand } from "./state.js";
import { commandExit } from "./commands/command_exit.js";
import { commandHelp } from "./commands/command_help.js";
import { commandMap } from "./commands/command_map.js";
import { commandMapb } from "./commands/command_mapb.js";
import { commandExplore } from "./commands/command_explore.js";
import { commandCatch } from "./commands/command_catch.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex.",
            callback: commandExit
        },
        help: {
            name: "help",
            description: "Displays all available commands.",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Shows the next 20 locations from PokeAPI (if available).",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Shows the previous 20 locations from PokeAPI (if available).",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Lists the pokemon for a given area.",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Catches a pokemon and stores it in your pokedex.",
            callback: commandCatch,
        }
    }
}