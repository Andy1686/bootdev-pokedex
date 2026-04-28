import { CLICommandCallback } from "../state";

/**
 * Inpects a captured pokemon
 *
 * if no pokemon is provided, it will list all captured pokemon
 */
export const commandPokedex: CLICommandCallback = async (state) => {
  const pokemonsNames = Object.keys(state.pokedex);
  console.log(`Your Pokedex [${pokemonsNames.length}] : `);
  for (const pokemonName of pokemonsNames) {
    console.log(`- ${pokemonName}`);
  }
};
