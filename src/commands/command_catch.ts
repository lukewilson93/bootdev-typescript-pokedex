import { State } from "../state.js";

export async function commandCatch(state: State, ...args: string[]) {
    console.log(`Throwing a Pokeball at ${args[1]}...`);

    // add random chance to catch
    const pokemonData = await state.PokeAPI.fetchPokemon(args[1]);

    state.pokedex[args[1]] = pokemonData;
    console.log(`Caught ${args[1]}`);
}