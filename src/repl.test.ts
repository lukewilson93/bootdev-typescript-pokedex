import { cleanInput } from "../src/repl"
import { describe, test, expect } from "vitest"

describe.each([
    {
        input: "Hello World",
        expected: ["hello", "world"]
    },
    {
        input: "PikacHU ChaRMANDER ",
        expected: ["pikachu", "charmander"]
    },
    {
        input: "    many whitespace   ",
        expected: ["many", "whitespace"]
    }
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected ${expected}`, () => {
        const actual = cleanInput(input);

        expect(actual).toHaveLength(expected.length);
        for (const i in expected) {
            expect(actual[i]).toBe(expected[i]);
        }
    })
})