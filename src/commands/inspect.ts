import { CLICommandCallback } from "../state";

/**
 * Inpects a captured pokemon
 *
 * if no pokemon is provided, it will list all captured pokemon
 */
export const commandInspect: CLICommandCallback = async (state, ...args) => {
  const pokemonName = args[0];

  if (pokemonName == null) {
    console.log("Please provide a pokemon name");
  } else {
    const pokemon = state.pokedex[pokemonName];
    if (pokemon == null) {
      console.log("you have not caught that pokemon");
    } else {
      console.log(`Name: ${pokemon.name}`);
      console.log(`Height: ${pokemon.height}`);
      console.log(`Weight: ${pokemon.weight}`);
      console.log("Stats:");
      for (const stat of pokemon.stats) {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
      }
      console.log("Types:");
      for (const type of pokemon.types) {
        console.log(`  - ${type.type.name}`);
      }
    }
  }
};
