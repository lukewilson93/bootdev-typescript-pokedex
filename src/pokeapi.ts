import { Cache } from "./pokecache.js";

export class PokeAPI {
    private readonly baseURL: string = "https://pokeapi.co/api/v2"
    #cache: Cache

    constructor() {
        this.#cache = new Cache(10000)
    }

    // This could easily be refactored to a single function, with it calling
    // different endpoints based on what's passed.

    async fetchLocations(pageUrl?: string): Promise<ShallowLocations> {
        const url = pageUrl || `${this.baseURL}/location`;
        const cachedItem = this.#cache.get(url);

        if (cachedItem) return cachedItem as ShallowLocations;

        return await fetch(url).then((res) => {
            const data = res.json();
            this.#cache.add(url, data);
            return data;
        });
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${this.baseURL}/location/${locationName}`;
        const cachedItem = this.#cache.get(url);

        if (cachedItem) return cachedItem as Location

        return fetch(url).then((res) => {
            const data = res.json();
            this.#cache.add(url, data);
            return data;
        })
    }

    async fetchEncounters(locationName: string): Promise<any> {
        const url = `${this.baseURL}/location-area/${locationName}`;
        const cachedItem = this.#cache.get(url);

        if (cachedItem) return cachedItem as any;

        return fetch(url).then((res) => {
            const data = res.json();
            this.#cache.add(url, data);
            return data;
        })
    }

    async fetchPokemon(pokemonName: string): Promise<any> {
        const url = `${this.baseURL}/pokemon/${pokemonName}`;
        const cachedItem = this.#cache.get(url);

        if (cachedItem) return cachedItem as any;

        return fetch(url).then((res) => {
            const data = res.json();
            this.#cache.add(url, data);
            return data;
        })
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: any;
    results: Location[];
}

export type Location = {
    name: string;
    url: string;
}