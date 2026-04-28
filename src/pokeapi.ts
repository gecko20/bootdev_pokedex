export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private static readonly locationArea = "location-area";

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ?? `${PokeAPI.baseURL}/${PokeAPI.locationArea}/`;
        const response = await fetch(url);
        if(!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result: ShallowLocations = await response.json();

        return result;
    }

    async fetchLocation(locationName: string): Promise<Location> {
        // TODO
        return {};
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
    // TODO
};

