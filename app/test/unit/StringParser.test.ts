import * as _sp from "../../utils/Parsers/StringParser";

describe("sanitizeWord", () => {
    test("empty string token returns empty string", () => {
        expect(_sp.sanitizeWord("")).toEqual("");
    });

    test("lowercase word returns itself", () => {
        expect(_sp.sanitizeWord("hello")).toEqual("hello");
    });

    test("uppercase string returns lowercase equivalent", () => {
        expect(_sp.sanitizeWord("HELLO")).toEqual("hello");
    });

    test("returns string with trailing and preceding spaces removed", () => {
        expect(_sp.sanitizeWord("   test  ")).toEqual("test");
    });

    test("returns string with punctuations removed", () => {
        expect(_sp.sanitizeWord("!?.,()test!.?(),")).toEqual("test");
    });

    test("returns string with special characters removed", () => {
        expect(_sp.sanitizeWord("$%)!@test_=-_!!+_-%")).toEqual("test");
    });
});

describe("findUnitKey", () => {
    test("invalid tokens return null", () => {
        expect(_sp.findUnitKey("")).toEqual(null);
        expect(_sp.findUnitKey("test")).toEqual(null);
        expect(_sp.findUnitKey("gramj")).toEqual(null);
    });

    test("valid unit label returns unit label", () => {
        expect(_sp.findUnitKey("g")).toEqual("g");
        expect(_sp.findUnitKey("tsp")).toEqual("tsp");
        expect(_sp.findUnitKey("fl oz")).toEqual("fl oz");
    });

    test("valid case-insensitive unit label returns unit label", () => {
        expect(_sp.findUnitKey("G")).toEqual("g");
        expect(_sp.findUnitKey("Tsp")).toEqual("tsp");
        expect(_sp.findUnitKey("Fl Oz")).toEqual("fl oz");
    });

    test("valid unit alias returns unit label", () => {
        expect(_sp.findUnitKey("grams")).toEqual("g");
        expect(_sp.findUnitKey("g.")).toEqual("g");
        expect(_sp.findUnitKey("gram")).toEqual("g");
        expect(_sp.findUnitKey("ozs.")).toEqual("oz");
        expect(_sp.findUnitKey("ounces")).toEqual("oz");
        expect(_sp.findUnitKey("oz.")).toEqual("oz");
        expect(_sp.findUnitKey("count")).toEqual("pcs");
        expect(_sp.findUnitKey("whole")).toEqual("pcs");
        expect(_sp.findUnitKey("individual")).toEqual("pcs");
    });

    test("valid case-insensitive unit alias returns unit label", () => {
        expect(_sp.findUnitKey("Grams")).toEqual("g");
        expect(_sp.findUnitKey("G.")).toEqual("g");
        expect(_sp.findUnitKey("Gram")).toEqual("g");
        expect(_sp.findUnitKey("Ozs.")).toEqual("oz");
        expect(_sp.findUnitKey("Ounces")).toEqual("oz");
        expect(_sp.findUnitKey("Oz.")).toEqual("oz");
        expect(_sp.findUnitKey("Count")).toEqual("pcs");
        expect(_sp.findUnitKey("Whole")).toEqual("pcs");
        expect(_sp.findUnitKey("Individual")).toEqual("pcs");
    });
});
