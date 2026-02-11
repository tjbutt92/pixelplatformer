/**
 * Lifecycle Bridge Module
 * 
 * Manages Android app lifecycle events and back button handling.
 * Communicates with the native layer through Capacitor App plugin.
 * 
 * @module lifecycle-bridge
 * 
 * **Validates: Requirements 6.1, 6.2, 6.3**
 */

import { App } from '@capacitor/app';

// Lifecycle state tracking
let lifecycleState = {
    isPaused: false,
    currentGameState: 'menu', // 'menu', 'levelSelect', 'playing', 'ready'
    gameLoopId: null,
    onPauseCallback: null,
    onResumeCallback: null,
    onBackButtonCallback: null
};

/**
 * Initializes the lifecycle manager with callbacks for game state management.
 * 
 * @param {Object} callbacks - Callback functions for lifecycle events
 * @param {Function} callbacks.onPause - Called when app goes to background
 * @param {Function} callbacks.onResume - Called when app returns to foreground
 * @param {Function} callbacks.onBackButton - Called when back button is pressed
 */
export function initialize(callbacks = {}) {
    lifecycleState.onPauseCallback = callbacks.onPause || null;
    lifecycleState.onResumeCallback = callbacks.onResume || null;
    lifecycleState.onBackButtonCallback = callbacks.onBackButton || null;
    
    // Set up app state change listener for pause/resume
    App.addListener('appStateChange', handleAppStateChange);
    
    // Set up back button listener
    App.addListener('backButton', handleBackButton);
    
    console.log('Lifecycle manager initialized');
}

/**
 * Handles app state changes (foreground/background).
 * 
 * @param {Object} state - App state object
 * @param {boolean} state.isActive - Whether app is in foreground
 * 
 * **Validates: Requirements 6.1, 6.2**
 */
function handleAppStateChange(state) {
    if (state.isActive) {
        // App returned to foreground
        onResume();
    } else {
        // App went to background
        onPause();
    }
}

/**
 * Handles back button press events.
 * 
 * @param {Object} event - Back button event
 * 
 * **Validates: Requirements 6.3, 6.4**
 */
function handleBackButton(event) {
    console.log('Back button pressed, current state:', lifecycleState.currentGameState);
    
    // Call the registered callback if available
    if (lifecycleState.onBackButtonCallback) {
        const handled = lifecycleState.onBackButtonCallback(lifecycleState.currentGameState);
        if (handled) {
            return;
        }
    }
    
    // Default back button behavior based on game state
    switch (lifecycleState.currentGameState) {
        case 'playing':
            // During gameplay: pause and show menu
            pauseGame();
            break;
        case 'menu':
            // On menu: show exit confirmation
            showExitConfirmation();
            break;
        case 'levelSelect':
            // On level selector: return to menu (handled by callback)
            break;
        case 'ready':
            // On ready screen: return to menu (handled by callback)
            break;
    }
}

/**
 * Called when the app moves to the background.
 * Pauses the game loop and saves current state.
 * 
 * **Validates: Requirements 6.1, 6.6**
 */
export function onPause() {
    if (lifecycleState.isPaused) {
        return;
    }
    
    lifecycleState.isPaused = true;
    console.log('App paused');
    
    // Call the registered pause callback
    if (lifecycleState.onPauseCallback) {
        lifecycleState.onPauseCallback();
    }
}

/**
 * Called when the app returns to the foreground.
 * Resumes the game from the paused state.
 * 
 * **Validates: Requirements 6.2**
 */
export function onResume() {
    if (!lifecycleState.isPaused) {
        return;
    }
    
    lifecycleState.isPaused = false;
    console.log('App resumed');
    
    // Call the registered resume callback
    if (lifecycleState.onResumeCallback) {
        lifecycleState.onResumeCallback();
    }
}

/**
 * Pauses the game loop.
 * Should be called when the app goes to background or back button is pressed during gameplay.
 */
export function pauseGame() {
    lifecycleState.isPaused = true;
    console.log('Game paused');
    
    if (lifecycleState.onPauseCallback) {
        lifecycleState.onPauseCallback();
    }
}

/**
 * Resumes the game loop.
 * Should be called when the app returns to foreground.
 */
export function resumeGame() {
    lifecycleState.isPaused = false;
    console.log('Game resumed');
    
    if (lifecycleState.onResumeCallback) {
        lifecycleState.onResumeCallback();
    }
}

/**
 * Checks if the game is currently paused.
 * 
 * @returns {boolean} True if game is paused
 */
export function isGamePaused() {
    return lifecycleState.isPaused;
}

/**
 * Updates the current game state for back button handling.
 * 
 * @param {string} state - Current game state ('menu', 'levelSelect', 'playing', 'ready')
 */
export function setGameState(state) {
    lifecycleState.currentGameState = state;
    console.log('Game state updated:', state);
}

/**
 * Gets the current game state.
 * 
 * @returns {string} Current game state
 */
export function getGameState() {
    return lifecycleState.currentGameState;
}

/**
 * Shows an exit confirmation dialog.
 * 
 * @returns {Promise<boolean>} True if user confirmed exit
 * 
 * **Validates: Requirements 6.4**
 */
export async function showExitConfirmation() {
    // Check if window is available (browser environment)
    const confirmed = typeof window !== 'undefined' 
        ? window.confirm('Are you sure you want to exit?')
        : true; // In test environment, assume confirmed
    
    if (confirmed) {
        // Exit the app
        try {
            await App.exitApp();
        } catch (error) {
            console.error('Lifecycle Bridge Error:', error.message || error, error.stack || '');
        }
    }
    
    return confirmed;
}

/**
 * Removes all lifecycle listeners.
 * Should be called when cleaning up.
 */
export async function cleanup() {
    await App.removeAllListeners();
    console.log('Lifecycle manager cleaned up');
}

/**
 * Gets the current lifecycle state for debugging/testing.
 * 
 * @returns {Object} Current lifecycle state
 */
export function getLifecycleState() {
    return { ...lifecycleState };
}

// Export the LifecycleManager interface as a default object
export default {
    initialize,
    onPause,
    onResume,
    pauseGame,
    resumeGame,
    isGamePaused,
    setGameState,
    getGameState,
    showExitConfirmation,
    cleanup,
    getLifecycleState
};
