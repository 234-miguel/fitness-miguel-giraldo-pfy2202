module.exports = {
    testEnvironment: "jest-fixed-jsdom",
    setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
    transform: {
        "^.+\\.[jt]sx?$": "babel-jest"
    },
    moduleNameMapper: {
        "\\.css$": "<rootDir>/src/mocks/styleMock.cjs"
    },
    testMatch: ["**/src/**/*.test.jsx"],
    collectCoverageFrom: [
        "src/App.jsx",
        "src/components/**/*.jsx"
    ],
    coverageThreshold: {
        global: {
            statements: 90,
            functions: 90,
            lines: 90
        }
    }
};

