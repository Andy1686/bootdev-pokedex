import { CLICommandCallback } from "../state";

export const commandExplore: CLICommandCallback = async (state, ...args) => {
  const place = args[0];

  if (place == null || place.length === 0) {
    console.log("Please provide a place to explore");
    return;
  }

  console.log(`Exploring ${place}...`);

  try {
    const location = await state.pokeApi.fetchLocation(place);

    const pokemons = location.pokemon_encounters.map((pe) => pe.pokemon.name);

    console.log("Found Pokemon: ");
    for (const pokemon of pokemons) {
      console.log(` - ${pokemon}`);
    }
  } catch (error) {
    console.error(`Error when exploring ${place}`, error);
  }
};
