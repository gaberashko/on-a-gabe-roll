import Big from "big.js";
import { Measurement, getUnitData, getUnitLabel } from "../../utils/Measurement";

const MEASUREMENT_UNIT_DATA_PROPERTIES = ["label", "system", "type", "baseValue"];
/**
 * Receives an object and determines if it is an instance of MeasurementUnitData. Assesses by
 * the presence of required properties.
 *
 * @param obj The object being assessed
 * @returns true if obj has measurement data, false otherwise
 */
function isMeasurementData(obj: any): boolean {
    if (typeof obj === "object" && obj !== null && !Array.isArray(obj)) {
        return MEASUREMENT_UNIT_DATA_PROPERTIES.every((label) =>
            Object.prototype.hasOwnProperty.call(obj, label),
        );
    } else {
        return false;
    }
}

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

describe("Utility functions", () => {
    describe("getUnitData", () => {
        test("invalid tokens return null", () => {
            expect(getUnitData("")).toEqual(null);
            expect(getUnitData("pounjd")).toEqual(null);
            expect(getUnitData("ouncess")).toEqual(null);
        });

        test("valid token returns unit data", () => {
            const grams = getUnitData("g");
            const tsp = getUnitData("tsp");
            const pcs = getUnitData("pcs");

            expect(isMeasurementData(grams)).toEqual(true);
            expect(isMeasurementData(tsp)).toEqual(true);
            expect(isMeasurementData(pcs)).toEqual(true);
        });

        test("valid case-insensitive unit label returns unit data", () => {
            const grams = getUnitData("G");
            const tsp = getUnitData("Tsp");
            const pcs = getUnitData("Pcs");

            expect(isMeasurementData(grams)).toEqual(true);
            expect(isMeasurementData(tsp)).toEqual(true);
            expect(isMeasurementData(pcs)).toEqual(true);
        });

        test("valid unit alias returns unit data", () => {
            const grams1 = getUnitData("grams");
            const grams2 = getUnitData("g.");
            const grams3 = getUnitData("gram");
            const ounces1 = getUnitData("ozs.");
            const ounces2 = getUnitData("ounces");
            const ounces3 = getUnitData("oz.");
            const pieces1 = getUnitData("count");
            const pieces2 = getUnitData("whole");
            const pieces3 = getUnitData("individual");

            expect(isMeasurementData(grams1)).toEqual(true);
            expect(isMeasurementData(grams2)).toEqual(true);
            expect(isMeasurementData(grams3)).toEqual(true);
            expect(isMeasurementData(ounces1)).toEqual(true);
            expect(isMeasurementData(ounces2)).toEqual(true);
            expect(isMeasurementData(ounces3)).toEqual(true);
            expect(isMeasurementData(pieces1)).toEqual(true);
            expect(isMeasurementData(pieces2)).toEqual(true);
            expect(isMeasurementData(pieces3)).toEqual(true);
        });

        test("valid case-insensitive unit alias returns unit data", () => {
            const grams1 = getUnitData("G.");
            const grams2 = getUnitData("Gram");
            const ounces1 = getUnitData("Ozs.");
            const ounces2 = getUnitData("Ounces");
            const pieces1 = getUnitData("Count");
            const pieces2 = getUnitData("Individual");

            expect(isMeasurementData(grams1)).toEqual(true);
            expect(isMeasurementData(grams2)).toEqual(true);
            expect(isMeasurementData(ounces1)).toEqual(true);
            expect(isMeasurementData(ounces2)).toEqual(true);
            expect(isMeasurementData(pieces1)).toEqual(true);
            expect(isMeasurementData(pieces2)).toEqual(true);
        });
    });

    describe("getUnitLabel", () => {
        test("invalid tokens return null", () => {
            expect(getUnitLabel("")).toEqual(null);
            expect(getUnitLabel("test")).toEqual(null);
            expect(getUnitLabel("gramj")).toEqual(null);
        });

        test("valid token returns unit label", () => {
            expect(getUnitLabel("g")).toEqual("g");
            expect(getUnitLabel("tsp")).toEqual("tsp");
            expect(getUnitLabel("pieces")).toEqual("pcs");
        });

        test("valid case-insensitive unit label returns unit label", () => {
            expect(getUnitLabel("G")).toEqual("g");
            expect(getUnitLabel("Tsp")).toEqual("tsp");
            expect(getUnitLabel("Fl Oz")).toEqual("fl oz");
        });

        test("valid unit alias returns unit label", () => {
            expect(getUnitLabel("grams")).toEqual("g");
            expect(getUnitLabel("g.")).toEqual("g");
            expect(getUnitLabel("gram")).toEqual("g");
            expect(getUnitLabel("ozs.")).toEqual("oz");
            expect(getUnitLabel("ounces")).toEqual("oz");
            expect(getUnitLabel("oz.")).toEqual("oz");
            expect(getUnitLabel("count")).toEqual("pcs");
            expect(getUnitLabel("whole")).toEqual("pcs");
            expect(getUnitLabel("individual")).toEqual("pcs");
        });

        test("valid case-insensitive unit alias returns unit label", () => {
            expect(getUnitLabel("Grams")).toEqual("g");
            expect(getUnitLabel("G.")).toEqual("g");
            expect(getUnitLabel("Gram")).toEqual("g");
            expect(getUnitLabel("Ozs.")).toEqual("oz");
            expect(getUnitLabel("Ounces")).toEqual("oz");
            expect(getUnitLabel("Oz.")).toEqual("oz");
            expect(getUnitLabel("Count")).toEqual("pcs");
            expect(getUnitLabel("Whole")).toEqual("pcs");
            expect(getUnitLabel("Individual")).toEqual("pcs");
        });
    });
});
