// world1.js

/*
World 1: JUMP! (Levels 1-6)
Focus: Pure platforming challenge.
No enemies. Progression: Stationary -> Double Jump -> Moving Platforms.
*/

export const world1Levels = [
    // Level 1: The Basic Hop (Stationary Platforms)
    {
        name: "Basic Hop",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 100, y: 510, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 430, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 350, pixelWidth: 8, pixelHeight: 3 },
        ],
        enemies: [],
        exit: { x: 350, y: 280, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 2: Double Jump Gap (Requires Double Jump) - Gap is now clearly double-jump distance
    {
        name: "Double Gap",
        platforms: [
            { x: 0, y: 580, pixelWidth: 5, pixelHeight: 10 },
            { x: 190, y: 580, pixelWidth: 5, pixelHeight: 10 },
            { x: 300, y: 440, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [],
        exit: { x: 170, y: 380, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 3: Vertical Ascent (Double Jump Precision) - Reduced vertical spacing from 80 to 70 pixels
    {
        name: "Vertical Test",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 250, y: 480, pixelWidth: 5, pixelHeight: 3 }, 
            { x: 100, y: 380, pixelWidth: 5, pixelHeight: 3 },
            { x: 250, y: 280, pixelWidth: 5,  pixelHeight: 3 }, 
            { x: 100, y: 180, pixelWidth: 5,  pixelHeight: 3 }, 
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [],
        exit: { x: 250, y: 50, width: 20, height: 20 }, 
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 4: Basic Mover (Single Moving Platform)
    {
        name: "Basic Mover",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 150, y: 500, pixelWidth: 8,  pixelHeight: 3, moving: { minX: 100, maxX: 300, speed: 1.0, direction: 1 }, oneWay: true },
            { x: 350, y: 400, pixelWidth: 5, pixelHeight: 3 },
        ],
        enemies: [],
        exit: { x: 180, y: 280, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 5: Complex Movement (Multiple Moving Platforms)
    {
        name: "Complex Flow",
        platforms: [
            { x: 0, y: 580, pixelWidth: 5, pixelHeight: 10 },
            { x: 80, y: 450, pixelWidth: 8,  pixelHeight: 3, moving: { minX: 50, maxX: 200, speed: 1.5, direction: 1 }, oneWay: true },
            { x: 300, y: 320, pixelWidth: 5,  pixelHeight: 3, moving: { minX: 250, maxX: 400, speed: 1.2, direction: -1 }, oneWay: true }, 
            { x: 150, y: 200, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [],
        exit: { x: 180, y: 176, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 6: The Gauntlet (Moving Platforms Finale)
    {
        name: "The Gauntlet",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 150, y: 500, pixelWidth: 5,  pixelHeight: 3, moving: { minX: 100, maxX: 250, speed: 1.0, direction: 1 }, oneWay: true },
            { x: 300, y: 420, pixelWidth: 5,  pixelHeight: 3, moving: { minX: 200, maxX: 450, speed: 0.8, direction: -1 }, oneWay: true }, 
            { x: 200, y: 300, pixelWidth: 5,  pixelHeight: 3, moving: { minX: 150, maxX: 300, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 50, y: 200, pixelWidth: 8,  pixelHeight: 3 },
        ],
        enemies: [],
        exit: { x: 80, y: 176, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
];
