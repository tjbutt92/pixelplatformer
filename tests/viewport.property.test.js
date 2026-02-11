/**
 * Property-Based Tests for Viewport Aspect Ratio Preservation
 * 
 * Tests that the game viewport maintains a 4:6 aspect ratio across all screen sizes
 * and is properly centered with letterboxing when needed.
 * 
 * @module tests/viewport.property.test
 */

import fc from 'fast-check';

/**
 * Target aspect ratio for the game canvas (4:6 = 0.6667)
 */
const TARGET_ASPECT_RATIO = 4 / 6;

/**
 * Tolerance for floating point comparisons
 */
const ASPECT_RATIO_TOLERANCE = 0.01;

/**
 * Calculates the optimal viewport dimensions that maintain a 4:6 aspect ratio
 * while fitting within the given screen dimensions.
 * 
 * The viewport is scaled to be as large as possible while:
 * 1. Maintaining the 4:6 aspect ratio
 * 2. Fitting entirely within the screen bounds
 * 
 * @param {number} screenWidth - The available screen width in pixels
 * @param {number} screenHeight - The available screen height in pixels
 * @returns {Object} The calculated viewport with width, height, x, y, and letterbox info
 */
function calculateViewport(screenWidth, screenHeight) {
    // Calculate the screen's aspect ratio
    const screenAspectRatio = screenWidth / screenHeight;
    
    let viewportWidth, viewportHeight;
    let letterboxType;
    
    if (screenAspectRatio > TARGET_ASPECT_RATIO) {
        // Screen is wider than 4:6 - constrain by height, add horizontal letterboxing
        viewportHeight = screenHeight;
        viewportWidth = screenHeight * TARGET_ASPECT_RATIO;
        letterboxType = 'horizontal';
    } else if (screenAspectRatio < TARGET_ASPECT_RATIO) {
        // Screen is taller than 4:6 - constrain by width, add vertical letterboxing
        viewportWidth = screenWidth;
        viewportHeight = screenWidth / TARGET_ASPECT_RATIO;
        letterboxType = 'vertical';
    } else {
        // Screen matches 4:6 exactly - no letterboxing needed
        viewportWidth = screenWidth;
        viewportHeight = screenHeight;
        letterboxType = 'none';
    }
    
    // Calculate centering offsets (letterbox margins)
    const x = (screenWidth - viewportWidth) / 2;
    const y = (screenHeight - viewportHeight) / 2;
    
    return {
        width: viewportWidth,
        height: viewportHeight,
        x: x,
        y: y,
        letterboxType: letterboxType,
        horizontalLetterbox: x,
        verticalLetterbox: y
    };
}

/**
 * Checks if a viewport fits within the screen bounds
 * 
 * @param {Object} viewport - The viewport object
 * @param {number} screenWidth - Screen width
 * @param {number} screenHeight - Screen height
 * @returns {boolean} True if viewport fits within screen
 */
function viewportFitsInScreen(viewport, screenWidth, screenHeight) {
    return viewport.width <= screenWidth + 0.001 && 
           viewport.height <= screenHeight + 0.001;
}

/**
 * Checks if a viewport is centered within the screen
 * 
 * @param {Object} viewport - The viewport object
 * @param {number} screenWidth - Screen width
 * @param {number} screenHeight - Screen height
 * @returns {boolean} True if viewport is centered
 */
function viewportIsCentered(viewport, screenWidth, screenHeight) {
    const expectedX = (screenWidth - viewport.width) / 2;
    const expectedY = (screenHeight - viewport.height) / 2;
    
    return Math.abs(viewport.x - expectedX) < 0.001 &&
           Math.abs(viewport.y - expectedY) < 0.001;
}

// Export for potential use in other modules
export { calculateViewport, TARGET_ASPECT_RATIO, ASPECT_RATIO_TOLERANCE };

