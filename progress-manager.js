/**
 * Progress Manager Module
 * 
 * Handles game progress persistence using Capacitor Preferences plugin.
 * Provides methods for loading, saving, and querying level completion status.
 * 
 * Storage Keys:
 * - pixelPlatformerProgress: JSON array of completed level indices
 * - currentLevelIndex: Last played level for resume functionality
 * 
 * @module progress-manager
 */

// Access Capacitor Preferences plugin via the global Capacitor object
// Falls back to localStorage for browser testing
const Preferences = window.Capacitor?.Plugins?.Preferences || {
    // localStorage fallback for browser testing
    get: async ({ key }) => ({ value: localStorage.getItem(key) }),
    set: async ({ key, value }) => localStorage.setItem(key, value),
    remove: async ({ key }) => localStorage.removeItem(key)
};

// Storage key constants
const PROGRESS_KEY = 'pixelPlatformerProgress';
const CURRENT_LEVEL_KEY = 'currentLevelIndex';

// In-memory cache of progress state
let completedLevelsCache = [];
let currentLevelIndexCache = 0;

// World configuration - imported dynamically to avoid circular dependencies
// Each world contains an array of level indices
let worldsConfig = null;

/**
 * Sets the worlds configuration for world-related queries.
 * This should be called during app initialization with the worlds array.
 * 
 * @param {Array<{levels: number[]}>} worlds - Array of world objects with level indices
 */
export function setWorldsConfig(worlds) {
    worldsConfig = worlds;
}

/**
 * Loads progress data from persistent storage.
 * Handles corrupted or missing data gracefully by returning an empty array.
 * 
 * @returns {Promise<number[]>} Array of completed level indices
 * 
 * **Validates: Requirements 2.2, 2.3, 2.4**
 */
export async function loadProgress() {
    try {
        const result = await Preferences.get({ key: PROGRESS_KEY });
        
        if (result.value) {
            const parsed = JSON.parse(result.value);
            
            // Validate that the parsed data is an array of numbers
            if (Array.isArray(parsed) && parsed.every(n => typeof n === 'number' && Number.isInteger(n) && n >= 0)) {
                // Remove duplicates and sort
                completedLevelsCache = [...new Set(parsed)].sort((a, b) => a - b);
                return completedLevelsCache;
            }
        }
        
        // Return empty array if no valid data found
        completedLevelsCache = [];
        return completedLevelsCache;
    } catch (error) {
        // Handle corrupted JSON or storage errors gracefully
        console.error('Progress Manager Error:', error.message || error, error.stack || '');
        completedLevelsCache = [];
        return completedLevelsCache;
    }
}

/**
 * Saves progress data to persistent storage.
 * 
 * @param {number[]} completedLevels - Array of completed level indices to save
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 2.1, 2.3**
 */
export async function saveProgress(completedLevels) {
    try {
        // Validate input
        if (!Array.isArray(completedLevels)) {
            throw new Error('completedLevels must be an array');
        }
        
        // Filter to only valid level indices (non-negative integers)
        const validLevels = completedLevels.filter(n => 
            typeof n === 'number' && Number.isInteger(n) && n >= 0
        );
        
        // Remove duplicates and sort
        const uniqueLevels = [...new Set(validLevels)].sort((a, b) => a - b);
        
        await Preferences.set({
            key: PROGRESS_KEY,
            value: JSON.stringify(uniqueLevels)
        });
        
        // Update cache
        completedLevelsCache = uniqueLevels;
    } catch (error) {
        console.error('Progress Manager Error:', error.message || error, error.stack || '');
        throw error;
    }
}

/**
 * Marks a specific level as complete and immediately saves to storage.
 * 
 * @param {number} levelIndex - The index of the level to mark as complete
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 2.1**
 */
export async function markLevelComplete(levelIndex) {
    try {
        // Validate input
        if (typeof levelIndex !== 'number' || !Number.isInteger(levelIndex) || levelIndex < 0) {
            throw new Error('levelIndex must be a non-negative integer');
        }
        
        // Add to cache if not already present
        if (!completedLevelsCache.includes(levelIndex)) {
            completedLevelsCache.push(levelIndex);
            completedLevelsCache.sort((a, b) => a - b);
        }
        
        // Immediately save to storage
        await saveProgress(completedLevelsCache);
    } catch (error) {
        console.error('Progress Manager Error:', error.message || error, error.stack || '');
        throw error;
    }
}

