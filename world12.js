// world12.js

/*
World 12: MOMENTUM (Levels 67-72)
Focus: Timing and rhythm-based gameplay with large scrolling levels.
Synchronized moving platforms, enemies that require precise timing to defeat.
Difficulty: 5.5-6.0 - Combines platforming skill with combat timing across multi-screen levels.
Progression: First Flow -> Sync Jump -> The Weave -> Rhythm Section -> Chain Reaction -> Flow State
*/

export const world12Levels = [
    // Level 67: First Flow (Introduction to synchronized platforms - 2 screens wide)
    {
        name: "First Flow",
        levelWidth: 800,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 12, pixelHeight: 10 },
            { x: 150, y: 500, pixelWidth: 6, pixelHeight: 3, moving: { minX: 120, maxX: 250, speed: 1.4, direction: 1 }, oneWay: true },
            { x: 320, y: 420, pixelWidth: 6, pixelHeight: 3, moving: { minX: 280, maxX: 400, speed: 1.4, direction: -1 }, oneWay: true },
            { x: 450, y: 340, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 420, pixelWidth: 6, pixelHeight: 3, moving: { minX: 520, maxX: 650, speed: 1.6, direction: 1 }, oneWay: true },
            { x: 700, y: 500, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 340, y: 404, width: 12, height: 12, health: 1, onPlatform: true },
            { x: 470, y: 324, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 720, y: 484, width: 12, height: 12, health: 2 },
        ],
        exit: { x: 750, y: 476, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixel: { x: 480, y: 324 }
    },

    // Level 68: Sync Jump (Vertical platforms in sync - 2 screens tall)
    {
        name: "Sync Jump",
        levelWidth: 400,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 50, pixelHeight: 10 },
            { x: 80, y: 1080, pixelWidth: 6, pixelHeight: 3, moving: { minY: 980, maxY: 1080, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 250, y: 980, pixelWidth: 6, pixelHeight: 3, moving: { minY: 880, maxY: 980, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 100, y: 880, pixelWidth: 6, pixelHeight: 3, moving: { minY: 780, maxY: 880, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 280, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 680, pixelWidth: 6, pixelHeight: 3, moving: { minY: 580, maxY: 680, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 50, y: 580, pixelWidth: 6, pixelHeight: 3, moving: { minY: 480, maxY: 580, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 250, y: 480, pixelWidth: 6, pixelHeight: 3, moving: { minY: 380, maxY: 480, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 100, y: 380, pixelWidth: 6, pixelHeight: 3, moving: { minY: 280, maxY: 380, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 280, y: 280, pixelWidth: 6, pixelHeight: 3, moving: { minY: 180, maxY: 280, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 150, y: 120, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 350, y: 1064, width: 12, height: 12, health: 1, floating: true },
            { x: 30, y: 864, width: 12, height: 12, health: 1, floating: true },
            { x: 300, y: 764, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 350, y: 564, width: 12, height: 12, health: 2, floating: true },
            { x: 30, y: 364, width: 12, height: 12, health: 1, floating: true },
            { x: 180, y: 104, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 200, y: 96, width: 20, height: 20 },
        playerStart: { x: 50, y: 1150 },
        refreshPixel: { x: 300, y: 764 }
    },

    // Level 69: The Weave (Platforms weaving horizontally - 3 screens wide)
    {
        name: "The Weave",
        levelWidth: 1200,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            // First weave section
            { x: 120, y: 500, pixelWidth: 6, pixelHeight: 3, moving: { minX: 100, maxX: 250, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 300, y: 500, pixelWidth: 6, pixelHeight: 3, moving: { minX: 250, maxX: 400, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 200, y: 400, pixelWidth: 8, pixelHeight: 3 },
            // Second weave section
            { x: 350, y: 320, pixelWidth: 6, pixelHeight: 3, moving: { minX: 320, maxX: 480, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 520, y: 320, pixelWidth: 6, pixelHeight: 3, moving: { minX: 480, maxX: 640, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 580, y: 400, pixelWidth: 8, pixelHeight: 3 },
            // Third weave section
            { x: 700, y: 480, pixelWidth: 6, pixelHeight: 3, moving: { minX: 680, maxX: 820, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 880, y: 480, pixelWidth: 6, pixelHeight: 3, moving: { minX: 820, maxX: 960, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 1000, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 580, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 140, y: 484, width: 12, height: 12, health: 1, onPlatform: true },
            { x: 320, y: 484, width: 12, height: 12, health: 1, onPlatform: true },
            { x: 220, y: 384, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 370, y: 304, width: 12, height: 12, health: 2, onPlatform: true },
            { x: 600, y: 384, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 720, y: 464, width: 12, height: 12, health: 1, onPlatform: true },
            { x: 1020, y: 384, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 1140, y: 556, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixel: { x: 600, y: 384 }
    },

    // Level 70: Rhythm Section (Shoot while riding - 2x2 screens)
    {
        name: "Rhythm Section",
        levelWidth: 800,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            // Bottom section - horizontal rhythm
            { x: 150, y: 1100, pixelWidth: 8, pixelHeight: 3, moving: { minX: 120, maxX: 350, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 450, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1100, pixelWidth: 8, pixelHeight: 3, moving: { minX: 500, maxX: 700, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 700, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            // Mid section - vertical rhythm
            { x: 650, y: 920, pixelWidth: 6, pixelHeight: 3, moving: { minY: 820, maxY: 920, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 500, y: 820, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 740, pixelWidth: 6, pixelHeight: 3, moving: { minY: 640, maxY: 740, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 200, y: 640, pixelWidth: 8, pixelHeight: 3 },
            // Top section - mixed rhythm
            { x: 50, y: 560, pixelWidth: 6, pixelHeight: 3, moving: { minX: 30, maxX: 180, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 250, y: 480, pixelWidth: 6, pixelHeight: 3, moving: { minY: 380, maxY: 480, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 400, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 300, pixelWidth: 6, pixelHeight: 3, moving: { minX: 500, maxX: 650, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 700, y: 220, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 470, y: 1004, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 720, y: 1164, width: 12, height: 12, health: 2, shoots: true },
            { x: 520, y: 804, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 220, y: 624, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 420, y: 364, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 720, y: 204, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 750, y: 196, width: 20, height: 20 },
        playerStart: { x: 30, y: 1150 },
        refreshPixel: { x: 220, y: 624 }
    },

    // Level 71: Chain Reaction (Sequential platform chain - 3 screens tall)
    {
        name: "Chain Reaction",
        levelWidth: 600,
        levelHeight: 1800,
        platforms: [
            { x: 0, y: 1780, pixelWidth: 15, pixelHeight: 10 },
            // Chain 1
            { x: 150, y: 1700, pixelWidth: 5, pixelHeight: 3, moving: { minX: 120, maxX: 250, speed: 1.8, direction: 1 }, oneWay: true },
            { x: 320, y: 1620, pixelWidth: 5, pixelHeight: 3, moving: { minY: 1520, maxY: 1620, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 450, y: 1520, pixelWidth: 8, pixelHeight: 3 },
            // Chain 2
            { x: 350, y: 1420, pixelWidth: 5, pixelHeight: 3, moving: { minX: 300, maxX: 450, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 180, y: 1340, pixelWidth: 5, pixelHeight: 3, moving: { minY: 1240, maxY: 1340, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 50, y: 1240, pixelWidth: 8, pixelHeight: 3 },
            // Chain 3
            { x: 180, y: 1140, pixelWidth: 5, pixelHeight: 3, moving: { minX: 150, maxX: 300, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 380, y: 1060, pixelWidth: 5, pixelHeight: 3, moving: { minY: 960, maxY: 1060, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 500, y: 960, pixelWidth: 8, pixelHeight: 3 },
            // Chain 4
            { x: 380, y: 860, pixelWidth: 5, pixelHeight: 3, moving: { minX: 320, maxX: 480, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 200, y: 780, pixelWidth: 5, pixelHeight: 3, moving: { minY: 680, maxY: 780, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 50, y: 680, pixelWidth: 8, pixelHeight: 3 },
            // Chain 5
            { x: 180, y: 580, pixelWidth: 5, pixelHeight: 3, moving: { minX: 150, maxX: 320, speed: 2.4, direction: 1 }, oneWay: true },
            { x: 400, y: 500, pixelWidth: 5, pixelHeight: 3, moving: { minY: 400, maxY: 500, speed: 2.4, direction: -1 }, oneWay: true },
            { x: 500, y: 400, pixelWidth: 8, pixelHeight: 3 },
            // Final chain
            { x: 350, y: 300, pixelWidth: 5, pixelHeight: 3, moving: { minX: 280, maxX: 420, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 150, y: 220, pixelWidth: 5, pixelHeight: 3, moving: { minY: 120, maxY: 220, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 250, y: 80, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 550, y: 1764, width: 12, height: 12, health: 1, shoots: true },
            { x: 470, y: 1504, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 70, y: 1224, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 520, y: 944, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 70, y: 664, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 520, y: 384, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 280, y: 64, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 320, y: 56, width: 20, height: 20 },
        playerStart: { x: 50, y: 1750 },
        refreshPixels: [
            { x: 70, y: 664 },
            { x: 520, y: 384 }
        ]
    },

    // Level 72: Flow State (Final challenge - 3x2 screens)
    {
        name: "Flow State",
        levelWidth: 1200,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            // Opening flow
            { x: 150, y: 1100, pixelWidth: 6, pixelHeight: 3, moving: { minX: 120, maxX: 280, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 350, y: 1020, pixelWidth: 6, pixelHeight: 3, moving: { minX: 320, maxX: 480, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 550, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            // Rising section
            { x: 650, y: 1000, pixelWidth: 6, pixelHeight: 3, moving: { minY: 900, maxY: 1000, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 800, y: 900, pixelWidth: 6, pixelHeight: 3, moving: { minX: 750, maxX: 920, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 1000, y: 820, pixelWidth: 8, pixelHeight: 3 },
            // Crossing section
            { x: 900, y: 720, pixelWidth: 6, pixelHeight: 3, moving: { minX: 850, maxX: 1000, speed: 2.4, direction: -1 }, oneWay: true },
            { x: 700, y: 640, pixelWidth: 6, pixelHeight: 3, moving: { minY: 540, maxY: 640, speed: 2.4, direction: -1 }, oneWay: true },
            { x: 500, y: 560, pixelWidth: 8, pixelHeight: 3 },
            // Descent section
            { x: 350, y: 640, pixelWidth: 6, pixelHeight: 3, moving: { minX: 300, maxX: 450, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 150, y: 720, pixelWidth: 6, pixelHeight: 3, moving: { minY: 620, maxY: 720, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 50, y: 620, pixelWidth: 8, pixelHeight: 3 },
            // Final ascent
            { x: 150, y: 520, pixelWidth: 6, pixelHeight: 3, moving: { minX: 120, maxX: 280, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 350, y: 440, pixelWidth: 6, pixelHeight: 3, moving: { minY: 340, maxY: 440, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 500, y: 340, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 260, pixelWidth: 6, pixelHeight: 3, moving: { minX: 600, maxX: 780, speed: 2.4, direction: 1 }, oneWay: true },
            { x: 850, y: 180, pixelWidth: 6, pixelHeight: 3, moving: { minY: 100, maxY: 180, speed: 2.4, direction: -1 }, oneWay: true },
            { x: 1000, y: 100, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 170, y: 1084, width: 12, height: 12, health: 2, onPlatform: true },
            { x: 570, y: 1084, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 1020, y: 804, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 520, y: 544, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 70, y: 604, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 520, y: 324, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 30, y: 400, width: 12, height: 12, health: 1, floating: true, shoots: true },
            { x: 1020, y: 84, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 1080, y: 76, width: 20, height: 20 },
        playerStart: { x: 30, y: 1150 },
        refreshPixels: [
            { x: 520, y: 544 },
            { x: 70, y: 604 }
        ]
    }
];
