// world4.js

/*
World 4: SHIELDS & STRATEGY (Levels 19-24)
Focus: Heavily on shielded enemies. Levels are designed like puzzles, forcing the player
to find the correct angle or position to attack. This tests positioning and movement.
Progression: Flanking -> Pincer Traps -> Moving Shields -> Infiltration -> The Fortress.
*/

export const world4Levels = [
    // Level 19: The Flank (Basic shielded enemy)
    {
        name: "The Flank",
        platforms: [
            { x: 0, y: 580, pixelWidth: 15, pixelHeight: 10 },
            { x: 200, y: 580, pixelWidth: 3, pixelHeight: 10 },
            { x: 280, y: 580, pixelWidth: 25, pixelHeight: 10 },
        ],
        enemies: [
            { x: 202, y: 564, width: 12, height: 12, health: 1, shield: 'left' }
        ],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 },
        refreshPixel: null
    },
    // Level 20: Pincer Alley (Two shielded enemies facing each other)
    {
        name: "Pincer Alley",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 150, y: 500, pixelWidth: 15, pixelHeight: 3 },
        ],
        enemies: [
            { x: 160, y: 484, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 250, y: 484, width: 12, height: 12, health: 2, shield: 'right' }
        ],
        exit: { x: 20, y: 556, width: 20, height: 20 },
        playerStart: { x: 350, y: 550 },
        refreshPixel: null
    },
    // Level 21: Shifting Guards (Shielded enemies on moving platforms)
    {
        name: "Shifting Guards",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 150, y: 500, pixelWidth: 10, pixelHeight: 3, moving: { minX: 50, maxX: 300, speed: 1.0, direction: 1 } },
            { x: 150, y: 380, pixelWidth: 10, pixelHeight: 3, moving: { minX: 150, maxX: 300, speed: 1.2, direction: -1 } },
        ],
        enemies: [
            { x: 160, y: 484, width: 12, height: 12, health: 2, shield: 'left', onPlatform: true },
            { x: 150, y: 364, width: 12, height: 12, health: 1, shield: 'right', onPlatform: true }
        ],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 22: Infiltration (Using one-way platforms to get behind enemies)
    {
        name: "Infiltration",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 100, y: 450, pixelWidth: 2, pixelHeight: 3 },
            { x: 250, y: 450, pixelWidth: 2, pixelHeight: 3 },
            { x: 150, y: 350, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 100, y: 434, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 251, y: 434, width: 12, height: 12, health: 2, shield: 'left' }
        ],
        exit: { x: 180, y: 326, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 23: Crossfire Citadel (Central tower with shielded guards on each side)
    {
        name: "Crossfire Citadel",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 350, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 150, y: 450, pixelWidth: 15, pixelHeight: 30 },
            { x: 50, y: 350, pixelWidth: 5, pixelHeight: 3 },
            { x: 300, y: 350, pixelWidth: 5, pixelHeight: 3 },
        ],
        enemies: [
            { x: 120, y: 564, width: 12, height: 12, health: 1, shield: 'right' },
            { x: 280, y: 564, width: 12, height: 12, health: 1, shield: 'left' },
            { x: 180, y: 300, width: 12, height: 12, health: 2, shield: 'left' }
        ],
        exit: { x: 180, y: 426, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 360, y: 550 }
    },
    // Level 24: The Fortress (Final challenge with moving, shielded, multi-hit enemies)
    {
        name: "The Fortress",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 100, y: 500, pixelWidth: 5, pixelHeight: 3, moving: { minY: 200, maxY: 500, speed: 1.5, direction: -1 } },
            { x: 250, y: 400, pixelWidth: 20, pixelHeight: 3 },
            { x: 250, y: 250, pixelWidth: 20, pixelHeight: 3 },
        ],
        enemies: [
            { x: 260, y: 384, width: 12, height: 12, health: 2, shield: 'right', moving: { minX: 260, maxX: 380, speed: 0.8, direction: 1 }, onPlatform: true },
            { x: 260, y: 234, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 340, y: 564, width: 12, height: 12, health: 2, shield: 'right', shoots: true }
        ],
        exit: { x: 20, y: 556, width: 20, height: 20 },
        playerStart: { x: 380, y: 550 },
        refreshPixel: { x: 380, y: 230 }
    }
];