import { initState } from "./state";

export function cleanInput(input: string): string[] {
  return input
    .split(/\s+/)
    .filter((s) => s.length > 0)
    .map((s) => s.toLowerCase());
}

export function startREPL() {
  const state = initState();

  state.readlineInterface.prompt();

  state.readlineInterface.on("line", async (line) => {
    const clean = cleanInput(line);

    const cmd = clean[0];
    const args = clean.slice(1);

    if (cmd in state.commands) {
      try {
        await state.commands[cmd].callback(state, ...args);
      } catch (error) {
        console.error(`Error when executing command ${cmd}`, error);
      }
      if (cmd !== "exit") {
        state.readlineInterface.prompt();
      }
    } else {
      console.log(`Unknown command: ${cmd}`);
      state.readlineInterface.prompt();
    }
  });
}
