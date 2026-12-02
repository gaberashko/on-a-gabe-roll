import Big from "big.js";
import { Measurement } from "../../utils/Measurement";

describe("Constructor", () => {});

describe("scaleBy", () => {
    test("properly scales a measurement by integer", () => {
        const measurement = new Measurement(new Big(1), "g");
        const newMeasurement = measurement.scaleBy(new Big(2));

        expect(newMeasurement.quantity.toNumber()).toBe(2);
    });

    test("properly scales a measurement by decimal", () => {
        const measurement = new Measurement(new Big(2), "g");
        const newMeasurement = measurement.scaleBy(new Big(1.5));

        expect(newMeasurement.quantity.toNumber()).toBe(3);
    });
});
