/**
 * Jest Configuration
 * 
 * Configures Jest for testing the Pixel Platformer Android app conversion.
 */

module.exports = {
    // Use Node.js test environment
    testEnvironment: 'node',

    // Transform ES modules using Babel
    transform: {
        '^.+\\.js$': 'babel-jest'
    },

    // Module name mapper for mocking Capacitor plugins
    moduleNameMapper: {
        '^@capacitor/preferences$': '<rootDir>/__mocks__/@capacitor/preferences.js',
        '^@capacitor-community/admob$': '<rootDir>/__mocks__/@capacitor-community/admob.js',
        '^@capacitor/app$': '<rootDir>/__mocks__/@capacitor/app.js'
    },

    // Test file patterns
    testMatch: [
        '**/tests/**/*.test.js',
        '**/__tests__/**/*.test.js'
    ],

    // Coverage configuration
    collectCoverageFrom: [
        'progress-manager.js',
        '!node_modules/**',
        '!android/**'
    ],

    // Verbose output
    verbose: true,

    // Clear mocks between tests
    clearMocks: true,

    // Reset modules between tests
    resetModules: true
};
