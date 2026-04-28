import { type CLICommandCallback } from "../state";

export const commandHelp: CLICommandCallback = async (state) => {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:");
  console.log("");

  for (const command of Object.values(state.commands)) {
    console.log(`${command.name}: ${command.description}`);
  }
};
