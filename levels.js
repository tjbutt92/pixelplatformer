// levels.js

// Level data for Pixel Platformer

// WORLD 1 LEVELS
const world1Levels = [
    // Level 1: The Jump (Tutorial)
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 25, pixelHeight: 3 },
            { x: 280, y: 540, pixelWidth: 15, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [],
        exit: { x: 350, y: 516, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
    // Level 2: The First Shot (Tutorial)
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [ { x: 250, y: 564, width: 12, height: 12, health: 1 } ],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
    // Level 3: The Refresh (Tutorial)
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 3 },
            { x: 150, y: 520, pixelWidth: 10, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [
            { x: 200, y: 564, width: 12, height: 12, health: 1, shield: 'right' },
            { x: 300, y: 564, width: 12, height: 12, health: 1 }
        ],
        refreshPixel: { x: 180, y: 500 },
        exit: { x: 30, y: 556, width: 20, height: 20 },
        playerStart: { x: 360, y: 550 }
    },
    // Level 4: The Climb
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 3 },
            { x: 100, y: 540, pixelWidth: 8, pixelHeight: 2 },
            { x: 200, y: 500, pixelWidth: 8, pixelHeight: 2, moving: { minX: 175, maxX: 275, speed: 0.4, direction: 1 } },
            { x: 300, y: 460, pixelWidth: 8, pixelHeight: 2 },
            { x: 200, y: 420, pixelWidth: 8, pixelHeight: 2 },
            { x: 0, y: 380, pixelWidth: 18, pixelHeight: 2 },
            { x: 50, y: 320, pixelWidth: 30, pixelHeight:2 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10}
        ],
        enemies: [
            { x: 225, y: 484, width: 12, height: 12, health: 1 },
            { x: 125, y: 364, width: 12, height: 12, health: 1, shield: 'right' },
            { x: 180, y: 304, width: 12, height: 12, health: 1 }
        ],
        refreshPixel: { x: 350, y: 440 },
        exit: { x: 350, y: 296, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
    // Level 5: The Gauntlet
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 3 },
            { x: 0, y: 450, pixelWidth: 30, pixelHeight: 3 },
            { x: 320, y: 450, pixelWidth: 8, pixelHeight: 3, moving: { minX: 280, maxX: 360, speed: 1.2, direction: 1 } },
            { x: 100, y: 300, pixelWidth: 50, pixelHeight: 3, oneWay: true},
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 },
        ],
        enemies: [
            { x: 330, y: 564, width: 12, height: 12, health: 1, shield: 'left' },
            { x: 300, y: 564, width: 12, height: 12, health: 1 },
            { x: 80, y: 434, width: 12, height: 12, health: 1, shield: 'right' },
            { x: 100, y: 434, width: 12, height: 12, health: 1 },
            { x: 330, y: 284, width: 12, height: 12, health: 1, shield: 'left' },
            { x: 300, y: 284, width: 12, height: 12, health: 1, shield: 'left' },
            { x: 280, y: 284, width: 12, height: 12, health: 1 },
        ],
        refreshPixel: { x: 20, y: 430 },
        exit: { x: 200, y: 266, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
    // Level 6: The Ascent
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 15, pixelHeight: 3 },
            { x: 220, y: 520, pixelWidth: 8, pixelHeight: 2, moving: { minX: 200, maxX: 280, speed: 0.6, direction: 1 } },
            { x: 320, y: 490, pixelWidth: 8, pixelHeight: 2 },
            { x: 250, y: 430, pixelWidth: 6, pixelHeight: 2, oneWay: true },
            { x: 150, y: 380, pixelWidth: 6, pixelHeight: 2 },
            { x: 50, y: 330, pixelWidth: 8, pixelHeight: 2, moving: { minX: 30, maxX: 100, speed: 0.8, direction: 1 } },
            { x: 100, y: 280, pixelWidth: 12, pixelHeight: 2 },
            { x: 240, y: 220, pixelWidth: 12, pixelHeight: 2 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 },
        ],
        enemies: [
            { x: 324, y: 474, width: 12, height: 12, health: 1 },
            { x: 154, y: 364, width: 12, height: 12, health: 1 },
            { x: 105, y: 264, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 260, y: 204, width: 12, height: 12, health: 1, shield: 'left' }
        ],
        refreshPixel: { x: 60, y: 310 },
        exit: { x: 350, y: 196, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
];

