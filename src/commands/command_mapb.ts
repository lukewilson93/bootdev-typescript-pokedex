import { ShallowLocations, Location } from "../pokeapi.js";
import { State } from "../state.js";

export async function commandMapb(state: State): Promise<void> {
    if (!state.prevLocationsURL) {
        throw new Error("You're on the first page of results.");
    }
    await state.PokeAPI.fetchLocations(state.prevLocationsURL)
        .then((locations: ShallowLocations) => {
            state.nextLocationsURL = locations.next;
            state.prevLocationsURL = locations.previous;

            locations.results.forEach((location: Location) => {
                console.log(location.name);
            });
        });
}