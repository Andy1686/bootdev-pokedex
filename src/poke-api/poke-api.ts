import { LocationArea, ShallowLocationArea } from "./location-area";
import { Cache } from "./pokecache";
import { Pokemon } from "./pokemon";

type LocationsResult = {
  count: number;
  next: string | null;
  previous: string | null;
  results: ShallowLocationArea[];
};

export class PokeApi {
  static readonly #baseURL = "https://pokeapi.co/api/v2";

  // 10 minutes
  #cache = new Cache(1000 * 60 * 10);

  async fetchLocations(offset = 0, limit = 20) {
    const url = `${PokeApi.#baseURL}/location-area?limit=${limit}&offset=${offset}`;

    const cached = this.#cache.get(url);
    if (cached != null) {
      return cached as LocationsResult;
    }

    try {
      const response = await fetch(url);

      const data = (await response.json()) as LocationsResult;

      this.#cache.add(url, data);

      return data;
    } catch (error) {
      console.error("Error when fetching locations", error);
    }

    return null;
  }

  async fetchLocation(locationName: string) {
    const url = `${PokeApi.#baseURL}/location-area/${locationName}`;

    const cached = this.#cache.get(url);
    if (cached != null) {
      return cached as LocationArea;
    }

    const response = await fetch(url);
    const data = (await response.json()) as LocationArea;

    this.#cache.add(url, data);

    return data;
  }

  async fetchPokemon(pokemonName: string) {
    const url = `${PokeApi.#baseURL}/pokemon/${pokemonName}/`;

    const cached = this.#cache.get(url);
    if (cached != null) {
      return cached as Pokemon;
    }

    const response = await fetch(url);
    const data = (await response.json()) as Pokemon;

    this.#cache.add(url, data);

    return data;
  }
}
