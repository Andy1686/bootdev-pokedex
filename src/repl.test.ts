import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: " hello world ",
    expected: ["hello", "world"],
  },
  {
    input: "hello world",
    expected: ["hello", "world"],
  },
  {
    input: "hello world ",
    expected: ["hello", "world"],
  },
  {
    input: "",
    expected: [],
  },
  {
    input: "\n",
    expected: [],
  },
  {
    input: "yes no maybe",
    expected: ["yes", "no", "maybe"],
  },
  {
    input: `
			yes
			no
			maybe
			`,
    expected: ["yes", "no", "maybe"],
  },
  {
    input: "HELLO WORLD",
    expected: ["hello", "world"],
  },
  {
    input: `
			HELLO
			WORLD
			`,
    expected: ["hello", "world"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected ${expected}`, () => {
    const actual = cleanInput(input);

    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
