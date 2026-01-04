import { Location, ShallowLocations } from "../pokeapi.js";
import { State } from "../state.js";

export async function commandMap(state: State): Promise<void> {
    await state.PokeAPI.fetchLocations(state.nextLocationsURL)
        .then((locations: ShallowLocations) => {
            state.nextLocationsURL = locations.next;
            state.prevLocationsURL = locations.previous;

            locations.results.forEach((location: Location) => {
                console.log(location.name);
            });
        });
}