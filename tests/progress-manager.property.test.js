/**
 * Property-Based Tests for Progress Manager
 * 
 * Tests the progress persistence functionality using fast-check
 * to verify properties hold across all valid inputs.
 * 
 * @module tests/progress-manager.property.test
 */

import fc from 'fast-check';

// We'll dynamically import the module in each test to ensure fresh state
let Preferences;
let progressManager;
let loadProgress;
let saveProgress;
let clearProgress;

// Reset storage and re-import module before each test
beforeEach(async () => {
    // Reset Jest module cache to get fresh module state
    jest.resetModules();
    
    // Re-import the mock
    const preferencesMock = await import('@capacitor/preferences');
    Preferences = preferencesMock.Preferences;
    Preferences._reset();
    
    // Re-import the progress manager with fresh state
    const pm = await import('../progress-manager.js');
    progressManager = pm.default;
    loadProgress = pm.loadProgress;
    saveProgress = pm.saveProgress;
    clearProgress = pm.clearProgress;
});

describe('Progress Manager Property Tests', () => {
    /**
     * Feature: android-app-conversion, Property 1: Progress Persistence Round-Trip
     * 
     * *For any* set of completed level indices, saving them to storage and then
     * loading them back SHALL produce an equivalent array of level indices.
     * 
     * **Validates: Requirements 2.1, 2.2, 2.3**
     */
    test('progress persistence round-trip', async () => {
        await fc.assert(
            fc.asyncProperty(
                fc.array(fc.integer({ min: 0, max: 107 })), // 108 total levels (18 worlds × 6 levels)
                async (completedLevels) => {
                    // Get unique levels (the module normalizes duplicates)
                    const uniqueLevels = [...new Set(completedLevels)];
                    
                    // Save progress
                    await saveProgress(uniqueLevels);
                    
                    // Load progress back
                    const loaded = await loadProgress();
                    
                    // Verify the loaded data matches the saved data
                    // Both should be sorted and contain the same unique values
                    expect(loaded.sort((a, b) => a - b)).toEqual(uniqueLevels.sort((a, b) => a - b));
                }
            ),
            { numRuns: 100 }
        );
    });

    /**
     * Additional property: Empty array round-trip
     * 
     * Saving an empty array and loading it back should return an empty array.
     */
    test('empty progress round-trip', async () => {
        await saveProgress([]);
        const loaded = await loadProgress();
        expect(loaded).toEqual([]);
    });

    /**
     * Additional property: Duplicate handling
     * 
     * Saving an array with duplicates should normalize to unique values.
     */
    test('duplicate levels are normalized', async () => {
        await fc.assert(
            fc.asyncProperty(
                fc.array(fc.integer({ min: 0, max: 107 }), { minLength: 1 }),
                async (completedLevels) => {
                    // Create array with intentional duplicates
                    const withDuplicates = [...completedLevels, ...completedLevels];
                    
                    await saveProgress(withDuplicates);
                    const loaded = await loadProgress();
                    
                    // Should have no duplicates
                    const uniqueSet = new Set(loaded);
                    expect(loaded.length).toBe(uniqueSet.size);
                    
                    // Should contain all original unique values
                    const expectedUnique = [...new Set(completedLevels)].sort((a, b) => a - b);
                    expect(loaded.sort((a, b) => a - b)).toEqual(expectedUnique);
                }
            ),
            { numRuns: 100 }
        );
    });

    /**
     * Additional property: Order independence
     * 
     * The order of levels when saving should not affect the loaded result.
     */
    test('save order does not affect loaded result', async () => {
        await fc.assert(
            fc.asyncProperty(
                fc.array(fc.integer({ min: 0, max: 107 }), { minLength: 1 }),
                async (completedLevels) => {
                    const uniqueLevels = [...new Set(completedLevels)];
                    
                    // Save in original order
                    await saveProgress(uniqueLevels);
                    const loaded1 = await loadProgress();
                    
                    // Clear storage (but not module cache) and save in reversed order
                    Preferences._reset();
                    await saveProgress([...uniqueLevels].reverse());
                    const loaded2 = await loadProgress();
                    
                    // Both should produce the same sorted result
                    expect(loaded1.sort((a, b) => a - b)).toEqual(loaded2.sort((a, b) => a - b));
                }
            ),
            { numRuns: 100 }
        );
    });

    /**
     * Feature: android-app-conversion, Property 2: Level Unlock State Consistency
     * 
     * *For any* set of completed levels loaded from storage, the Level Selector SHALL
     * display exactly those levels (and all levels before them) as unlocked, and all
     * subsequent levels as locked.
     * 
     * **Validates: Requirements 2.5**
     */
    test('level unlock state consistency', async () => {
        await fc.assert(
            fc.asyncProperty(
                fc.array(fc.integer({ min: 0, max: 107 }), { minLength: 0, maxLength: 50 }), // 108 total levels
                async (completedLevels) => {
                    // Get unique completed levels
                    const uniqueCompleted = [...new Set(completedLevels)];
                    
                    // Save and load progress to populate the cache
                    await saveProgress(uniqueCompleted);
                    await loadProgress();
                    
                    // Test all levels from 0 to 107
                    for (let levelIndex = 0; levelIndex <= 107; levelIndex++) {
                        const isUnlocked = progressManager.isLevelUnlocked(levelIndex);
                        
                        // Level 0 is always unlocked
                        if (levelIndex === 0) {
                            expect(isUnlocked).toBe(true);
                        } else {
                            // Level N is unlocked if and only if level N-1 is completed
                            const previousLevelCompleted = uniqueCompleted.includes(levelIndex - 1);
                            expect(isUnlocked).toBe(previousLevelCompleted);
                        }
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    /**
     * Additional property: Unlock chain consistency
     * 
     * If levels are completed consecutively from 0, all those levels plus the next one
     * should be unlocked.
     */
    test('unlock chain consistency - consecutive completions unlock next level', async () => {
        await fc.assert(
            fc.asyncProperty(
                fc.integer({ min: 0, max: 50 }), // Max consecutive levels to complete
                async (maxLevel) => {
                    // Complete levels 0 through maxLevel-1 (consecutive)
                    const completedLevels = Array.from({ length: maxLevel }, (_, i) => i);
                    
                    await saveProgress(completedLevels);
                    await loadProgress();
                    
                    // All levels 0 through maxLevel should be unlocked
                    for (let i = 0; i <= maxLevel; i++) {
                        expect(progressManager.isLevelUnlocked(i)).toBe(true);
                    }
                    
                    // Level maxLevel+1 should be locked (unless maxLevel >= 107)
                    if (maxLevel < 107) {
                        expect(progressManager.isLevelUnlocked(maxLevel + 1)).toBe(false);
                    }
                }
            ),
            { numRuns: 100 }
        );
    });
});
