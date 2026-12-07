const FRACTION_MAP: Record<string, number> = {
    "¼": 0.25,
    "½": 0.5,
    "¾": 0.75,
    "⅓": 1 / 3,
    "⅔": 2 / 3,
    "⅕": 0.2,
    "⅖": 0.4,
    "⅗": 0.6,
    "⅘": 0.8,
    "⅙": 1 / 6,
    "⅚": 5 / 6,
    "⅛": 0.125,
    "⅜": 0.375,
    "⅝": 0.625,
    "⅞": 0.875,
    "⅐": 1 / 7,
    "⅑": 1 / 9,
    "⅒": 1 / 10,
};
const UNICODE_FRACTION_CHARS = Object.keys(FRACTION_MAP).join("");
const UNICODE_FRACTION_REGEX = new RegExp(`^(-?)(\\d+)?\\s*([${UNICODE_FRACTION_CHARS}])$`);

/**
 * Normalizes an individual token or text fraction into a clean floating-point number
 *
 * @param token - Token string to be parsed for float value
 * @returns Float value represented by token. Returns 0 if unable to parse.
 */
export function parseNumericToken(token: string): number {
    let normalizedNumericToken = fractionUnicodeToDecimal(token);
    // Matches standard decimal number representations (e.g. 2, 1.50, 0.25)
    if (/^-?(\d+(\.\d+)?|\.\d+)$/.test(normalizedNumericToken)) {
        return parseFloat(normalizedNumericToken);
    }
    // Matches fracitonal number representation (e.g. 1/2)
    if (/^-?(\d+\/\d+)$/.test(normalizedNumericToken)) {
        const [numerator = "", denominator = ""] = normalizedNumericToken.split("/");
        const parsedDenominator = parseFloat(denominator);

        // Return 0 if denominator is 0 (e.g. 1/0)
        return parsedDenominator == 0 ? 0 : parseFloat(numerator) / parsedDenominator;
    }

    return 0;
}

/**
 * Converts the unicode fractions of a string into their decimal numeric equivalent
 *
 * @param str - The string containing a unicode fraction
 * @returns A copy of str with unicode fractions as numeric decimal representations
 */
function fractionUnicodeToDecimal(str: string): string {
    const unicodeMatch = str.match(UNICODE_FRACTION_REGEX);
    if (!unicodeMatch) {
        return str;
    }
    const [, sign = "", integer = "0", fractionChar = ""] = unicodeMatch;
    const fractionValue = FRACTION_MAP[fractionChar] ?? 0;
    const numericValue = parseInt(integer, 10) + fractionValue;
    const convertedString = `${sign}${numericValue}`;

    return convertedString;
}
