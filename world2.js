// world2.js

/*
World 2: ENEMIES! (Levels 7-12)
Focus: Combining World 1's double jump with 1-hit enemy combat and ammo management.
Progression: Height Advantage -> Jump-Shoot -> Moving Platforms & Targets -> Ammo Rush -> Precision.
*/

export const world2Levels = [
    // Level 7: The Elevation (Intro to height advantage/disadvantage)
    {
        name: "The Elevation",
        platforms: [
            { x: 0, y: 580, pixelWidth: 15, pixelHeight: 10 }, 
            { x: 200, y: 500, pixelWidth: 10, pixelHeight: 3 }, 
            { x: 300, y: 400, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 250, y: 484, width: 12, height: 12, health: 1 } 
        ],
        exit: { x: 350, y: 376, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 },
        refreshPixel: null 
    },
    // Level 8: 
    {
        name: "Sniper Perch",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 }, 
            { x: 250, y: 580, pixelWidth: 15, pixelHeight: 10 },
            { x: 100, y: 380, pixelWidth: 5, pixelHeight: 3, oneWay: true },
            { x: 300, y: 440, pixelWidth: 5, pixelHeight: 3, oneWay: true },
        ],
        enemies: [
            { x: 320, y: 564, width: 12, height: 12, health: 1 } 
        ],
        exit: { x: 100, y: 226, width: 20, height: 20 }, 
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 120, y: 364 }
    },
    // Level 9: The Commitment (One-way platform path + moving target)
    {
        name: "The Commitment",
        platforms: [
            { x: 0, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 100, y: 500, pixelWidth: 5, pixelHeight: 3, oneWay: true },
            { x: 200, y: 450, pixelWidth: 24, pixelHeight: 3 },
        ],
        enemies: [
            // Enemy moves horizontally on the main platform
            { x: 200, y: 434, width: 12, height: 12, health: 1, onPlatform: true, moving: { minX: 200, maxX: 350, speed: 0.8, direction: 1 } } 
        ],
        exit: { x: 360, y: 426, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 10: Platform Sniper (Shoot enemies from a vertical moving platform)
    {
        name: "Platform Sniper",
        platforms: [
            { x: 0, y: 580, pixelWidth: 400, pixelHeight: 50 }, 
            {x: 200, y: 500, pixelWidth: 5, pixelHeight: 3, moving: { minY: 120, maxY: 540, speed: 1.8, direction: -1 } }
        ],
        enemies: [
            { x: 100, y: 420, width: 12, height: 12, health: 1, floating: true }, 
            { x: 100, y: 300, width: 12, height: 12, health: 1, floating: true } 
        ],
        refreshPixel: { x: 380, y: 570 }, 
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 }
    },
    // Level 11: Close Call
    {
        name: "Close Call",
        platforms: [
            { x: 0, y: 580, pixelWidth: 100, pixelHeight:10 },
            { x: 100, y: 400, pixelWidth: 5, pixelHeight: 3 },
            { x: 100, y: 250, pixelWidth: 5, pixelHeight: 3 },
            { x: 100, y: 100, pixelWidth: 5, pixelHeight: 3 },
            { x: 300, y: 500, pixelWidth: 5, pixelHeight: 3 },
            { x: 300, y: 320, pixelWidth: 5, pixelHeight: 3 },
            { x: 300, y: 170, pixelWidth: 5, pixelHeight: 3 },
            { x: 300, y: 30, pixelWidth: 5, pixelHeight: 3 },
        ],
        enemies: [
            { x: 100, y: 384, width: 12, height: 12, health: 1},
            { x: 100, y: 234, width: 12, height: 12, health: 1},
            { x: 100, y: 86, width: 12, height: 12, health: 1},
            { x: 325, y: 484, width: 12, height: 12, health: 1},
            { x: 325, y: 154, width: 12, height: 12, health: 1},
            { x: 325, y: 14, width: 12, height: 12, health: 1},
        ],
        exit: { x: 380, y: 550, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },    
// Level 12: Precision Descent (Final World 2 Challenge: Vertical moving platforms, multiple enemies, descent aim)
    {
        name: "Precision Descent",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 }, 
            { x: 100, y: 510, pixelWidth: 5, pixelHeight: 3, moving: { minY: 250, maxY: 510, speed: 0.7, direction: -1 } }, 
            { x: 250, y: 380, pixelWidth: 5, pixelHeight: 3, moving: { minY: 150, maxY: 380, speed: 1.0, direction: 1 } },
        ],
        enemies: [
            { x: 380, y: 324, width: 12, height: 12, health: 1, floating: true }, 
            { x: 20, y: 14, width: 12, height: 12, health: 1 } 
        ],
        exit: { x: 350, y: 556, width: 20, height: 20 }, 
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    }
];
