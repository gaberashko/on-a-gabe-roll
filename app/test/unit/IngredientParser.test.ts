import Big from "big.js";
import { parseIngredient } from "../../utils/Parsers/IngredientParser";

const INGREDIENT_PROPERTIES = ["name", "quantity", "unit"];
const EMPTY_INGREDIENT = { name: "", quantity: 0, unit: "" };

describe("parseIngredient", () => {
    test("empty string returns empty ingredient data", () => {
        expect(parseIngredient("")).toEqual(EMPTY_INGREDIENT);
    });
});
