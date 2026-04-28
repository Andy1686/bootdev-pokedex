import { CLICommandCallback } from "../state";

export const commandCatch: CLICommandCallback = async (state, ...args) => {
  const pokemonName = args[0];

  if (pokemonName == null) {
    console.log("You must provide a pokemon name");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeApi.fetchPokemon(pokemonName);

    const chance = Math.random() * pokemon.base_experience;

    if (chance < 30) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex[pokemonName] = pokemon;
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (error) {
    console.error("Error when catching a pokemon", error);
  }
};
