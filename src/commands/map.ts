import { CLICommandCallback } from "../state";

const pageSize = 20;

export const commandMap: CLICommandCallback = async (state) => {
  const locations = await state.pokeApi.fetchLocations(
    state.nextLocationOffset,
    pageSize,
  );

  state.previousLocationsOffset = state.nextLocationOffset;
  state.nextLocationOffset = state.nextLocationOffset + pageSize;

  if (locations != null) {
    for (const location of locations.results) {
      console.log(location.name);
    }
  }
};

export const commandMapb: CLICommandCallback = async (state) => {
  if (state.previousLocationsOffset - pageSize < 0) {
    console.log("You're on the first page");
    return;
  }

  const locations = await state.pokeApi.fetchLocations(
    state.previousLocationsOffset - pageSize,
    pageSize,
  );

  state.nextLocationOffset = state.previousLocationsOffset;
  state.previousLocationsOffset = state.previousLocationsOffset - pageSize;

  if (locations != null) {
    for (const location of locations.results) {
      console.log(location.name);
    }
  }
};