describe('Viewport Property Tests', () => {
    /**
     * Feature: android-app-conversion, Property 7: Viewport Aspect Ratio Preservation
     * 
     * *For any* screen dimensions, the calculated game viewport SHALL maintain
     * a 4:6 aspect ratio, centered within the available space with appropriate
     * letterboxing.
     * 
     * **Validates: Requirements 5.1, 5.2**
     */
    describe('Property 7: Viewport Aspect Ratio Preservation', () => {
        test('viewport maintains 4:6 aspect ratio for any screen dimensions', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 2000 }), // screen width
                    fc.integer({ min: 300, max: 3000 }), // screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        const aspectRatio = viewport.width / viewport.height;
                        const expectedRatio = TARGET_ASPECT_RATIO;
                        
                        // Allow small floating point tolerance
                        expect(Math.abs(aspectRatio - expectedRatio)).toBeLessThan(ASPECT_RATIO_TOLERANCE);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('viewport is centered within the available space', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 2000 }), // screen width
                    fc.integer({ min: 300, max: 3000 }), // screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        
                        // Verify viewport is centered
                        expect(viewportIsCentered(viewport, screenWidth, screenHeight)).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('letterboxing is applied when screen aspect ratio differs from 4:6', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 2000 }), // screen width
                    fc.integer({ min: 300, max: 3000 }), // screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        const screenAspectRatio = screenWidth / screenHeight;
                        
                        // Use a larger tolerance for floating point comparisons
                        const tolerance = 0.01;
                        
                        if (screenAspectRatio > TARGET_ASPECT_RATIO + tolerance) {
                            // Screen is wider - should have horizontal letterboxing
                            expect(viewport.letterboxType).toBe('horizontal');
                            expect(viewport.horizontalLetterbox).toBeGreaterThan(0);
                        } else if (screenAspectRatio < TARGET_ASPECT_RATIO - tolerance) {
                            // Screen is taller - should have vertical letterboxing
                            expect(viewport.letterboxType).toBe('vertical');
                            expect(viewport.verticalLetterbox).toBeGreaterThan(0);
                        } else {
                            // Screen is close to 4:6 - letterboxing may be minimal or none
                            // Just verify the viewport maintains aspect ratio
                            const viewportRatio = viewport.width / viewport.height;
                            expect(Math.abs(viewportRatio - TARGET_ASPECT_RATIO)).toBeLessThan(ASPECT_RATIO_TOLERANCE);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('viewport fits within screen bounds for any screen size', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 2000 }), // screen width
                    fc.integer({ min: 300, max: 3000 }), // screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        
                        // Viewport should never exceed screen dimensions
                        expect(viewportFitsInScreen(viewport, screenWidth, screenHeight)).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('viewport maximizes available space while maintaining aspect ratio', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 2000 }), // screen width
                    fc.integer({ min: 300, max: 3000 }), // screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        
                        // Either width or height should match the screen dimension
                        // (the constraining dimension)
                        const widthMatches = Math.abs(viewport.width - screenWidth) < 0.001;
                        const heightMatches = Math.abs(viewport.height - screenHeight) < 0.001;
                        
                        expect(widthMatches || heightMatches).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('viewport position plus dimensions equals screen dimensions', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 2000 }), // screen width
                    fc.integer({ min: 300, max: 3000 }), // screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        
                        // The viewport plus both letterbox margins should equal screen size
                        const totalWidth = viewport.width + (2 * viewport.x);
                        const totalHeight = viewport.height + (2 * viewport.y);
                        
                        expect(Math.abs(totalWidth - screenWidth)).toBeLessThan(0.01);
                        expect(Math.abs(totalHeight - screenHeight)).toBeLessThan(0.01);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    /**
     * Additional property tests for edge cases and specific scenarios
     */
    describe('Viewport Edge Cases', () => {
        test('viewport handles extreme aspect ratios (very wide screens)', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1000, max: 2000 }), // wide screen width
                    fc.integer({ min: 300, max: 500 }),   // short screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        const aspectRatio = viewport.width / viewport.height;
                        
                        expect(Math.abs(aspectRatio - TARGET_ASPECT_RATIO)).toBeLessThan(ASPECT_RATIO_TOLERANCE);
                        expect(viewport.letterboxType).toBe('horizontal');
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('viewport handles extreme aspect ratios (very tall screens)', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 400 }),   // narrow screen width
                    fc.integer({ min: 1500, max: 3000 }), // tall screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        const aspectRatio = viewport.width / viewport.height;
                        
                        expect(Math.abs(aspectRatio - TARGET_ASPECT_RATIO)).toBeLessThan(ASPECT_RATIO_TOLERANCE);
                        expect(viewport.letterboxType).toBe('vertical');
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('viewport handles screens close to 4:6 aspect ratio', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 800 }),
                    (baseWidth) => {
                        // Create a screen that's exactly 4:6
                        const screenWidth = baseWidth;
                        const screenHeight = baseWidth / TARGET_ASPECT_RATIO;
                        
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        const aspectRatio = viewport.width / viewport.height;
                        
                        expect(Math.abs(aspectRatio - TARGET_ASPECT_RATIO)).toBeLessThan(ASPECT_RATIO_TOLERANCE);
                        // Should have minimal or no letterboxing
                        expect(viewport.horizontalLetterbox).toBeCloseTo(0, 1);
                        expect(viewport.verticalLetterbox).toBeCloseTo(0, 1);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('viewport dimensions are always positive', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 200, max: 2000 }), // screen width
                    fc.integer({ min: 300, max: 3000 }), // screen height
                    (screenWidth, screenHeight) => {
                        const viewport = calculateViewport(screenWidth, screenHeight);
                        
                        expect(viewport.width).toBeGreaterThan(0);
                        expect(viewport.height).toBeGreaterThan(0);
                        expect(viewport.x).toBeGreaterThanOrEqual(0);
                        expect(viewport.y).toBeGreaterThanOrEqual(0);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});
