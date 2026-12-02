import * as _sp from "../../utils/Parsers/StringParser";

describe("sanitizeWord", () => {
    test("empty string token returns empty string", () => {
        expect(_sp.sanitizeWord("")).toEqual("");
    });
});
