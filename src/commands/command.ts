import { type CLICommand } from "../state";
import { commandCatch } from "./catch";
import { commandExit } from "./exit";
import { commandExplore } from "./explore";
import { commandHelp } from "./help";
import { commandInspect } from "./inspect";
import { commandMap, commandMapb } from "./map";
import { commandPokedex } from "./pokedex";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Displays the next 20 map",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 map",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "Explores a map",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catches a pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspects a captured pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Displays your pokedex",
      callback: commandPokedex,
    },
  };
}
