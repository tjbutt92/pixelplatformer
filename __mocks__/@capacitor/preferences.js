/**
 * Mock for @capacitor/preferences
 * 
 * Provides an in-memory implementation of the Capacitor Preferences plugin
 * for testing purposes in Node.js environment.
 */

// In-memory storage
let storage = new Map();

const Preferences = {
    /**
     * Get a value from storage
     * @param {Object} options - Options object with key property
     * @returns {Promise<{value: string|null}>}
     */
    async get({ key }) {
        const value = storage.get(key);
        return { value: value !== undefined ? value : null };
    },

    /**
     * Set a value in storage
     * @param {Object} options - Options object with key and value properties
     * @returns {Promise<void>}
     */
    async set({ key, value }) {
        storage.set(key, value);
    },

    /**
     * Remove a value from storage
     * @param {Object} options - Options object with key property
     * @returns {Promise<void>}
     */
    async remove({ key }) {
        storage.delete(key);
    },

    /**
     * Clear all values from storage
     * @returns {Promise<void>}
     */
    async clear() {
        storage.clear();
    },

    /**
     * Get all keys in storage
     * @returns {Promise<{keys: string[]}>}
     */
    async keys() {
        return { keys: Array.from(storage.keys()) };
    },

    // Test helper: Reset storage between tests
    _reset() {
        storage = new Map();
    },

    // Test helper: Get raw storage for inspection
    _getStorage() {
        return storage;
    }
};

module.exports = { Preferences };
