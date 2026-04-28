import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./commands/command";
import { stdin, stdout } from "node:process";
import { PokeApi } from "./poke-api/poke-api";
import { Pokemon } from "./poke-api/pokemon";

export type State = {
  commands: Record<string, CLICommand>;
  readlineInterface: Interface;
  pokeApi: PokeApi;
  nextLocationOffset: number;
  previousLocationsOffset: number;
  pokedex: Record<string, Pokemon>;
};

export type CLICommandCallback = (
  state: State,
  ...args: string[]
) => Promise<void>;

export type CLICommand = {
  name: string;
  description: string;
  callback: CLICommandCallback;
};

export function initState(): State {
  const readlineInterface = createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex > ",
  });

  return {
    commands: getCommands(),
    readlineInterface,
    pokeApi: new PokeApi(),
    nextLocationOffset: 0,
    previousLocationsOffset: 0,
    pokedex: {},
  };
}