/**
 * Checks if a level is unlocked based on completion status.
 * A level is unlocked if:
 * - It's the first level (index 0), OR
 * - The previous level has been completed
 * 
 * @param {number} levelIndex - The index of the level to check
 * @returns {boolean} True if the level is unlocked
 * 
 * **Validates: Requirements 2.5**
 */
export function isLevelUnlocked(levelIndex) {
    // First level is always unlocked
    if (levelIndex === 0) {
        return true;
    }
    
    // Level is unlocked if the previous level is completed
    return completedLevelsCache.includes(levelIndex - 1);
}

/**
 * Checks if all levels in a world have been completed.
 * 
 * @param {number} worldIndex - The index of the world to check
 * @returns {boolean} True if all levels in the world are completed
 */
export function isWorldComplete(worldIndex) {
    if (!worldsConfig || worldIndex < 0 || worldIndex >= worldsConfig.length) {
        return false;
    }
    
    const worldLevels = worldsConfig[worldIndex].levels;
    return worldLevels.every(levelIndex => completedLevelsCache.includes(levelIndex));
}

/**
 * Gets the list of completed level indices within a specific world.
 * 
 * @param {number} worldIndex - The index of the world to query
 * @returns {number[]} Array of completed level indices in the world
 */
export function getCompletedLevelsInWorld(worldIndex) {
    if (!worldsConfig || worldIndex < 0 || worldIndex >= worldsConfig.length) {
        return [];
    }
    
    const worldLevels = worldsConfig[worldIndex].levels;
    return worldLevels.filter(levelIndex => completedLevelsCache.includes(levelIndex));
}

/**
 * Gets the current level index from cache.
 * 
 * @returns {number} The current level index
 */
export function getCurrentLevelIndex() {
    return currentLevelIndexCache;
}

/**
 * Sets and persists the current level index.
 * Used for resume functionality when the app is relaunched.
 * 
 * @param {number} levelIndex - The level index to save
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 6.5, 6.6**
 */
export async function setCurrentLevelIndex(levelIndex) {
    try {
        // Validate input
        if (typeof levelIndex !== 'number' || !Number.isInteger(levelIndex) || levelIndex < 0) {
            throw new Error('levelIndex must be a non-negative integer');
        }
        
        await Preferences.set({
            key: CURRENT_LEVEL_KEY,
            value: String(levelIndex)
        });
        
        // Update cache
        currentLevelIndexCache = levelIndex;
    } catch (error) {
        console.error('Progress Manager Error:', error.message || error, error.stack || '');
        throw error;
    }
}

/**
 * Loads the current level index from persistent storage.
 * Used during app initialization to restore the last played level.
 * 
 * @returns {Promise<number>} The stored level index, or 0 if not found
 */
export async function loadCurrentLevelIndex() {
    try {
        const result = await Preferences.get({ key: CURRENT_LEVEL_KEY });
        
        if (result.value) {
            const parsed = parseInt(result.value, 10);
            
            if (!isNaN(parsed) && parsed >= 0) {
                currentLevelIndexCache = parsed;
                return currentLevelIndexCache;
            }
        }
        
        // Default to level 0 if no valid data found
        currentLevelIndexCache = 0;
        return currentLevelIndexCache;
    } catch (error) {
        console.error('Progress Manager Error:', error.message || error, error.stack || '');
        currentLevelIndexCache = 0;
        return currentLevelIndexCache;
    }
}

/**
 * Gets the cached completed levels array.
 * Useful for synchronous access after initial load.
 * 
 * @returns {number[]} Array of completed level indices
 */
export function getCompletedLevels() {
    return [...completedLevelsCache];
}

/**
 * Clears all progress data from storage and cache.
 * Useful for testing or implementing a "reset progress" feature.
 * 
 * @returns {Promise<void>}
 */
export async function clearProgress() {
    try {
        await Preferences.remove({ key: PROGRESS_KEY });
        await Preferences.remove({ key: CURRENT_LEVEL_KEY });
        completedLevelsCache = [];
        currentLevelIndexCache = 0;
    } catch (error) {
        console.error('Progress Manager Error:', error.message || error, error.stack || '');
        throw error;
    }
}

// Export the ProgressManager interface as a default object for convenience
export default {
    loadProgress,
    saveProgress,
    markLevelComplete,
    isLevelUnlocked,
    isWorldComplete,
    getCompletedLevelsInWorld,
    getCurrentLevelIndex,
    setCurrentLevelIndex,
    loadCurrentLevelIndex,
    getCompletedLevels,
    clearProgress,
    setWorldsConfig
};
