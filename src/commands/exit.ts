import { type CLICommandCallback } from "../state";

export const commandExit: CLICommandCallback = async (state) => {
  console.log("Closing the Pokedex... Goodbye!");

  state.readlineInterface.close();
	process.exit(0);
};
