// world13.js

/*
World 13: CROSSFIRE (Levels 73-78)
Focus: Multi-directional threats and shooting enemies in large scrolling levels.
Players must manage threats from multiple angles while navigating complex terrain.
Difficulty: 6.5 - Similar to Mirror Maze but with shooting pressure and larger spaces.
Progression: Opening Salvo -> Sniper's Nest -> The Gauntlet -> Pincer Movement -> No Man's Land -> Total War
*/

export const world13Levels = [
    // Level 73: Opening Salvo (Introduction to multi-directional shooting - 2 screens wide)
    {
        name: "Opening Salvo",
        levelWidth: 800,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 12, pixelHeight: 10 },
            { x: 150, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 300, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 170, y: 464, width: 12, height: 12, health: 2, shoots: true },
            { x: 320, y: 384, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 470, y: 464, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 284, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 750, y: 276, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixel: { x: 620, y: 384 }
    },

    // Level 74: Sniper's Nest (Vertical climb under fire - 2 screens tall)
    {
        name: "Sniper's Nest",
        levelWidth: 500,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 15, pixelHeight: 10 },
            // Left side climb
            { x: 50, y: 1080, pixelWidth: 6, pixelHeight: 3 },
            { x: 50, y: 960, pixelWidth: 6, pixelHeight: 3 },
            { x: 50, y: 840, pixelWidth: 6, pixelHeight: 3 },
            // Right side sniper platforms
            { x: 400, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 780, pixelWidth: 8, pixelHeight: 3 },
            // Middle crossing
            { x: 200, y: 720, pixelWidth: 10, pixelHeight: 3 },
            // Upper section
            { x: 350, y: 620, pixelWidth: 6, pixelHeight: 3, moving: { minX: 300, maxX: 420, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 150, y: 520, pixelWidth: 6, pixelHeight: 3 },
            { x: 50, y: 420, pixelWidth: 6, pixelHeight: 3, moving: { minX: 30, maxX: 150, speed: 1.8, direction: 1 }, oneWay: true },
            { x: 250, y: 320, pixelWidth: 6, pixelHeight: 3 },
            { x: 400, y: 220, pixelWidth: 6, pixelHeight: 3, moving: { minX: 350, maxX: 450, speed: 1.5, direction: -1 }, oneWay: true },
            { x: 200, y: 120, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 420, y: 1004, width: 12, height: 12, health: 2, shoots: true },
            { x: 420, y: 764, width: 12, height: 12, health: 2, shoots: true },
            { x: 70, y: 824, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 220, y: 704, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 170, y: 504, width: 12, height: 12, health: 2, shoots: true },
            { x: 270, y: 304, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 240, y: 96, width: 20, height: 20 },
        playerStart: { x: 50, y: 1150 },
        refreshPixel: { x: 220, y: 704 }
    },

    // Level 75: The Gauntlet (Long horizontal run under constant fire - 3 screens wide)
    {
        name: "The Gauntlet",
        levelWidth: 1200,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            // Lower path
            { x: 120, y: 520, pixelWidth: 6, pixelHeight: 3, moving: { minX: 100, maxX: 220, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 280, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 400, y: 520, pixelWidth: 6, pixelHeight: 3, moving: { minX: 380, maxX: 500, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 560, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 680, y: 520, pixelWidth: 6, pixelHeight: 3, moving: { minX: 660, maxX: 780, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 840, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 960, y: 520, pixelWidth: 6, pixelHeight: 3, moving: { minX: 940, maxX: 1060, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 1100, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Upper sniper ledges
            { x: 200, y: 350, pixelWidth: 6, pixelHeight: 3 },
            { x: 480, y: 350, pixelWidth: 6, pixelHeight: 3 },
            { x: 760, y: 350, pixelWidth: 6, pixelHeight: 3 },
            { x: 1040, y: 350, pixelWidth: 6, pixelHeight: 3 },
        ],
        enemies: [
            { x: 220, y: 334, width: 12, height: 12, health: 2, shoots: true },
            { x: 300, y: 564, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 500, y: 334, width: 12, height: 12, health: 2, shoots: true },
            { x: 580, y: 564, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 780, y: 334, width: 12, height: 12, health: 2, shoots: true },
            { x: 860, y: 564, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 1060, y: 334, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 1140, y: 556, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixels: [
            { x: 580, y: 564 },
            { x: 860, y: 564 }
        ]
    },

    // Level 76: Pincer Movement (Enemies closing in from both sides - 2x2 screens)
    {
        name: "Pincer Movement",
        levelWidth: 800,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 10, pixelHeight: 10 },
            // Bottom section - horizontal pressure
            { x: 150, y: 1100, pixelWidth: 6, pixelHeight: 3 },
            { x: 350, y: 1100, pixelWidth: 6, pixelHeight: 3 },
            { x: 550, y: 1100, pixelWidth: 6, pixelHeight: 3 },
            { x: 700, y: 1180, pixelWidth: 10, pixelHeight: 10 },
            // Mid-lower section
            { x: 600, y: 1000, pixelWidth: 6, pixelHeight: 3, moving: { minX: 550, maxX: 700, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 400, y: 920, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 840, pixelWidth: 6, pixelHeight: 3, moving: { minX: 150, maxX: 300, speed: 1.8, direction: 1 }, oneWay: true },
            // Middle section - vertical pressure
            { x: 50, y: 740, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 740, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 660, pixelWidth: 10, pixelHeight: 3 },
            // Upper section
            { x: 150, y: 560, pixelWidth: 6, pixelHeight: 3, moving: { minX: 100, maxX: 250, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 550, y: 560, pixelWidth: 6, pixelHeight: 3, moving: { minX: 500, maxX: 650, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 350, y: 460, pixelWidth: 8, pixelHeight: 3 },
            // Top section
            { x: 200, y: 360, pixelWidth: 6, pixelHeight: 3 },
            { x: 500, y: 360, pixelWidth: 6, pixelHeight: 3 },
            { x: 350, y: 260, pixelWidth: 6, pixelHeight: 3, moving: { minX: 300, maxX: 450, speed: 1.5, direction: 1 }, oneWay: true },
            { x: 350, y: 140, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            // Bottom pincer
            { x: 30, y: 1164, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 1164, width: 12, height: 12, health: 2, shoots: true },
            // Mid pincer
            { x: 70, y: 724, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 724, width: 12, height: 12, health: 2, shoots: true },
            { x: 370, y: 644, width: 12, height: 12, health: 2, shield: 'left' },
            // Upper pincer
            { x: 220, y: 344, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 520, y: 344, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 370, y: 124, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 420, y: 116, width: 20, height: 20 },
        playerStart: { x: 30, y: 1150 },
        refreshPixels: [
            { x: 370, y: 644 },
            { x: 370, y: 444 }
        ]
    },

    // Level 77: No Man's Land (Open battlefield with minimal cover - 3 screens wide)
    {
        name: "No Man's Land",
        levelWidth: 1200,
        levelHeight: 800,
        platforms: [
            { x: 0, y: 780, pixelWidth: 10, pixelHeight: 10 },
            // Sparse cover platforms
            { x: 150, y: 700, pixelWidth: 4, pixelHeight: 3 },
            { x: 300, y: 620, pixelWidth: 4, pixelHeight: 3 },
            { x: 200, y: 520, pixelWidth: 4, pixelHeight: 3 },
            // Central no-man's land
            { x: 400, y: 700, pixelWidth: 5, pixelHeight: 3, moving: { minX: 350, maxX: 500, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 550, y: 600, pixelWidth: 5, pixelHeight: 3, moving: { minY: 500, maxY: 600, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 700, y: 500, pixelWidth: 5, pixelHeight: 3, moving: { minX: 650, maxX: 800, speed: 2.2, direction: -1 }, oneWay: true },
            // Right side approach
            { x: 850, y: 580, pixelWidth: 4, pixelHeight: 3 },
            { x: 950, y: 480, pixelWidth: 4, pixelHeight: 3 },
            { x: 1050, y: 380, pixelWidth: 4, pixelHeight: 3 },
            // Sniper towers
            { x: 100, y: 400, pixelWidth: 6, pixelHeight: 3 },
            { x: 500, y: 350, pixelWidth: 6, pixelHeight: 3 },
            { x: 900, y: 300, pixelWidth: 6, pixelHeight: 3 },
            // Exit platform
            { x: 1100, y: 200, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // Ground threats
            { x: 170, y: 684, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 320, y: 604, width: 12, height: 12, health: 2, shoots: true },
            { x: 870, y: 564, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 970, y: 464, width: 12, height: 12, health: 2, shoots: true },
            // Snipers
            { x: 120, y: 384, width: 12, height: 12, health: 2, shoots: true },
            { x: 520, y: 334, width: 12, height: 12, health: 2, shoots: true },
            { x: 920, y: 284, width: 12, height: 12, health: 2, shoots: true },
            { x: 1120, y: 184, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 1150, y: 176, width: 20, height: 20 },
        playerStart: { x: 30, y: 750 },
        refreshPixels: [
            { x: 520, y: 334 },
            { x: 870, y: 564 }
        ]
    },

    // Level 78: Total War (Final challenge - 3x2 screens of chaos)
    {
        name: "Total War",
        levelWidth: 1200,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 10, pixelHeight: 10 },
            // Opening assault
            { x: 150, y: 1100, pixelWidth: 5, pixelHeight: 3, moving: { minX: 120, maxX: 250, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 350, y: 1020, pixelWidth: 6, pixelHeight: 3 },
            { x: 500, y: 1100, pixelWidth: 5, pixelHeight: 3, moving: { minX: 450, maxX: 600, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 700, y: 1020, pixelWidth: 6, pixelHeight: 3 },
            // First firebase
            { x: 850, y: 920, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            // Crossing zone
            { x: 900, y: 800, pixelWidth: 5, pixelHeight: 3, moving: { minX: 850, maxX: 1000, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 700, y: 720, pixelWidth: 6, pixelHeight: 3 },
            { x: 500, y: 800, pixelWidth: 5, pixelHeight: 3, moving: { minX: 450, maxX: 600, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 300, y: 720, pixelWidth: 6, pixelHeight: 3 },
            // Second firebase
            { x: 100, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 540, pixelWidth: 6, pixelHeight: 3 },
            // Upper assault
            { x: 400, y: 460, pixelWidth: 5, pixelHeight: 3, moving: { minX: 350, maxX: 500, speed: 2.4, direction: 1 }, oneWay: true },
            { x: 600, y: 380, pixelWidth: 6, pixelHeight: 3 },
            { x: 800, y: 460, pixelWidth: 5, pixelHeight: 3, moving: { minX: 750, maxX: 900, speed: 2.4, direction: -1 }, oneWay: true },
            { x: 950, y: 380, pixelWidth: 6, pixelHeight: 3 },
            // Final firebase
            { x: 1050, y: 280, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 200, pixelWidth: 6, pixelHeight: 3, moving: { minX: 850, maxX: 1000, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 700, y: 120, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            // Opening assault enemies
            { x: 370, y: 1004, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 1004, width: 12, height: 12, health: 2, shield: 'left' },
            // First firebase
            { x: 870, y: 904, width: 12, height: 12, health: 2, shoots: true },
            { x: 1020, y: 984, width: 12, height: 12, health: 2, shoots: true },
            // Crossing zone
            { x: 720, y: 704, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 320, y: 704, width: 12, height: 12, health: 2, shield: 'left' },
            // Second firebase
            { x: 120, y: 604, width: 12, height: 12, health: 2, shoots: true },
            { x: 270, y: 524, width: 12, height: 12, health: 2, shield: 'right' },
            // Upper assault
            { x: 620, y: 364, width: 12, height: 12, health: 2, shoots: true },
            { x: 970, y: 364, width: 12, height: 12, health: 2, shield: 'left' },
            // Final firebase
            { x: 1070, y: 264, width: 12, height: 12, health: 3, shoots: true },
            { x: 720, y: 104, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 780, y: 96, width: 20, height: 20 },
        playerStart: { x: 30, y: 1150 },
        refreshPixels: [
            { x: 120, y: 604 },
            { x: 720, y: 704 },
            { x: 620, y: 364 }
        ]
    }
];
