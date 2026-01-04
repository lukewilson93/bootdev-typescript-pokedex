import { State } from "../state";

export async function commandExplore(state: State, ...args: string[]) {
    await state.PokeAPI.fetchEncounters(args[1])
        .then((res) => {
            res.pokemon_encounters?.map((entry: any) => {
                console.log(entry.pokemon.name);
            })
        })
}