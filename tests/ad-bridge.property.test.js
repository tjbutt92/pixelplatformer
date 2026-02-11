/**
 * Property-Based Tests for Ad Bridge Module
 * 
 * Tests the banner visibility state machine using fast-check
 * to verify properties hold across all valid game state transitions.
 * 
 * @module tests/ad-bridge.property.test
 */

import fc from 'fast-check';

// We'll dynamically import the module in each test to ensure fresh state
let AdMob;
let adBridge;

// Valid game states for the state machine
const GAME_STATES = ['menu', 'levelSelect', 'playing'];

// States where banner should be visible
const BANNER_VISIBLE_STATES = ['menu', 'levelSelect'];

// States where banner should be hidden
const BANNER_HIDDEN_STATES = ['playing'];

// Reset mocks and re-import module before each test
beforeEach(async () => {
    // Reset Jest module cache to get fresh module state
    jest.resetModules();
    
    // Re-import the mock
    const admobMock = await import('@capacitor-community/admob');
    AdMob = admobMock.AdMob;
    AdMob._reset();
    
    // Re-import the ad bridge with fresh state
    adBridge = await import('../ad-bridge.js');
    
    // Initialize the ad bridge for testing
    await adBridge.initialize({ testMode: true });
});

describe('Ad Bridge Property Tests', () => {
    /**
     * Feature: android-app-conversion, Property 5: Banner Visibility State Machine
     * 
     * *For any* game state transition, the banner advertisement SHALL be visible
     * if and only if the game state is 'menu' or 'levelSelect', and hidden when
     * the game state is 'playing'.
     * 
     * **Validates: Requirements 3.5, 3.6**
     */
    describe('Property 5: Banner Visibility State Machine', () => {
        test('banner is visible for menu and levelSelect states, hidden for playing state', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constantFrom(...GAME_STATES),
                    async (gameState) => {
                        // Simulate game state change by calling appropriate banner method
                        if (gameState === 'playing') {
                            await adBridge.hideBanner();
                        } else {
                            await adBridge.showBanner();
                        }
                        
                        // Get the current ad state
                        const adState = adBridge.getAdState();
                        
                        // Verify banner visibility matches expected state
                        if (BANNER_VISIBLE_STATES.includes(gameState)) {
                            expect(adState.bannerVisible).toBe(true);
                        } else {
                            expect(adState.bannerVisible).toBe(false);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('banner visibility is correct after any sequence of state transitions', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.array(fc.constantFrom(...GAME_STATES), { minLength: 1, maxLength: 20 }),
                    async (stateSequence) => {
                        // Apply each state transition in sequence
                        for (const gameState of stateSequence) {
                            if (gameState === 'playing') {
                                await adBridge.hideBanner();
                            } else {
                                await adBridge.showBanner();
                            }
                        }
                        
                        // Get the final state
                        const adState = adBridge.getAdState();
                        const finalState = stateSequence[stateSequence.length - 1];
                        
                        // Verify banner visibility matches the final state
                        if (BANNER_VISIBLE_STATES.includes(finalState)) {
                            expect(adState.bannerVisible).toBe(true);
                        } else {
                            expect(adState.bannerVisible).toBe(false);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('banner visibility toggles correctly between menu/levelSelect and playing', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.array(
                        fc.record({
                            from: fc.constantFrom(...GAME_STATES),
                            to: fc.constantFrom(...GAME_STATES)
                        }),
                        { minLength: 1, maxLength: 15 }
                    ),
                    async (transitions) => {
                        for (const { from, to } of transitions) {
                            // Set initial state
                            if (from === 'playing') {
                                await adBridge.hideBanner();
                            } else {
                                await adBridge.showBanner();
                            }
                            
                            // Transition to new state
                            if (to === 'playing') {
                                await adBridge.hideBanner();
                            } else {
                                await adBridge.showBanner();
                            }
                            
                            // Verify final state
                            const adState = adBridge.getAdState();
                            
                            if (BANNER_VISIBLE_STATES.includes(to)) {
                                expect(adState.bannerVisible).toBe(true);
                            } else {
                                expect(adState.bannerVisible).toBe(false);
                            }
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('menu state always results in visible banner', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.array(fc.constantFrom(...GAME_STATES), { minLength: 0, maxLength: 10 }),
                    async (previousStates) => {
                        // Apply any previous state transitions
                        for (const state of previousStates) {
                            if (state === 'playing') {
                                await adBridge.hideBanner();
                            } else {
                                await adBridge.showBanner();
                            }
                        }
                        
                        // Transition to menu state
                        await adBridge.showBanner();
                        
                        // Banner should always be visible in menu state
                        const adState = adBridge.getAdState();
                        expect(adState.bannerVisible).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('levelSelect state always results in visible banner', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.array(fc.constantFrom(...GAME_STATES), { minLength: 0, maxLength: 10 }),
                    async (previousStates) => {
                        // Apply any previous state transitions
                        for (const state of previousStates) {
                            if (state === 'playing') {
                                await adBridge.hideBanner();
                            } else {
                                await adBridge.showBanner();
                            }
                        }
                        
                        // Transition to levelSelect state (same as menu - showBanner)
                        await adBridge.showBanner();
                        
                        // Banner should always be visible in levelSelect state
                        const adState = adBridge.getAdState();
                        expect(adState.bannerVisible).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('playing state always results in hidden banner', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.array(fc.constantFrom(...GAME_STATES), { minLength: 0, maxLength: 10 }),
                    async (previousStates) => {
                        // Apply any previous state transitions
                        for (const state of previousStates) {
                            if (state === 'playing') {
                                await adBridge.hideBanner();
                            } else {
                                await adBridge.showBanner();
                            }
                        }
                        
                        // Transition to playing state
                        await adBridge.hideBanner();
                        
                        // Banner should always be hidden in playing state
                        const adState = adBridge.getAdState();
                        expect(adState.bannerVisible).toBe(false);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    /**
     * Additional property: Idempotent banner operations
     * 
     * Calling showBanner multiple times should have the same effect as calling it once.
     * Calling hideBanner multiple times should have the same effect as calling it once.
     */
    describe('Idempotent Banner Operations', () => {
        test('multiple showBanner calls result in same state as single call', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.integer({ min: 1, max: 10 }),
                    async (callCount) => {
                        // Call showBanner multiple times
                        for (let i = 0; i < callCount; i++) {
                            await adBridge.showBanner();
                        }
                        
                        const adState = adBridge.getAdState();
                        expect(adState.bannerVisible).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('multiple hideBanner calls result in same state as single call', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.integer({ min: 1, max: 10 }),
                    async (callCount) => {
                        // First show the banner
                        await adBridge.showBanner();
                        
                        // Call hideBanner multiple times
                        for (let i = 0; i < callCount; i++) {
                            await adBridge.hideBanner();
                        }
                        
                        const adState = adBridge.getAdState();
                        expect(adState.bannerVisible).toBe(false);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    /**
     * Feature: android-app-conversion, Property 3: Interstitial Ad Frequency
     * 
     * *For any* sequence of level completions within a session, an interstitial
     * advertisement SHALL be triggered if and only if the completion count is
     * a multiple of 3.
     * 
     * **Validates: Requirements 3.3**
     */
    describe('Property 3: Interstitial Ad Frequency', () => {
        test('interstitial shows every 3 levels', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 50 }),
                    (completionCount) => {
                        adBridge.resetLevelCompletionCount();
                        for (let i = 0; i < completionCount; i++) {
                            adBridge.incrementLevelCompletion();
                        }
                        const shouldShow = adBridge.shouldShowInterstitial();
                        expect(shouldShow).toBe(completionCount % 3 === 0);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('interstitial triggers at exactly multiples of 3', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 100 }),
                    (targetCount) => {
                        adBridge.resetLevelCompletionCount();
                        
                        // Track when shouldShowInterstitial returns true
                        const triggerPoints = [];
                        
                        for (let i = 1; i <= targetCount; i++) {
                            adBridge.incrementLevelCompletion();
                            if (adBridge.shouldShowInterstitial()) {
                                triggerPoints.push(i);
                            }
                        }
                        
                        // Verify all trigger points are multiples of 3
                        for (const point of triggerPoints) {
                            expect(point % 3).toBe(0);
                        }
                        
                        // Verify we have the expected number of triggers
                        const expectedTriggers = Math.floor(targetCount / 3);
                        expect(triggerPoints.length).toBe(expectedTriggers);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('interstitial does not trigger at non-multiples of 3', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 50 }).filter(n => n % 3 !== 0),
                    (completionCount) => {
                        adBridge.resetLevelCompletionCount();
                        for (let i = 0; i < completionCount; i++) {
                            adBridge.incrementLevelCompletion();
                        }
                        const shouldShow = adBridge.shouldShowInterstitial();
                        expect(shouldShow).toBe(false);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('interstitial always triggers at multiples of 3', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 50 }).map(n => n * 3), // Generate multiples of 3
                    (completionCount) => {
                        adBridge.resetLevelCompletionCount();
                        for (let i = 0; i < completionCount; i++) {
                            adBridge.incrementLevelCompletion();
                        }
                        const shouldShow = adBridge.shouldShowInterstitial();
                        expect(shouldShow).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('reset clears completion count and prevents interstitial trigger', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 50 }),
                    fc.integer({ min: 1, max: 50 }),
                    (firstCount, secondCount) => {
                        // First sequence of completions
                        adBridge.resetLevelCompletionCount();
                        for (let i = 0; i < firstCount; i++) {
                            adBridge.incrementLevelCompletion();
                        }
                        
                        // Reset and start new sequence
                        adBridge.resetLevelCompletionCount();
                        expect(adBridge.getLevelCompletionCount()).toBe(0);
                        
                        // Second sequence
                        for (let i = 0; i < secondCount; i++) {
                            adBridge.incrementLevelCompletion();
                        }
                        
                        // Verify count matches second sequence only
                        expect(adBridge.getLevelCompletionCount()).toBe(secondCount);
                        
                        // Verify interstitial logic based on second sequence
                        const shouldShow = adBridge.shouldShowInterstitial();
                        expect(shouldShow).toBe(secondCount % 3 === 0);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});


describe('Property 3: Interstitial Ad Frequency', () => {
    /**
     * Feature: android-app-conversion, Property 3: Interstitial Ad Frequency
     *
     * *For any* sequence of level completions within a session, an interstitial
     * advertisement SHALL be triggered if and only if the completion count is
     * a multiple of 3.
     *
     * **Validates: Requirements 3.3**
     */
    test('interstitial shows every 3 levels', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 1, max: 50 }),
                (completionCount) => {
                    adBridge.resetLevelCompletionCount();
                    for (let i = 0; i < completionCount; i++) {
                        adBridge.incrementLevelCompletion();
                    }
                    const shouldShow = adBridge.shouldShowInterstitial();
                    expect(shouldShow).toBe(completionCount % 3 === 0);
                }
            ),
            { numRuns: 100 }
        );
    });

    test('interstitial triggers at exactly multiples of 3', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 1, max: 100 }),
                (targetCount) => {
                    adBridge.resetLevelCompletionCount();

                    // Track when shouldShowInterstitial returns true
                    const triggerPoints = [];

                    for (let i = 1; i <= targetCount; i++) {
                        adBridge.incrementLevelCompletion();
                        if (adBridge.shouldShowInterstitial()) {
                            triggerPoints.push(i);
                        }
                    }

                    // Verify all trigger points are multiples of 3
                    for (const point of triggerPoints) {
                        expect(point % 3).toBe(0);
                    }

                    // Verify we have the expected number of triggers
                    const expectedTriggers = Math.floor(targetCount / 3);
                    expect(triggerPoints.length).toBe(expectedTriggers);
                }
            ),
            { numRuns: 100 }
        );
    });

    test('interstitial does not trigger at non-multiples of 3', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 1, max: 50 }).filter(n => n % 3 !== 0),
                (completionCount) => {
                    adBridge.resetLevelCompletionCount();
                    for (let i = 0; i < completionCount; i++) {
                        adBridge.incrementLevelCompletion();
                    }
                    const shouldShow = adBridge.shouldShowInterstitial();
                    expect(shouldShow).toBe(false);
                }
            ),
            { numRuns: 100 }
        );
    });

    test('interstitial always triggers at multiples of 3', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 1, max: 50 }).map(n => n * 3), // Generate multiples of 3
                (completionCount) => {
                    adBridge.resetLevelCompletionCount();
                    for (let i = 0; i < completionCount; i++) {
                        adBridge.incrementLevelCompletion();
                    }
                    const shouldShow = adBridge.shouldShowInterstitial();
                    expect(shouldShow).toBe(true);
                }
            ),
            { numRuns: 100 }
        );
    });

    test('reset clears completion count and prevents interstitial trigger', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 1, max: 50 }),
                fc.integer({ min: 1, max: 50 }),
                (firstCount, secondCount) => {
                    // First sequence of completions
                    adBridge.resetLevelCompletionCount();
                    for (let i = 0; i < firstCount; i++) {
                        adBridge.incrementLevelCompletion();
                    }

                    // Reset and start new sequence
                    adBridge.resetLevelCompletionCount();
                    expect(adBridge.getLevelCompletionCount()).toBe(0);

                    // Second sequence
                    for (let i = 0; i < secondCount; i++) {
                        adBridge.incrementLevelCompletion();
                    }

                    // Verify count matches second sequence only
                    expect(adBridge.getLevelCompletionCount()).toBe(secondCount);

                    // Verify interstitial logic based on second sequence
                    const shouldShow = adBridge.shouldShowInterstitial();
                    expect(shouldShow).toBe(secondCount % 3 === 0);
                }
            ),
            { numRuns: 100 }
        );
    });
});



