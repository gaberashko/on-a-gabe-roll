import type { JestConfigWithTsJest } from "ts-jest";

const config: JestConfigWithTsJest = {
    preset: "ts-jest",
    testEnvironment: "node",
    testPathIgnorePatterns: ["/node_modules/", "/.nuxt/", "/fixtures/", "/__fixtures__/"],
    transform: {
        "^.+\\.tsx?$": [
            "ts-jest",
            { tsconfig: { rootDir: ".", types: ["jest", "node"], esModuleInterop: true } },
        ],
    },
};

export default config;
