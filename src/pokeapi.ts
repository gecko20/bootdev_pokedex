import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private static readonly locationArea = "location-area";

    private myCache: Cache;

    constructor(cacheInterval: number) {
        this.myCache = new Cache(cacheInterval);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ?? `${PokeAPI.baseURL}/${PokeAPI.locationArea}/`;

        const cachedEntry = this.myCache.get<ShallowLocations>(url);

        if(!cachedEntry) {
            const response = await fetch(url);
            if(!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result: ShallowLocations = await response.json();

            this.myCache.add<ShallowLocations>(url, result);

            return result;
        } else {
            return cachedEntry;
        }
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/${PokeAPI.locationArea}/${locationName}`;

        const cachedEntry = this.myCache.get<Location>(url);

        if(!cachedEntry) {
            const response = await fetch(url);
            if(!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result: Location = await response.json();

            this.myCache.add<Location>(url, result);

            return result;
        } else {
            return cachedEntry;
        }
    }
}

// Returned when the location area API is called without an id (paginated list of locations)
export type ShallowLocations = {
    count: number;
    next?: string;
    previous?: string;
    results: ShallowLocationsResult[];
}

export type ShallowLocationsResult = {
    name: string;
    url: string;
};

// Returned when the location area API is called with an id
export type Location = {
    encounter_method_rates: EncounterMethodRate[];
    game_index: number;
    id: number;
    location: InnerLocation;
    name: string;
    names: Name[];
    pokemon_encounters: PokemonEncounter[];
};

export interface EncounterMethodRate {
  encounter_method: EncounterMethod
  version_details: VersionDetail[]
}

export interface EncounterMethod {
  name: string
  url: string
}

export interface VersionDetail {
  rate: number
  version: Version
}

export interface Version {
  name: string
  url: string
}

export interface InnerLocation {
  name: string
  url: string
}

export interface Name {
  language: Language
  name: string
}

export interface Language {
  name: string
  url: string
}

export interface PokemonEncounter {
  pokemon: Pokemon
  version_details: VersionDetail2[]
}

export interface Pokemon {
  name: string
  url: string
}

export interface VersionDetail2 {
  encounter_details: EncounterDetail[]
  max_chance: number
  version: Version2
}

export interface EncounterDetail {
  chance: number
  condition_values: any[]
  max_level: number
  method: Method
  min_level: number
}

export interface Method {
  name: string
  url: string
}

export interface Version2 {
  name: string
  url: string
}
