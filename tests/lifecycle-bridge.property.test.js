/**
 * Property-Based Tests for Lifecycle Bridge Module
 * 
 * Tests the pause/resume and back button functionality using fast-check
 * to verify properties hold across all valid inputs.
 * 
 * @module tests/lifecycle-bridge.property.test
 */

import fc from 'fast-check';

let App;
let lifecycleBridge;

// Valid game states
const GAME_STATES = ['menu', 'levelSelect', 'playing', 'ready'];

beforeEach(async () => {
    jest.resetModules();
    
    const appMock = await import('@capacitor/app');
    App = appMock.App;
    App._reset();
    
    lifecycleBridge = await import('../lifecycle-bridge.js');
});

describe('Lifecycle Bridge Property Tests', () => {
    /**
     * Feature: android-app-conversion, Property 8: Pause/Resume Round-Trip
     * 
     * *For any* game state before pausing, moving the app to background and then
     * returning to foreground SHALL restore the game to the same paused state.
     * 
     * **Validates: Requirements 6.1, 6.2**
     */
    describe('Property 8: Pause/Resume Round-Trip', () => {
        test('pause sets isPaused to true', () => {
            lifecycleBridge.initialize({});
            
            expect(lifecycleBridge.isGamePaused()).toBe(false);
            lifecycleBridge.pauseGame();
            expect(lifecycleBridge.isGamePaused()).toBe(true);
        });

        test('resume sets isPaused to false', () => {
            lifecycleBridge.initialize({});
            
            lifecycleBridge.pauseGame();
            expect(lifecycleBridge.isGamePaused()).toBe(true);
            lifecycleBridge.resumeGame();
            expect(lifecycleBridge.isGamePaused()).toBe(false);
        });

        test('pause/resume round-trip restores paused state', () => {
            fc.assert(
                fc.property(
                    fc.array(fc.boolean(), { minLength: 1, maxLength: 20 }),
                    (pauseResumeSequence) => {
                        lifecycleBridge.initialize({});
                        
                        for (const shouldPause of pauseResumeSequence) {
                            if (shouldPause) {
                                lifecycleBridge.pauseGame();
                            } else {
                                lifecycleBridge.resumeGame();
                            }
                        }
                        
                        const lastAction = pauseResumeSequence[pauseResumeSequence.length - 1];
                        expect(lifecycleBridge.isGamePaused()).toBe(lastAction);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('app state change to background triggers pause', () => {
            let pauseCalled = false;
            lifecycleBridge.initialize({
                onPause: () => { pauseCalled = true; }
            });
            
            App._simulateAppStateChange(false);
            expect(pauseCalled).toBe(true);
            expect(lifecycleBridge.isGamePaused()).toBe(true);
        });

        test('app state change to foreground triggers resume', () => {
            let resumeCalled = false;
            lifecycleBridge.initialize({
                onResume: () => { resumeCalled = true; }
            });
            
            lifecycleBridge.pauseGame();
            App._simulateAppStateChange(true);
            expect(resumeCalled).toBe(true);
            expect(lifecycleBridge.isGamePaused()).toBe(false);
        });
    });

    /**
     * Feature: android-app-conversion, Property 9: Back Button Gameplay Behavior
     * 
     * *For any* back button press while the game state is 'playing', the game
     * SHALL transition to paused state.
     * 
     * **Validates: Requirements 6.3**
     */
    describe('Property 9: Back Button Gameplay Behavior', () => {
        test('back button during gameplay pauses the game', () => {
            let pauseCalled = false;
            lifecycleBridge.initialize({
                onPause: () => { pauseCalled = true; }
            });
            
            lifecycleBridge.setGameState('playing');
            App._simulateBackButton();
            
            expect(pauseCalled).toBe(true);
            expect(lifecycleBridge.isGamePaused()).toBe(true);
        });

        test('game state is correctly tracked', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(...GAME_STATES),
                    (gameState) => {
                        lifecycleBridge.initialize({});
                        lifecycleBridge.setGameState(gameState);
                        expect(lifecycleBridge.getGameState()).toBe(gameState);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('back button behavior depends on current game state', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(...GAME_STATES),
                    (gameState) => {
                        let pauseCalled = false;
                        lifecycleBridge.initialize({
                            onPause: () => { pauseCalled = true; }
                        });
                        
                        lifecycleBridge.setGameState(gameState);
                        App._simulateBackButton();
                        
                        if (gameState === 'playing') {
                            expect(pauseCalled).toBe(true);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    /**
     * Additional property: Idempotent pause/resume
     */
    describe('Idempotent Operations', () => {
        test('multiple pause calls have same effect as single call', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 10 }),
                    (callCount) => {
                        lifecycleBridge.initialize({});
                        
                        for (let i = 0; i < callCount; i++) {
                            lifecycleBridge.pauseGame();
                        }
                        
                        expect(lifecycleBridge.isGamePaused()).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('multiple resume calls have same effect as single call', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 10 }),
                    (callCount) => {
                        lifecycleBridge.initialize({});
                        lifecycleBridge.pauseGame();
                        
                        for (let i = 0; i < callCount; i++) {
                            lifecycleBridge.resumeGame();
                        }
                        
                        expect(lifecycleBridge.isGamePaused()).toBe(false);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});