/**
 * Feature: android-app-conversion, Property 6: Ad Display Delay Enforcement
 *
 * *For any* interstitial advertisement display request, the actual display
 * SHALL occur at least 1000 milliseconds after the most recent screen transition.
 *
 * **Validates: Requirements 3.11**
 */
describe('Property 6: Ad Display Delay Enforcement', () => {
    test('canShowInterstitialAfterDelay returns false when less than 1000ms has passed', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 0, max: 999 }),
                (elapsedMs) => {
                    // Record a screen transition
                    adBridge.recordScreenTransition();

                    // Mock Date.now to simulate time passage less than 1000ms
                    const originalDateNow = Date.now;
                    const transitionTime = originalDateNow();
                    Date.now = () => transitionTime + elapsedMs;

                    try {
                        // Should return false when less than 1000ms has passed
                        const canShow = adBridge.canShowInterstitialAfterDelay();
                        expect(canShow).toBe(false);
                    } finally {
                        // Restore Date.now
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    test('canShowInterstitialAfterDelay returns true when 1000ms or more has passed', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 1000, max: 10000 }),
                (elapsedMs) => {
                    // Record a screen transition
                    adBridge.recordScreenTransition();

                    // Mock Date.now to simulate time passage of 1000ms or more
                    const originalDateNow = Date.now;
                    const transitionTime = originalDateNow();
                    Date.now = () => transitionTime + elapsedMs;

                    try {
                        // Should return true when 1000ms or more has passed
                        const canShow = adBridge.canShowInterstitialAfterDelay();
                        expect(canShow).toBe(true);
                    } finally {
                        // Restore Date.now
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    test('delay enforcement boundary: exactly 1000ms should allow showing', () => {
        // Record a screen transition
        adBridge.recordScreenTransition();

        // Mock Date.now to simulate exactly 1000ms passage
        const originalDateNow = Date.now;
        const transitionTime = originalDateNow();
        Date.now = () => transitionTime + 1000;

        try {
            const canShow = adBridge.canShowInterstitialAfterDelay();
            expect(canShow).toBe(true);
        } finally {
            Date.now = originalDateNow;
        }
    });

    test('delay enforcement boundary: 999ms should not allow showing', () => {
        // Record a screen transition
        adBridge.recordScreenTransition();

        // Mock Date.now to simulate 999ms passage
        const originalDateNow = Date.now;
        const transitionTime = originalDateNow();
        Date.now = () => transitionTime + 999;

        try {
            const canShow = adBridge.canShowInterstitialAfterDelay();
            expect(canShow).toBe(false);
        } finally {
            Date.now = originalDateNow;
        }
    });

    test('getTimeSinceScreenTransition returns correct elapsed time', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 0, max: 60000 }),
                (elapsedMs) => {
                    // Record a screen transition
                    adBridge.recordScreenTransition();

                    // Mock Date.now to simulate time passage
                    const originalDateNow = Date.now;
                    const transitionTime = originalDateNow();
                    Date.now = () => transitionTime + elapsedMs;

                    try {
                        const timeSince = adBridge.getTimeSinceScreenTransition();
                        expect(timeSince).toBe(elapsedMs);
                    } finally {
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    test('multiple screen transitions reset the delay timer', () => {
        fc.assert(
            fc.property(
                fc.array(fc.integer({ min: 100, max: 2000 }), { minLength: 2, maxLength: 5 }),
                (delays) => {
                    const originalDateNow = Date.now;
                    let currentTime = originalDateNow();
                    Date.now = () => currentTime;

                    try {
                        // Simulate multiple screen transitions with delays between them
                        for (let i = 0; i < delays.length; i++) {
                            adBridge.recordScreenTransition();
                            currentTime += delays[i];
                            Date.now = () => currentTime;
                        }

                        // The time since last transition should be the last delay
                        const lastDelay = delays[delays.length - 1];
                        const timeSince = adBridge.getTimeSinceScreenTransition();
                        expect(timeSince).toBe(lastDelay);

                        // canShowInterstitialAfterDelay should reflect the last delay
                        const canShow = adBridge.canShowInterstitialAfterDelay();
                        expect(canShow).toBe(lastDelay >= 1000);
                    } finally {
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    test('delay enforcement is independent of level completion count', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 0, max: 50 }),
                fc.integer({ min: 0, max: 2000 }),
                (completionCount, elapsedMs) => {
                    // Set up level completions
                    adBridge.resetLevelCompletionCount();
                    for (let i = 0; i < completionCount; i++) {
                        adBridge.incrementLevelCompletion();
                    }

                    // Record screen transition and simulate time passage
                    adBridge.recordScreenTransition();
                    const originalDateNow = Date.now;
                    const transitionTime = originalDateNow();
                    Date.now = () => transitionTime + elapsedMs;

                    try {
                        // Delay enforcement should only depend on time, not completion count
                        const canShow = adBridge.canShowInterstitialAfterDelay();
                        expect(canShow).toBe(elapsedMs >= 1000);
                    } finally {
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });
});



/**
 * Feature: android-app-conversion, Property 6: Ad Display Delay Enforcement
 * 
 * *For any* interstitial advertisement display request, the actual display
 * SHALL occur at least 1000 milliseconds after the most recent screen transition.
 * 
 * **Validates: Requirements 3.11**
 */
describe('Property 6: Ad Display Delay Enforcement', () => {
    test('canShowInterstitialAfterDelay returns false when less than 1000ms has passed', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 0, max: 999 }),
                (elapsedMs) => {
                    // Record a screen transition
                    adBridge.recordScreenTransition();
                    
                    // Mock Date.now to simulate time passage less than 1000ms
                    const originalDateNow = Date.now;
                    const transitionTime = originalDateNow();
                    Date.now = () => transitionTime + elapsedMs;
                    
                    try {
                        // Should return false when less than 1000ms has passed
                        const canShow = adBridge.canShowInterstitialAfterDelay();
                        expect(canShow).toBe(false);
                    } finally {
                        // Restore Date.now
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    test('canShowInterstitialAfterDelay returns true when 1000ms or more has passed', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 1000, max: 10000 }),
                (elapsedMs) => {
                    // Record a screen transition
                    adBridge.recordScreenTransition();
                    
                    // Mock Date.now to simulate time passage of 1000ms or more
                    const originalDateNow = Date.now;
                    const transitionTime = originalDateNow();
                    Date.now = () => transitionTime + elapsedMs;
                    
                    try {
                        // Should return true when 1000ms or more has passed
                        const canShow = adBridge.canShowInterstitialAfterDelay();
                        expect(canShow).toBe(true);
                    } finally {
                        // Restore Date.now
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    test('delay enforcement boundary: exactly 1000ms should allow showing', () => {
        // Record a screen transition
        adBridge.recordScreenTransition();
        
        // Mock Date.now to simulate exactly 1000ms passage
        const originalDateNow = Date.now;
        const transitionTime = originalDateNow();
        Date.now = () => transitionTime + 1000;
        
        try {
            const canShow = adBridge.canShowInterstitialAfterDelay();
            expect(canShow).toBe(true);
        } finally {
            Date.now = originalDateNow;
        }
    });

    test('delay enforcement boundary: 999ms should not allow showing', () => {
        // Record a screen transition
        adBridge.recordScreenTransition();
        
        // Mock Date.now to simulate 999ms passage
        const originalDateNow = Date.now;
        const transitionTime = originalDateNow();
        Date.now = () => transitionTime + 999;
        
        try {
            const canShow = adBridge.canShowInterstitialAfterDelay();
            expect(canShow).toBe(false);
        } finally {
            Date.now = originalDateNow;
        }
    });

    test('getTimeSinceScreenTransition returns correct elapsed time', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 0, max: 60000 }),
                (elapsedMs) => {
                    // Record a screen transition
                    adBridge.recordScreenTransition();
                    
                    // Mock Date.now to simulate time passage
                    const originalDateNow = Date.now;
                    const transitionTime = originalDateNow();
                    Date.now = () => transitionTime + elapsedMs;
                    
                    try {
                        const timeSince = adBridge.getTimeSinceScreenTransition();
                        expect(timeSince).toBe(elapsedMs);
                    } finally {
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    test('multiple screen transitions reset the delay timer', () => {
        fc.assert(
            fc.property(
                fc.array(fc.integer({ min: 100, max: 2000 }), { minLength: 2, maxLength: 5 }),
                (delays) => {
                    const originalDateNow = Date.now;
                    let currentTime = originalDateNow();
                    Date.now = () => currentTime;
                    
                    try {
                        // Simulate multiple screen transitions with delays between them
                        for (let i = 0; i < delays.length; i++) {
                            adBridge.recordScreenTransition();
                            currentTime += delays[i];
                            Date.now = () => currentTime;
                        }
                        
                        // The time since last transition should be the last delay
                        const lastDelay = delays[delays.length - 1];
                        const timeSince = adBridge.getTimeSinceScreenTransition();
                        expect(timeSince).toBe(lastDelay);
                        
                        // canShowInterstitialAfterDelay should reflect the last delay
                        const canShow = adBridge.canShowInterstitialAfterDelay();
                        expect(canShow).toBe(lastDelay >= 1000);
                    } finally {
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });

    test('delay enforcement is independent of level completion count', () => {
        fc.assert(
            fc.property(
                fc.integer({ min: 0, max: 50 }),
                fc.integer({ min: 0, max: 2000 }),
                (completionCount, elapsedMs) => {
                    // Set up level completions
                    adBridge.resetLevelCompletionCount();
                    for (let i = 0; i < completionCount; i++) {
                        adBridge.incrementLevelCompletion();
                    }
                    
                    // Record screen transition and simulate time passage
                    adBridge.recordScreenTransition();
                    const originalDateNow = Date.now;
                    const transitionTime = originalDateNow();
                    Date.now = () => transitionTime + elapsedMs;
                    
                    try {
                        // Delay enforcement should only depend on time, not completion count
                        const canShow = adBridge.canShowInterstitialAfterDelay();
                        expect(canShow).toBe(elapsedMs >= 1000);
                    } finally {
                        Date.now = originalDateNow;
                    }
                }
            ),
            { numRuns: 100 }
        );
    });
});


/**
 * Feature: android-app-conversion, Property 4: Rewarded Video on World Completion
 *
 * *For any* level completion that results in all levels of a world being completed,
 * a rewarded video advertisement SHALL be triggered before proceeding.
 *
 * **Validates: Requirements 3.2**
 */
describe('Property 4: Rewarded Video on World Completion', () => {
    test('shouldShowRewardedVideo returns true when worldCompleted is true', () => {
        fc.assert(
            fc.property(
                fc.constant(true),
                (worldCompleted) => {
                    const shouldShow = adBridge.shouldShowRewardedVideo(worldCompleted);
                    expect(shouldShow).toBe(true);
                }
            ),
            { numRuns: 100 }
        );
    });

    test('shouldShowRewardedVideo returns false when worldCompleted is false', () => {
        fc.assert(
            fc.property(
                fc.constant(false),
                (worldCompleted) => {
                    const shouldShow = adBridge.shouldShowRewardedVideo(worldCompleted);
                    expect(shouldShow).toBe(false);
                }
            ),
            { numRuns: 100 }
        );
    });

    test('rewarded video trigger is determined solely by worldCompleted parameter', () => {
        fc.assert(
            fc.property(
                fc.boolean(),
                (worldCompleted) => {
                    const shouldShow = adBridge.shouldShowRewardedVideo(worldCompleted);
                    // Rewarded video should show if and only if worldCompleted is true
                    expect(shouldShow).toBe(worldCompleted === true);
                }
            ),
            { numRuns: 100 }
        );
    });

    test('rewarded video trigger is independent of level completion count', () => {
        fc.assert(
            fc.property(
                fc.boolean(),
                fc.integer({ min: 0, max: 50 }),
                (worldCompleted, levelCompletionCount) => {
                    // Set up various level completion counts
                    adBridge.resetLevelCompletionCount();
                    for (let i = 0; i < levelCompletionCount; i++) {
                        adBridge.incrementLevelCompletion();
                    }

                    // Rewarded video decision should only depend on worldCompleted
                    const shouldShow = adBridge.shouldShowRewardedVideo(worldCompleted);
                    expect(shouldShow).toBe(worldCompleted === true);
                }
            ),
            { numRuns: 100 }
        );
    });

    test('rewarded video trigger handles truthy/falsy values correctly', () => {
        // Test with explicit true
        expect(adBridge.shouldShowRewardedVideo(true)).toBe(true);
        
        // Test with explicit false
        expect(adBridge.shouldShowRewardedVideo(false)).toBe(false);
        
        // Test with undefined (should be false since undefined !== true)
        expect(adBridge.shouldShowRewardedVideo(undefined)).toBe(false);
        
        // Test with null (should be false since null !== true)
        expect(adBridge.shouldShowRewardedVideo(null)).toBe(false);
        
        // Test with 0 (should be false since 0 !== true)
        expect(adBridge.shouldShowRewardedVideo(0)).toBe(false);
        
        // Test with 1 (should be false since 1 !== true in strict equality)
        expect(adBridge.shouldShowRewardedVideo(1)).toBe(false);
        
        // Test with empty string (should be false)
        expect(adBridge.shouldShowRewardedVideo('')).toBe(false);
        
        // Test with non-empty string (should be false since string !== true)
        expect(adBridge.shouldShowRewardedVideo('true')).toBe(false);
    });

    test('rewarded video trigger is consistent across multiple calls with same input', () => {
        fc.assert(
            fc.property(
                fc.boolean(),
                fc.integer({ min: 2, max: 10 }),
                (worldCompleted, callCount) => {
                    const results = [];
                    
                    // Call shouldShowRewardedVideo multiple times with same input
                    for (let i = 0; i < callCount; i++) {
                        results.push(adBridge.shouldShowRewardedVideo(worldCompleted));
                    }
                    
                    // All results should be identical
                    const expectedResult = worldCompleted === true;
                    for (const result of results) {
                        expect(result).toBe(expectedResult);
                    }
                }
            ),
            { numRuns: 100 }
        );
    });
});
