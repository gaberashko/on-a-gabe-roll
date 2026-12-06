import Big from "big.js";
import { sanitizeWord } from "./Parsers/StringParser";

export const BASE_UNITS = { VOLUME: "ml", WEIGHT: "g", QUANTITY: "pcs" } as const;

interface MeasurementUnitData {
    label: string;
    aliases?: ReadonlySet<string>;
    system: "metric" | "imperial" | "neutral";
    type: "volume" | "weight" | "count";
    baseValue: Big;
}

export const MEASUREMENT_UNITS = {
    // Volume Units
    tsp: {
        label: "tsp",
        aliases: new Set(["tsp", "teaspoon", "tsp.", "tsps", "teaspoons", "tsps."]),
        system: "imperial",
        type: "volume",
        baseValue: new Big(4.92892),
    },
    tbsp: {
        label: "tbsp",
        aliases: new Set(["tbsp", "tablespoon", "tbsp.", "tbsps", "tablespoons", "tbsps."]),
        system: "imperial",
        type: "volume",
        baseValue: new Big(14.7868),
    },
    cup: {
        label: "cup",
        aliases: new Set(["cup", "cups", "c."]),
        system: "imperial",
        type: "volume",
        baseValue: new Big(236.588),
    },
    "fl oz": {
        label: "fl oz",
        aliases: new Set(["fl oz", "fl oz.", "fl. oz.", "fluid ounce", "fluid ounces"]),
        system: "imperial",
        type: "volume",
        baseValue: new Big(29.5735),
    },
    // (BASE_UNITS.VOLUME)
    ml: {
        label: "ml",
        aliases: new Set(["ml", "milliliter", "ml.", "mls", "milliliters", "mls.", "mL", "mL."]),
        system: "metric",
        type: "volume",
        baseValue: new Big(1),
    },
    // Weight Units
    lb: {
        label: "lb",
        aliases: new Set(["lb", "pound", "lb.", "lbs", "pounds", "lbs."]),
        system: "imperial",
        type: "weight",
        baseValue: new Big(453.592),
    },
    oz: {
        label: "oz",
        aliases: new Set(["oz", "ounce", "oz.", "ounces", "ozs", "ozs."]),
        system: "imperial",
        type: "weight",
        baseValue: new Big(28.3495),
    },
    // (BASE_UNITS.WEIGHT)
    g: {
        label: "g",
        aliases: new Set(["g", "gram", "g.", "grams"]),
        system: "metric",
        type: "weight",
        baseValue: new Big(1),
    },
    // Quantity units (BASE_UNITS.QUANTITY)
    pcs: {
        label: "pcs",
        aliases: new Set(["pcs", "piece", "pieces", "count", "whole", "individual"]),
        system: "neutral",
        type: "count",
        baseValue: new Big(1),
    },
} as const satisfies Record<string, MeasurementUnitData>;
export type MeasurementUnit = (typeof MEASUREMENT_UNITS)[keyof typeof MEASUREMENT_UNITS]["label"];

export class Measurement {
    constructor(
        public quantity: Big,
        public readonly unit: MeasurementUnit,
    ) {}

    /**
     * Converts a given quantity of the first unit of measurement to the quantity of the second unit
     * of measurement
     *
     * @param toUnit - The desired unit of measurement
     * @returns The measurement as represented in the second unit of measurement
     */
    public convertTo(toUnit: MeasurementUnit): Measurement {
        const [fromUnitData, toUnitData] = [
            MEASUREMENT_UNITS[this.unit],
            MEASUREMENT_UNITS[toUnit],
        ];

        if (!fromUnitData || !toUnitData) throw new Error("Invalid units!");
        if (fromUnitData.type !== toUnitData.type) throw new Error("Unit type mismatch!");

        const convertedMeasurement: Big = this.quantity
            .times(fromUnitData.baseValue)
            .div(toUnitData.baseValue);

        return new Measurement(convertedMeasurement, toUnit);
    }

    /**
     * Multiplies a measurement by factor argument and returns the new measurement.
     *
     * @param factor - The amount to factor the measurement value by
     * @returns The scaled measurement.
     */
    public scaleBy(factor: Big): Measurement {
        return new Measurement(this.quantity.times(factor), this.unit);
    }
}

/**
 * Takes an input string and matches it to a measurement unit.
 *
 * @param str - Text containing potential reference to unit of measurement
 * @returns Associated measurement unit if identifiable. Otherwise, returns null.
 */
export function getUnitData(str: string): MeasurementUnitData | null {
    const token = sanitizeWord(str);
    const measurementUnitData: MeasurementUnitData | undefined = (
        MEASUREMENT_UNITS as Record<string, MeasurementUnitData>
    )[token]
        ? (MEASUREMENT_UNITS as Record<string, MeasurementUnitData>)[token]
        : Object.values(MEASUREMENT_UNITS).find((measurementUnit) => {
              return measurementUnit.aliases.has(token);
          });

    return measurementUnitData || null;
}

/**
 * Takes an input string and matches it to a measurement unit label.
 *
 * @param str - Text containing potential reference to unit of measurement
 * @returns Associated measurement unit if identifiable. Otherwise, returns null.
 */
export function getUnitLabel(str: string): MeasurementUnit | null {
    const unitLabel: MeasurementUnit | undefined = getUnitData(str)?.label as MeasurementUnit;
    return unitLabel || null;
}
