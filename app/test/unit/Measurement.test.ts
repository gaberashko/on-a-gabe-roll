import Big from "big.js";
import { Measurement } from "../../utils/Measurement";

describe("Constructor", () => {
    test("instantiates with proper values from arguments", () => {
        const measurement = new Measurement(new Big(2), "lb");

        expect(measurement.quantity.toNumber()).toEqual(2);
        expect(measurement.unit).toEqual("lb");
    });
});

describe("Measurement instance methods", () => {
    let measurement: Measurement;

    beforeEach(() => {
        measurement = new Measurement(new Big(2.5), "g");
    });

    describe("convertTo", () => {
        test("returns the same quantity when converting to same unit", () => {
            const newMeasurement = measurement.convertTo("g");

            expect(newMeasurement.quantity.toNumber()).toEqual(measurement.quantity.toNumber());
        });

        test("returns correct conversion between two units", () => {
            const newMeasurement = measurement.convertTo("oz");

            expect(newMeasurement.quantity.toNumber()).toBeCloseTo(0.0881849);
        });

        test("throws when converting to units of different type", () => {
            expect(() => {
                const newMeasurement = measurement.convertTo("fl oz");
            }).toThrow();
        });

        test("throws when converting to non-existent unit", () => {
            expect(() => {
                const newMeasurement = measurement.convertTo("e" as any);
            }).toThrow();
        });
    });

    describe("scaleBy", () => {
        test("properly scales a measurement by integer", () => {
            const newMeasurement = measurement.scaleBy(new Big(2));

            expect(newMeasurement.quantity.toNumber()).toEqual(5);
        });

        test("properly scales a measurement by decimal", () => {
            const newMeasurement = measurement.scaleBy(new Big(1.5));

            expect(newMeasurement.quantity.toNumber()).toEqual(3.75);
        });
    });
});