// WORLD 2 LEVELS
const world2Levels = [
    // Level 7: Precision
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 560, pixelWidth: 2, pixelHeight: 2, oneWay: true },
            { x: 180, y: 530, pixelWidth: 2, pixelHeight: 2, moving: { minX: 170, maxX: 200, speed: 1.5, direction: 1 } },
            { x: 260, y: 500, pixelWidth: 2, pixelHeight: 2, oneWay: true },
            { x: 340, y: 470, pixelWidth: 6, pixelHeight: 20 },
            { x: 250, y: 400, pixelWidth: 2, pixelHeight: 2, moving: { minX: 230, maxX: 270, speed: 0.7, direction: 1 } },
            { x: 170, y: 370, pixelWidth: 2, pixelHeight: 2, oneWay: true },
            { x: 90, y: 340, pixelWidth: 2, pixelHeight: 2 },
            { x: 10, y: 300, pixelWidth: 12, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 },
        ],
        enemies: [
            { x: 262, y: 484, width: 12, height: 12, health: 1 },
            { x: 172, y: 354, width: 12, height: 12, health: 1 },
            { x: 20, y: 284, width: 12, height: 12, health: 1 },
            { x: 60, y: 284, width: 12, height: 12, health: 1 },
        ],
        refreshPixel: { x: 350, y: 400 },
        exit: { x: 350, y: 250, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 }
    },
    // Level 8: Shield Tactics
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 20, pixelHeight: 3 },
            { x: 80, y: 520, pixelWidth: 20, pixelHeight: 3 },
            { x: 180, y: 460, pixelWidth: 20, pixelHeight: 3 },
            { x: 60, y: 400, pixelWidth: 20, pixelHeight: 3 },
            { x: 220, y: 340, pixelWidth: 20, pixelHeight: 3 },
            { x: 30, y: 280, pixelWidth: 20, pixelHeight: 3 },
            { x: 280, y: 220, pixelWidth: 25, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [
            { x: 90, y: 504, width: 12, height: 12, health: 1, shield: 'left' },
            { x: 190, y: 444, width: 12, height: 12, health: 1, shield: 'right' },
            { x: 70, y: 384, width: 12, height: 12, health: 1, shield: 'left' },
            { x: 230, y: 324, width: 12, height: 12, health: 1, shield: 'right' },
            { x: 40, y: 264, width: 12, height: 12, health: 1, shield: 'left' },
            { x: 290, y: 204, width: 12, height: 12, health: 2, shield: 'right' }
        ],
        refreshPixel: { x: 300, y: 200 },
        exit: { x: 320, y: 196, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
    // Level 9: Fast Platforms
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 15, pixelHeight: 3 },
            { x: 100, y: 520, pixelWidth: 10, pixelHeight: 2, moving: { minX: 80, maxX: 200, speed: 1.8, direction: 1 } },
            { x: 250, y: 460, pixelWidth: 10, pixelHeight: 2, moving: { minX: 200, maxX: 350, speed: 2.0, direction: -1 } },
            { x: 80, y: 400, pixelWidth: 10, pixelHeight: 2, moving: { minX: 60, maxX: 180, speed: 1.6, direction: 1 } },
            { x: 300, y: 340, pixelWidth: 10, pixelHeight: 2, moving: { minX: 280, maxX: 370, speed: 1.9, direction: -1 } },
            { x: 150, y: 280, pixelWidth: 12, pixelHeight: 2, moving: { minX: 100, maxX: 250, speed: 1.7, direction: 1 } },
            { x: 320, y: 220, pixelWidth: 20, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [
            { x: 254, y: 444, width: 12, height: 12, health: 1 },
            { x: 84, y: 384, width: 12, height: 12, health: 1 },
            { x: 304, y: 324, width: 12, height: 12, health: 1 },
            { x: 154, y: 264, width: 12, height: 12, health: 1 },
            { x: 330, y: 204, width: 12, height: 12, health: 2, shield: 'left' }
        ],
        refreshPixel: { x: 340, y: 200 },
        exit: { x: 350, y: 196, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
    // Level 10: Sniper Challenge
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 30, pixelHeight: 3 },
            { x: 180, y: 520, pixelWidth: 4, pixelHeight: 2 },
            { x: 320, y: 460, pixelWidth: 4, pixelHeight: 2 },
            { x: 80, y: 400, pixelWidth: 4, pixelHeight: 2 },
            { x: 280, y: 340, pixelWidth: 4, pixelHeight: 2 },
            { x: 40, y: 280, pixelWidth: 4, pixelHeight: 2 },
            { x: 240, y: 220, pixelWidth: 4, pixelHeight: 2 },
            { x: 150, y: 160, pixelWidth: 25, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [
            { x: 182, y: 504, width: 12, height: 12, health: 1 },
            { x: 322, y: 444, width: 12, height: 12, health: 1 },
            { x: 82, y: 384, width: 12, height: 12, health: 1 },
            { x: 282, y: 324, width: 12, height: 12, health: 1 },
            { x: 42, y: 264, width: 12, height: 12, health: 1 },
            { x: 242, y: 204, width: 12, height: 12, health: 1 },
        ],
        refreshPixel: { x: 20, y: 560 },
        exit: { x: 350, y: 136, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
    // Level 11: Ultimate Challenge
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 },
            { x: 300, y: 450, pixelWidth: 10, pixelHeight: 2, moving: { minX: 250, maxX: 350, speed: 1.0, direction: 1 } },
            { x: 50, y: 350, pixelWidth: 10, pixelHeight: 2, oneWay: true },
            { x: 200, y: 250, pixelWidth: 20, pixelHeight: 2 },
            { x: 80, y: 150, pixelWidth: 10, pixelHeight: 2, moving: { minX: 50, maxX: 150, speed: 1.2, direction: -1 } }
        ],
        enemies: [
            { x: 100, y: 564, width: 12, height: 12, health: 1, shield: 'right' },
            { x: 324, y: 434, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 74, y: 334, width: 12, height: 12, health: 1 },
            { x: 224, y: 234, width: 12, height: 12, health: 1 },
        ],
        refreshPixel: { x: 350, y: 560 },
        exit: { x: 300, y: 126, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
    // Level 12: The Finale
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 },
            { x: 100, y: 500, pixelWidth: 5, pixelHeight: 2, moving: { minX: 80, maxX: 150, speed: 2.0, direction: 1 } },
            { x: 250, y: 400, pixelWidth: 5, pixelHeight: 2, moving: { minX: 230, maxX: 300, speed: 2.2, direction: -1 } },
            { x: 150, y: 300, pixelWidth: 5, pixelHeight: 2, moving: { minX: 130, maxX: 200, speed: 2.5, direction: 1 } },
            { x: 300, y: 200, pixelWidth: 10, pixelHeight: 2, oneWay: true },
            { x: 50, y: 100, pixelWidth: 20, pixelHeight: 3 }
        ],
        enemies: [
            { x: 124, y: 564, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 274, y: 484, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 174, y: 384, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 324, y: 284, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 100, y: 84, width: 12, height: 12, health: 3, shield: 'right' },
            { x: 150, y: 84, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        refreshPixel: { x: 20, y: 560 },
        exit: { x: 350, y: 76, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    },
];

// The end-of-game level (optional)
const finalLevel = [
    {
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 3 },
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 }
    }
];


// Combine all level arrays into one master array.
// This is crucial for the game logic to access any level by its global index.
const allLevels = [
    ...world1Levels,
    ...world2Levels,
    ...finalLevel
];