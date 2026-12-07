import { parse } from "node:path";
import { parseNumericToken } from "../../utils/Parsers/NumericTokenParser";

describe("parseNumericToken", () => {
    test("empty string returns empty 0", () => {
        expect(parseNumericToken("")).toEqual(0);
    });

    test("character strings return 0", () => {
        expect(parseNumericToken("hello world")).toEqual(0);
        expect(parseNumericToken("six")).toEqual(0);
        expect(parseNumericToken("-")).toEqual(0);
    });

    test("string with numbers and letters returns 0", () => {
        expect(parseNumericToken("5a")).toEqual(0);
        expect(parseNumericToken("1 2 9")).toEqual(0);
        expect(parseNumericToken(".8%")).toEqual(0);
    });

    describe("decimal parsing", () => {
        test("integer string parsed", () => {
            expect(parseNumericToken("0")).toEqual(0);
            expect(parseNumericToken("5")).toEqual(5);
            expect(parseNumericToken("1")).toEqual(1);
            expect(parseNumericToken("-5")).toEqual(-5);
        });

        test("decimal string parsed", () => {
            expect(parseNumericToken("0.0")).toEqual(0);
            expect(parseNumericToken("2.3")).toEqual(2.3);
            expect(parseNumericToken("1.75")).toEqual(1.75);
            expect(parseNumericToken(".25")).toEqual(0.25);
            expect(parseNumericToken("-0.5")).toEqual(-0.5);
        });

        test("incorrectly formatted number returns 0", () => {
            expect(parseNumericToken("1.5.2")).toEqual(0);
            expect(parseNumericToken("-.9.4")).toEqual(0);
        });
    });

    describe("standard fraction parsing", () => {
        test("proper fractions parsed", () => {
            expect(parseNumericToken("0/1")).toEqual(0);
            expect(parseNumericToken("1/2")).toEqual(0.5);
            expect(parseNumericToken("3/4")).toEqual(0.75);
            expect(parseNumericToken("1/8")).toEqual(0.125);
        });

        test("negative fractions parsed", () => {
            expect(parseNumericToken("-0/1")).toEqual(-0);
            expect(parseNumericToken("-1/2")).toEqual(-0.5);
            expect(parseNumericToken("-3/4")).toEqual(-0.75);
            expect(parseNumericToken("-1/8")).toEqual(-0.125);
        });

        test("improper fractions parsed", () => {
            expect(parseNumericToken("5/2")).toEqual(2.5);
            expect(parseNumericToken("-9/2")).toEqual(-4.5);
            expect(parseNumericToken("7/4")).toEqual(1.75);
        });

        test("repeating decimal fractions parsed", () => {
            expect(parseNumericToken("1/3")).toBeCloseTo(0.333);
            expect(parseNumericToken("2/3")).toBeCloseTo(0.666);
            expect(parseNumericToken("-2/3")).toBeCloseTo(-0.666);
        });

        test("incorrectly formatted fractions return 0", () => {
            expect(parseNumericToken("1/2/3")).toEqual(0);
            expect(parseNumericToken("/5")).toEqual(0);
            expect(parseNumericToken("2/")).toEqual(0);
        });

        test("denominator of 0 returns 0", () => {
            expect(parseNumericToken("1/0")).toEqual(0);
            expect(parseNumericToken("5/00")).toEqual(0);
            expect(parseNumericToken("-10/0.0")).toEqual(0);
            expect(parseNumericToken("-0/0.0.")).toEqual(0);
        });
    });

    describe("unicode fraction parsing", () => {
        test("standard exact unicode fractions parsed", () => {
            expect(parseNumericToken("½")).toBe(0.5);
            expect(parseNumericToken("¼")).toBe(0.25);
            expect(parseNumericToken("¾")).toBe(0.75);
            expect(parseNumericToken("⅕")).toBe(0.2);
            expect(parseNumericToken("⅖")).toBe(0.4);
            expect(parseNumericToken("⅗")).toBe(0.6);
            expect(parseNumericToken("⅘")).toBe(0.8);
            expect(parseNumericToken("⅛")).toBe(0.125);
            expect(parseNumericToken("⅜")).toBe(0.375);
            expect(parseNumericToken("⅝")).toBe(0.625);
            expect(parseNumericToken("⅞")).toBe(0.875);
            expect(parseNumericToken("⅒")).toBe(0.1);
            expect(parseNumericToken("↉")).toBe(0);
        });

        test("repeating decimal unicode fractions parsed", () => {
            expect(parseNumericToken("⅓")).toBeCloseTo(1 / 3, 5);
            expect(parseNumericToken("⅔")).toBeCloseTo(2 / 3, 5);
            expect(parseNumericToken("⅙")).toBeCloseTo(1 / 6, 5);
            expect(parseNumericToken("⅚")).toBeCloseTo(5 / 6, 5);
            expect(parseNumericToken("⅐")).toBeCloseTo(1 / 7, 5);
            expect(parseNumericToken("⅑")).toBeCloseTo(1 / 9, 5);
        });

        test("negative unicode fractions parsed", () => {
            expect(parseNumericToken("-½")).toBe(-0.5);
            expect(parseNumericToken("-¼")).toBe(-0.25);
            expect(parseNumericToken("-¾")).toBe(-0.75);
            expect(parseNumericToken("-⅛")).toBe(-0.125);
            expect(parseNumericToken("-↉")).toBe(0);
        });

        // TODO: Implement this behavior if relevant V
        // test("mixed unicode fractions parsed", () => {
        //     expect(parseNumericToken("1½")).toBe(1.5);
        //     expect(parseNumericToken("2¾")).toBe(2.75);
        //     expect(parseNumericToken("10⅛")).toBe(10.125);
        //     expect(parseNumericToken("1½")).toBe(1.5);
        //     expect(parseNumericToken("2¾")).toBe(2.75);
        //     expect(parseNumericToken("-1½")).toBe(-1.5);
        //     expect(parseNumericToken("-2¾")).toBe(-2.75);
        //     expect(parseNumericToken("-1½")).toBe(-1.5);
        //     expect(parseNumericToken("-2¾")).toBe(-2.75);
        // });
    });
});
