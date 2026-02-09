// world11.js

/*
World 11: MEGA LEVELS (Levels 61-66)
Focus: Large scrolling levels that span multiple screens.
These levels use levelWidth and levelHeight to define larger play areas.
The camera follows the player as they explore.
*/

export const world11Levels = [
    // Level 61: The Long Run (Horizontal scrolling - 3 screens wide)
    {
        name: "The Long Run",
        levelWidth: 1200,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 20, pixelHeight: 10 },
            { x: 200, y: 520, pixelWidth: 8, pixelHeight: 3 },
            { x: 320, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 520, pixelWidth: 10, pixelHeight: 3, moving: { minX: 400, maxX: 550, speed: 1.2, direction: 1 }, oneWay: true },
            { x: 600, y: 580, pixelWidth: 15, pixelHeight: 10 },
            { x: 750, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 880, y: 440, pixelWidth: 8, pixelHeight: 3, moving: { minX: 850, maxX: 950, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 1000, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 580, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 340, y: 444, width: 12, height: 12, health: 1 },
            { x: 620, y: 564, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 770, y: 484, width: 12, height: 12, health: 1 },
            { x: 1020, y: 364, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 1140, y: 556, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 },
        refreshPixel: { x: 620, y: 560 }
    },
    // Level 62: The Tower (Vertical scrolling - 2 screens tall)
    {
        name: "The Tower",
        levelWidth: 400,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 50, pixelHeight: 10 },
            { x: 100, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 860, pixelWidth: 8, pixelHeight: 3, moving: { minX: 150, maxX: 280, speed: 1.0, direction: 1 }, oneWay: true },
            { x: 320, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 620, pixelWidth: 8, pixelHeight: 3, moving: { minX: 30, maxX: 150, speed: 1.2, direction: 1 }, oneWay: true },
            { x: 280, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 220, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 140, pixelWidth: 15, pixelHeight: 3 },
        ],
        enemies: [
            { x: 270, y: 1004, width: 12, height: 12, health: 1 },
            { x: 340, y: 764, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 300, y: 524, width: 12, height: 12, health: 1 },
            { x: 120, y: 444, width: 12, height: 12, health: 2 },
            { x: 220, y: 204, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 140, y: 116, width: 20, height: 20 },
        playerStart: { x: 50, y: 1150 },
        refreshPixel: { x: 170, y: 684 }
    },
    // Level 63: The Maze (2x2 screens)
    {
        name: "The Maze",
        levelWidth: 800,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 15, pixelHeight: 10 },
            { x: 150, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 900, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 800, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1180, pixelWidth: 15, pixelHeight: 10 },
            { x: 550, y: 1080, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 980, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 750, pixelWidth: 30, pixelHeight: 3, oneWay: true },
            { x: 50, y: 650, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 550, pixelWidth: 8, pixelHeight: 3, moving: { minX: 100, maxX: 220, speed: 1.0, direction: 1 }, oneWay: true },
            { x: 50, y: 450, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 350, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 600, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 500, pixelWidth: 8, pixelHeight: 3, moving: { minX: 550, maxX: 700, speed: 1.3, direction: -1 }, oneWay: true },
            { x: 700, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 200, pixelWidth: 12, pixelHeight: 3 },
            { x: 300, y: 400, pixelWidth: 10, pixelHeight: 3, oneWay: true },
        ],
        enemies: [
            { x: 220, y: 884, width: 12, height: 12, health: 1 },
            { x: 670, y: 964, width: 12, height: 12, health: 2 },
            { x: 300, y: 734, width: 12, height: 12, health: 1, shield: 'right' },
            { x: 70, y: 434, width: 12, height: 12, health: 2 },
            { x: 520, y: 584, width: 12, height: 12, health: 1 },
            { x: 720, y: 384, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 670, y: 184, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 700, y: 176, width: 20, height: 20 },
        playerStart: { x: 50, y: 1150 },
        refreshPixels: [
            { x: 320, y: 734 },
            { x: 70, y: 434 }
        ]
    },
    // Level 64: Sniper's Alley (Long horizontal with shooting enemies)
    {
        name: "Sniper's Alley",
        levelWidth: 1600,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 15, pixelHeight: 10 },
            { x: 180, y: 500, pixelWidth: 6, pixelHeight: 3 },
            { x: 320, y: 420, pixelWidth: 6, pixelHeight: 3 },
            { x: 480, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 750, y: 480, pixelWidth: 6, pixelHeight: 3, moving: { minX: 700, maxX: 850, speed: 1.4, direction: 1 }, oneWay: true },
            { x: 950, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 500, pixelWidth: 6, pixelHeight: 3 },
            { x: 1250, y: 420, pixelWidth: 6, pixelHeight: 3, moving: { minX: 1200, maxX: 1350, speed: 1.6, direction: -1 }, oneWay: true },
            { x: 1400, y: 580, pixelWidth: 25, pixelHeight: 10 },
        ],
        enemies: [
            { x: 340, y: 404, width: 12, height: 12, health: 1, shoots: true },
            { x: 620, y: 564, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 970, y: 384, width: 12, height: 12, health: 2, shoots: true },
            { x: 1120, y: 484, width: 12, height: 12, health: 1 },
            { x: 1500, y: 564, width: 12, height: 12, health: 3, shield: 'left', shoots: true },
        ],
        exit: { x: 1540, y: 556, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 },
        refreshPixel: { x: 620, y: 560 }
    },
    // Level 65: Sky Fortress (Tall vertical with platforms everywhere)
    {
        name: "Sky Fortress",
        levelWidth: 600,
        levelHeight: 1800,
        platforms: [
            { x: 0, y: 1780, pixelWidth: 75, pixelHeight: 10 },
            { x: 100, y: 1680, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1600, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1520, pixelWidth: 8, pixelHeight: 3, moving: { minX: 400, maxX: 550, speed: 1.0, direction: 1 }, oneWay: true },
            { x: 200, y: 1440, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1360, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 1280, pixelWidth: 8, pixelHeight: 3, moving: { minX: 200, maxX: 350, speed: 1.2, direction: -1 }, oneWay: true },
            { x: 450, y: 1200, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1120, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 1040, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 960, pixelWidth: 10, pixelHeight: 3 },
            { x: 400, y: 880, pixelWidth: 8, pixelHeight: 3, moving: { minX: 350, maxX: 500, speed: 1.4, direction: 1 }, oneWay: true },
            { x: 150, y: 800, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 720, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 640, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 560, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 480, pixelWidth: 8, pixelHeight: 3, moving: { minX: 150, maxX: 300, speed: 1.3, direction: -1 }, oneWay: true },
            { x: 50, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 320, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 160, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 80, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 320, y: 1584, width: 12, height: 12, health: 1 },
            { x: 70, y: 1344, width: 12, height: 12, health: 2 },
            { x: 470, y: 1184, width: 12, height: 12, health: 1, shoots: true },
            { x: 120, y: 1024, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 170, y: 784, width: 12, height: 12, health: 2 },
            { x: 520, y: 544, width: 12, height: 12, health: 2, shoots: true },
            { x: 70, y: 384, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 270, y: 64, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 280, y: 56, width: 20, height: 20 },
        playerStart: { x: 50, y: 1750 },
        refreshPixels: [
            { x: 270, y: 944 },
            { x: 170, y: 784 }
        ]
    },
    // Level 66: The Gauntlet Supreme (Massive 3x3 level)
    {
        name: "The Gauntlet Supreme",
        levelWidth: 1200,
        levelHeight: 1800,
        platforms: [
            // Bottom section
            { x: 0, y: 1780, pixelWidth: 15, pixelHeight: 10 },
            { x: 200, y: 1700, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1620, pixelWidth: 8, pixelHeight: 3, moving: { minX: 350, maxX: 500, speed: 1.2, direction: 1 }, oneWay: true },
            { x: 600, y: 1700, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1780, pixelWidth: 15, pixelHeight: 10 },
            { x: 1000, y: 1680, pixelWidth: 8, pixelHeight: 3 },
            // Middle-bottom
            { x: 100, y: 1500, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1420, pixelWidth: 8, pixelHeight: 3, moving: { minX: 250, maxX: 400, speed: 1.4, direction: -1 }, oneWay: true },
            { x: 550, y: 1500, pixelWidth: 10, pixelHeight: 3 },
            { x: 750, y: 1400, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 1480, pixelWidth: 8, pixelHeight: 3, moving: { minX: 900, maxX: 1050, speed: 1.3, direction: 1 }, oneWay: true },
            // Middle section
            { x: 50, y: 1250, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1250, pixelWidth: 10, pixelHeight: 3 },
            { x: 650, y: 1180, pixelWidth: 8, pixelHeight: 3, moving: { minX: 600, maxX: 750, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 850, y: 1250, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            // Middle-top
            { x: 150, y: 1000, pixelWidth: 8, pixelHeight: 3, moving: { minX: 100, maxX: 250, speed: 1.2, direction: 1 }, oneWay: true },
            { x: 350, y: 920, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 920, pixelWidth: 8, pixelHeight: 3, moving: { minX: 700, maxX: 850, speed: 1.4, direction: -1 }, oneWay: true },
            { x: 950, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            // Upper section
            { x: 50, y: 750, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 680, pixelWidth: 8, pixelHeight: 3, moving: { minX: 200, maxX: 350, speed: 1.3, direction: 1 }, oneWay: true },
            { x: 450, y: 750, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 680, pixelWidth: 8, pixelHeight: 3 },
            { x: 850, y: 750, pixelWidth: 8, pixelHeight: 3, moving: { minX: 800, maxX: 950, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 1050, y: 680, pixelWidth: 8, pixelHeight: 3 },
            // Top section
            { x: 150, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 420, pixelWidth: 8, pixelHeight: 3, moving: { minX: 300, maxX: 450, speed: 1.4, direction: 1 }, oneWay: true },
            { x: 550, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 420, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 500, pixelWidth: 8, pixelHeight: 3, moving: { minX: 900, maxX: 1050, speed: 1.3, direction: -1 }, oneWay: true },
            // Final climb
            { x: 100, y: 280, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 120, pixelWidth: 15, pixelHeight: 3 },
        ],
        enemies: [
            { x: 620, y: 1684, width: 12, height: 12, health: 1 },
            { x: 1020, y: 1664, width: 12, height: 12, health: 2, shoots: true },
            { x: 570, y: 1484, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 270, y: 1164, width: 12, height: 12, health: 2 },
            { x: 870, y: 1234, width: 12, height: 12, health: 2, shoots: true },
            { x: 370, y: 904, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 970, y: 984, width: 12, height: 12, health: 2 },
            { x: 70, y: 734, width: 12, height: 12, health: 2, shoots: true },
            { x: 670, y: 664, width: 12, height: 12, health: 3, shield: 'left' },
            { x: 170, y: 484, width: 12, height: 12, health: 2 },
            { x: 770, y: 404, width: 12, height: 12, health: 3, shoots: true },
            { x: 520, y: 104, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 560, y: 96, width: 20, height: 20 },
        playerStart: { x: 50, y: 1750 },
        refreshPixels: [
            { x: 470, y: 1234 },
            { x: 70, y: 734 },
            { x: 170, y: 484 }
        ]
    },
];
