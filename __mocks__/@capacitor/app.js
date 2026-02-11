/**
 * Mock for @capacitor/app
 * 
 * Provides an in-memory implementation of the Capacitor App plugin
 * for testing purposes in Node.js environment.
 */

// Event listeners storage
const listeners = new Map();

// App state
let appState = {
    isActive: true
};

const App = {
    addListener(eventName, callback) {
        if (!listeners.has(eventName)) {
            listeners.set(eventName, []);
        }
        listeners.get(eventName).push(callback);
        return {
            remove: () => {
                const eventListeners = listeners.get(eventName) || [];
                const index = eventListeners.indexOf(callback);
                if (index > -1) {
                    eventListeners.splice(index, 1);
                }
            }
        };
    },

    async removeAllListeners() {
        listeners.clear();
        return Promise.resolve();
    },

    async exitApp() {
        return Promise.resolve();
    },

    async getInfo() {
        return {
            name: 'Pixel Platformer',
            id: 'com.pixelplatformer.game',
            build: '1',
            version: '1.0.0'
        };
    },

    async getState() {
        return { isActive: appState.isActive };
    },

    _reset() {
        listeners.clear();
        appState = { isActive: true };
    },

    _simulateAppStateChange(isActive) {
        appState.isActive = isActive;
        const eventListeners = listeners.get('appStateChange') || [];
        eventListeners.forEach(cb => cb({ isActive }));
    },

    _simulateBackButton() {
        const eventListeners = listeners.get('backButton') || [];
        eventListeners.forEach(cb => cb({}));
    },

    _getListeners() {
        return listeners;
    }
};

module.exports = { App };
