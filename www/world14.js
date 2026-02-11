// world14.js

/*
World 14: DEMOLITION ZONE (Levels 79-84)
Focus: Destructible platforms, maze-like layouts, and shooting enemies.
Players must strategically destroy barriers while managing ammo and avoiding enemy fire.
Difficulty: 8.0 - Complex navigation, ammo management, and combat pressure.
Progression: Breach Point -> The Labyrinth -> Structural Damage -> Maze of Fire -> Demolition Derby -> Total Destruction
*/

export const world14Levels = [
    // Level 79: Breach Point (Introduction to shootable barriers in large space - 2 screens wide)
    {
        name: "Breach Point",
        levelWidth: 800,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            // First barrier
            { x: 150, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 380, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 150, y: 280, pixelWidth: 8, pixelHeight: 3 },
            // Second barrier
            { x: 350, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 420, y: 280, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 420, y: 180, pixelWidth: 8, pixelHeight: 3 },
            // Third section
            { x: 550, y: 280, pixelWidth: 6, pixelHeight: 3, moving: { minX: 520, maxX: 620, speed: 1.8, direction: 1 }, oneWay: true },
            { x: 700, y: 180, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 170, y: 264, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 370, y: 364, width: 12, height: 12, health: 2, shoots: true },
            { x: 440, y: 164, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 720, y: 164, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 750, y: 156, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixel: { x: 370, y: 364 }
    },

    // Level 80: The Labyrinth (Maze with shootable walls - 2x2 screens)
    {
        name: "The Labyrinth",
        levelWidth: 800,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            // Bottom maze section
            { x: 150, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1000, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 300, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1180, pixelWidth: 1, pixelHeight: 10 },
            { x: 450, y: 1080, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 550, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            // Mid-lower maze
            { x: 650, y: 1000, pixelWidth: 6, pixelHeight: 3 },
            { x: 500, y: 920, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 840, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 740, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 200, y: 760, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 680, pixelWidth: 8, pixelHeight: 3 },
            // Middle maze
            { x: 150, y: 580, pixelWidth: 6, pixelHeight: 3, moving: { minX: 120, maxX: 250, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 350, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 580, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 550, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 420, pixelWidth: 8, pixelHeight: 3 },
            // Upper maze
            { x: 550, y: 340, pixelWidth: 6, pixelHeight: 3, moving: { minX: 500, maxX: 620, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 350, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 340, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 150, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 180, pixelWidth: 8, pixelHeight: 3 },
            // Exit area
            { x: 200, y: 100, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 320, y: 1084, width: 12, height: 12, health: 2, shoots: true },
            { x: 570, y: 1084, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 520, y: 904, width: 12, height: 12, health: 2, shoots: true },
            { x: 70, y: 664, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 370, y: 484, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 404, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 370, y: 244, width: 12, height: 12, health: 2, shoots: true },
            { x: 220, y: 84, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 280, y: 76, width: 20, height: 20 },
        playerStart: { x: 30, y: 1150 },
        refreshPixels: [
            { x: 70, y: 664 },
            { x: 720, y: 404 }
        ]
    },

    // Level 81: Structural Damage (Platforms that enemies can destroy - 3 screens wide)
    {
        name: "Structural Damage",
        levelWidth: 1200,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            // Section 1 - protected shootables
            { x: 150, y: 500, pixelWidth: 6, pixelHeight: 3, shootable: true },
            { x: 250, y: 420, pixelWidth: 6, pixelHeight: 3 },
            { x: 350, y: 340, pixelWidth: 6, pixelHeight: 3, shootable: true },
            // Section 2 - maze walls
            { x: 450, y: 420, pixelWidth: 1, pixelHeight: 10 },
            { x: 450, y: 320, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 500, y: 260, pixelWidth: 8, pixelHeight: 3 },
            // Section 3 - moving through destruction
            { x: 620, y: 340, pixelWidth: 5, pixelHeight: 3, moving: { minX: 580, maxX: 720, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 780, y: 420, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 780, y: 320, pixelWidth: 8, pixelHeight: 3 },
            // Section 4 - final approach
            { x: 900, y: 400, pixelWidth: 6, pixelHeight: 3, moving: { minX: 860, maxX: 980, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 1050, y: 320, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 1050, y: 220, pixelWidth: 1, pixelHeight: 10 },
            { x: 1100, y: 160, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 270, y: 404, width: 12, height: 12, health: 2, shoots: true },
            { x: 520, y: 244, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 800, y: 304, width: 12, height: 12, health: 2, shoots: true },
            { x: 640, y: 564, width: 12, height: 12, health: 2, shoots: true },
            { x: 1000, y: 564, width: 12, height: 12, health: 2, shoots: true },
            { x: 1120, y: 144, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 1150, y: 136, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixel: { x: 520, y: 244 }
    },

    // Level 82: Maze of Fire (Complex maze with shooting enemies - 2x3 screens)
    {
        name: "Maze of Fire",
        levelWidth: 800,
        levelHeight: 1800,
        platforms: [
            { x: 0, y: 1780, pixelWidth: 10, pixelHeight: 10 },
            // Bottom maze - left path
            { x: 120, y: 1700, pixelWidth: 6, pixelHeight: 3 },
            { x: 120, y: 1600, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 50, y: 1520, pixelWidth: 8, pixelHeight: 3 },
            // Bottom maze - right path
            { x: 300, y: 1700, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1620, pixelWidth: 6, pixelHeight: 3, moving: { minX: 400, maxX: 550, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 600, y: 1700, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1780, pixelWidth: 12, pixelHeight: 10 },
            // Lower-mid maze
            { x: 650, y: 1540, pixelWidth: 6, pixelHeight: 3 },
            { x: 500, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 1380, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 350, y: 1280, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 1380, pixelWidth: 6, pixelHeight: 3, moving: { minX: 150, maxX: 280, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 50, y: 1280, pixelWidth: 8, pixelHeight: 3 },
            // Middle maze
            { x: 150, y: 1180, pixelWidth: 6, pixelHeight: 3 },
            { x: 300, y: 1100, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 300, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 1020, pixelWidth: 6, pixelHeight: 3, moving: { minX: 600, maxX: 720, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 700, y: 920, pixelWidth: 8, pixelHeight: 3 },
            // Upper-mid maze
            { x: 550, y: 840, pixelWidth: 6, pixelHeight: 3 },
            { x: 400, y: 760, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 400, y: 660, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 740, pixelWidth: 6, pixelHeight: 3, moving: { minX: 200, maxX: 330, speed: 2.4, direction: -1 }, oneWay: true },
            { x: 100, y: 660, pixelWidth: 8, pixelHeight: 3 },
            // Upper maze
            { x: 200, y: 560, pixelWidth: 6, pixelHeight: 3 },
            { x: 350, y: 480, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 350, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 400, pixelWidth: 6, pixelHeight: 3, moving: { minX: 650, maxX: 750, speed: 2.2, direction: -1 }, oneWay: true },
            // Top maze
            { x: 600, y: 300, pixelWidth: 6, pixelHeight: 3 },
            { x: 450, y: 220, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 450, y: 120, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 200, pixelWidth: 6, pixelHeight: 3, moving: { minX: 200, maxX: 330, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 100, y: 100, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 320, y: 1684, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 1764, width: 12, height: 12, health: 2, shoots: true },
            { x: 520, y: 1444, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 70, y: 1264, width: 12, height: 12, health: 2, shoots: true },
            { x: 520, y: 1084, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 904, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 420, y: 644, width: 12, height: 12, health: 2, shoots: true },
            { x: 120, y: 644, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 570, y: 464, width: 12, height: 12, health: 2, shoots: true },
            { x: 370, y: 364, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 620, y: 284, width: 12, height: 12, health: 2, shoots: true },
            { x: 120, y: 84, width: 12, height: 12, health: 3, shield: 'right' },
        ],
        exit: { x: 160, y: 76, width: 20, height: 20 },
        playerStart: { x: 30, y: 1750 },
        refreshPixels: [
            { x: 720, y: 904 },
            { x: 120, y: 644 },
            { x: 370, y: 364 }
        ]
    },

    // Level 83: Demolition Derby (Racing through collapsing structure - 3 screens wide)
    {
        name: "Demolition Derby",
        levelWidth: 1200,
        levelHeight: 800,
        platforms: [
            { x: 0, y: 780, pixelWidth: 10, pixelHeight: 10 },
            // Opening gauntlet
            { x: 120, y: 700, pixelWidth: 5, pixelHeight: 3, shootable: true },
            { x: 220, y: 620, pixelWidth: 5, pixelHeight: 3, shootable: true },
            { x: 320, y: 540, pixelWidth: 6, pixelHeight: 3 },
            // First maze section
            { x: 420, y: 620, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 420, y: 520, pixelWidth: 1, pixelHeight: 10 },
            { x: 470, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 380, pixelWidth: 6, pixelHeight: 3, moving: { minX: 300, maxX: 420, speed: 2.2, direction: -1 }, oneWay: true },
            // Central destruction zone
            { x: 500, y: 300, pixelWidth: 5, pixelHeight: 3, shootable: true },
            { x: 600, y: 380, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 600, y: 280, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 380, pixelWidth: 5, pixelHeight: 3, moving: { minX: 660, maxX: 780, speed: 2.4, direction: 1 }, oneWay: true },
            // Second maze section
            { x: 820, y: 460, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 820, y: 360, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 280, pixelWidth: 6, pixelHeight: 3 },
            // Final approach
            { x: 980, y: 380, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 980, y: 280, pixelWidth: 1, pixelHeight: 10 },
            { x: 1030, y: 200, pixelWidth: 6, pixelHeight: 3, moving: { minX: 1000, maxX: 1100, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 1100, y: 120, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 340, y: 524, width: 12, height: 12, health: 2, shoots: true },
            { x: 490, y: 444, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 620, y: 264, width: 12, height: 12, health: 2, shoots: true },
            { x: 200, y: 764, width: 12, height: 12, health: 2, shoots: true },
            { x: 500, y: 764, width: 12, height: 12, health: 2, shoots: true },
            { x: 840, y: 344, width: 12, height: 12, health: 2, shoots: true },
            { x: 920, y: 264, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 1120, y: 104, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 1150, y: 96, width: 20, height: 20 },
        playerStart: { x: 30, y: 750 },
        refreshPixels: [
            { x: 620, y: 264 },
            { x: 840, y: 344 }
        ]
    },

    // Level 84: Total Destruction (Final challenge - 3x2 screens of mayhem)
    {
        name: "Total Destruction",
        levelWidth: 1200,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 10, pixelHeight: 10 },
            // Opening maze
            { x: 150, y: 1100, pixelWidth: 6, pixelHeight: 3 },
            { x: 150, y: 1000, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 300, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1100, pixelWidth: 5, pixelHeight: 3, moving: { minX: 400, maxX: 550, speed: 2.2, direction: 1 }, oneWay: true },
            { x: 600, y: 1020, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 600, y: 920, pixelWidth: 8, pixelHeight: 3 },
            // Right side descent
            { x: 750, y: 1000, pixelWidth: 6, pixelHeight: 3 },
            { x: 900, y: 920, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 900, y: 820, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 900, pixelWidth: 6, pixelHeight: 3, moving: { minX: 1000, maxX: 1120, speed: 2.0, direction: -1 }, oneWay: true },
            { x: 1100, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            // Central maze
            { x: 800, y: 720, pixelWidth: 6, pixelHeight: 3 },
            { x: 650, y: 640, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 650, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 620, pixelWidth: 5, pixelHeight: 3, moving: { minX: 450, maxX: 580, speed: 2.4, direction: -1 }, oneWay: true },
            { x: 350, y: 540, pixelWidth: 8, pixelHeight: 3 },
            // Left side climb
            { x: 200, y: 620, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 200, y: 520, pixelWidth: 6, pixelHeight: 3 },
            { x: 50, y: 440, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 360, pixelWidth: 5, pixelHeight: 3, moving: { minX: 100, maxX: 230, speed: 2.2, direction: 1 }, oneWay: true },
            // Upper maze
            { x: 300, y: 280, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 300, y: 180, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 260, pixelWidth: 6, pixelHeight: 3 },
            { x: 600, y: 180, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 600, y: 80, pixelWidth: 8, pixelHeight: 3 },
            // Final approach
            { x: 750, y: 160, pixelWidth: 5, pixelHeight: 3, moving: { minX: 700, maxX: 850, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 900, y: 80, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 950, y: 80, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            // Opening section
            { x: 320, y: 1004, width: 12, height: 12, health: 2, shoots: true },
            { x: 620, y: 904, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 1120, y: 1164, width: 12, height: 12, health: 2, shoots: true },
            // Right descent
            { x: 920, y: 804, width: 12, height: 12, health: 2, shoots: true },
            { x: 770, y: 984, width: 12, height: 12, health: 2, shield: 'left' },
            // Central maze
            { x: 670, y: 524, width: 12, height: 12, health: 2, shoots: true },
            { x: 370, y: 524, width: 12, height: 12, health: 2, shield: 'right' },
            // Left climb
            { x: 70, y: 424, width: 12, height: 12, health: 2, shoots: true },
            { x: 220, y: 504, width: 12, height: 12, health: 2, shield: 'right' },
            // Upper maze
            { x: 320, y: 164, width: 12, height: 12, health: 2, shoots: true },
            { x: 470, y: 244, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 620, y: 64, width: 12, height: 12, health: 3, shoots: true },
            // Final boss
            { x: 970, y: 64, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 1030, y: 56, width: 20, height: 20 },
        playerStart: { x: 30, y: 1150 },
        refreshPixels: [
            { x: 370, y: 524 },
            { x: 70, y: 424 },
            { x: 470, y: 244 }
        ]
    }
];
