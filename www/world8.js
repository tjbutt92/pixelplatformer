/*
World 8: HIGH VELOCITY (Levels 43-48)
Focus: Extreme speed and momentum. Levels are built around fast-moving platforms,
quick enemy encounters, and maintaining forward momentum.
Progression: Launch Pad -> The Ascent -> Conveyor Belt -> Cross-Traffic -> Freefall -> Full Throttle
*/

export const world8Levels = [
    // Level 43: Launch Pad (Introduction to high-speed platforms)
    {
        name: "Launch Pad",
        platforms: [
            { x: 0, y: 580, pixelWidth: 15, pixelHeight: 10 },
            { x: 150, y: 500, pixelWidth: 10, pixelHeight: 3, moving: { minX: 150, maxX: 400, speed: 4.5, direction: 1 } },
            { x: 200, y: 380, pixelWidth: 10, pixelHeight: 3, moving: { minX: 50, maxX: 200, speed: 4.5, direction: -1 } },
            { x: 0, y: 260, pixelWidth: 15, pixelHeight: 10 },
        ],
        enemies: [],
        exit: { x: 10, y: 236, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },

    // Level 44: The Ascent (Fast vertical platforming)
    {
        name: "The Ascent",
        platforms: [
            { x: 180, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 150, y: 450, pixelWidth: 8, pixelHeight: 3, moving: { minY: 350, maxY: 500, speed: 2, direction: -1 } },
            { x: 250, y: 300, pixelWidth: 8, pixelHeight: 3, moving: { minY: 200, maxY: 350, speed: 2, direction: -1 } },
            { x: 150, y: 150, pixelWidth: 8, pixelHeight: 3, moving: { minY: 50, maxY: 200, speed: 2, direction: -1 } },
            { x: 0, y: 80, pixelWidth: 10, pixelHeight: 10 },
        ],
        enemies: [
             { x: 100, y: 400, width: 12, height: 12, health: 2 },
             { x: 350, y: 250, width: 12, height: 12, health: 2 },
             { x: 300, y: 100, width: 12, height: 12, health: 2 },
        ],
        exit: { x: 10, y: 56, width: 20, height: 20 },
        playerStart: { x: 200, y: 550 },
        refreshPixel: null
    },

    // Level 45: Conveyor Cascade (Drop down a series of opposing conveyor belts)
    {
        name: "Conveyor Cascade",
        platforms: [
            { x: 0, y: 80, pixelWidth: 5, pixelHeight: 3 },
            { x: 75, y: 0, pixelWidth: 3, pixelHeight: 13 },
            { x: 40, y: 580, pixelWidth: 1, pixelHeight: 5, moving: { minX: 0, maxX: 80, speed: 1, direction: 1 } },
            { x: 200, y: 580, pixelWidth: 1, pixelHeight: 5, moving: { minX: 160, maxX: 240, speed: 1, direction: -1 } },
            { x: 360, y: 580, pixelWidth: 1, pixelHeight: 5, moving: { minX: 320, maxX: 400, speed: 1, direction: 1 } },
            { x: 360, y: 440, pixelWidth: 1, pixelHeight: 3, oneWay: true },
            { x: 260, y: 310, pixelWidth: 1, pixelHeight: 3, oneWay: true },
            { x: 160, y: 180, pixelWidth: 1, pixelHeight: 3, oneWay: true },
            { x: 260, y: 100, pixelWidth: 1, pixelHeight: 3, oneWay: true },

        ],
        enemies: [
        ],
        exit: { x: 360, y: 36, width: 20, height: 20 },
        playerStart: { x: 10, y: 50 },
        refreshPixel: null
    },

    // Level 46: Cross-Traffic (Navigating intersecting horizontal and vertical platforms)
    {
        name: "Cross-Traffic",
        platforms: [
            { x: 0, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 100, y: 500, pixelWidth: 3, pixelHeight: 3, moving: { minX: 100, maxX: 300, speed: 1, direction: 1 } },
            { x: 100, y: 280, pixelWidth: 3, pixelHeight: 3, moving: { minX: 100, maxX: 300, speed: 2, direction: 1 } },
            { x: 150, y: 450, pixelWidth: 3, pixelHeight: 3, moving: { minY: 285, maxY: 580, speed: 2, direction: -1 } },
            { x: 250, y: 450, pixelWidth: 3, pixelHeight: 3, moving: { minY: 285, maxY: 580, speed: 2, direction: 1 } },
            { x: 100, y: 180, pixelWidth: 3, pixelHeight: 3, moving: { minX: 100, maxX: 300, speed: 1, direction: 1 } },
            { x: 350, y: 80, pixelWidth: 10, pixelHeight: 10 },
        ],
        enemies: [
             { x: 350, y: 464, width: 12, height: 12, health: 2, shoots: true },
             { x: 350, y: 264, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 360, y: 56, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },

    // Level 47: Gauntlet (A long rush with varied high-speed challenges)
    {
        name: "Gauntlet",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 3 },
            { x: 100, y: 480, pixelWidth: 40, pixelHeight: 8 },
            { x: 200, y: 380, pixelWidth: 25, pixelHeight: 8 },
            { x: 300, y: 280, pixelWidth: 15, pixelHeight: 8 },
        ],
        enemies: [
            { x: 380, y: 564, width: 12, height: 12, health: 2, moving: { minX: 50, maxX: 380, speed: 2.5, direction: 1 } },
            { x: 380, y: 464, width: 12, height: 12, health: 2, moving: { minX: 100, maxX: 380, speed: 2, direction: 1 } },
            { x: 380, y: 364, width: 12, height: 12, health: 2, moving: { minX: 200, maxX: 380, speed: 1.5, direction: 1 } },
            { x: 380, y: 264, width: 12, height: 12, health: 2, moving: { minX: 300, maxX: 380, speed: 1, direction: 1 } },
        ],
        exit: { x: 380, y: 156, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },

    // Level 48: Full Throttle (Final test of speed, precision, and endurance)
    {
        name: "Full Throttle",
        platforms: [
            { x: 0, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 100, y: 550, pixelWidth: 15, pixelHeight: 3, moving: { minX: 100, maxX: 300, speed: 3, direction: 1 } },
            { x: 350, y: 450, pixelWidth: 3, pixelHeight: 3, moving: { minY: 150, maxY: 450, speed: 2, direction: -1 } },
            { x: 250, y: 300, pixelWidth: 3, pixelHeight: 3, moving: { minY: 150, maxY:400, speed: 2, direction: 1 } },
            { x: 50, y: 150, pixelWidth: 25, pixelHeight: 3 },
        ],
        enemies: [
            { x: 125, y: 534, width: 12, height: 12, health: 2, onPlatform: true, shield: 'left' },
            { x: 300, y: 350, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 100, y: 134, width: 12, height: 12, health: 2, moving: { minX: 80, maxX: 250, speed: 3, direction: 1 } },
        ],
        exit: { x: 60, y: 126, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    }
];
