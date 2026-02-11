// world6.js

/*
World 6: AMMO CRISIS (Levels 31-36)
Focus: Extreme ammo scarcity. Few or no refresh pixels. Levels are packed with
multi-hit enemies, forcing the player to be incredibly accurate.
Progression: One For One -> Skip or Kill -> Shield Puzzle -> Crossfire -> Sniper's Test -> The Gauntlet
*/

export const world6Levels = [
    // Level 31: One For One (Fast moving shielded enemies)
    {
        name: "One For One",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 0, y: 440, pixelWidth: 20, pixelHeight: 3 },
        ],
        enemies: [
            { x: 100, y: 564, width: 12, height: 12, health: 2, shield: 'left', moving: { minX: 40, maxX: 300, speed: 1.8, direction: 1 } },
            { x: 50, y: 424, width: 12, height: 12, health: 2, shield: 'right', moving: { minX: 0, maxX: 150, speed: 1.8, direction: 1 } },
        ],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null 
    },

    // Level 32: Skip or Kill (Fast enemies, must dodge or shoot)
    {
        name: "Skip or Kill",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 150, y: 500, pixelWidth: 1, pixelHeight: 3 },
            { x: 300, y: 420, pixelWidth: 1, pixelHeight: 3 },
            { x: 150, y: 340, pixelWidth: 1, pixelHeight: 3 },
            { x: 300, y: 260, pixelWidth: 1, pixelHeight: 3 },
            { x: 150, y: 180, pixelWidth: 1, pixelHeight: 3 },
        ],
        enemies: [
            { x: 160, y: 484, width: 12, height: 12, health: 1, moving: { minX: 50, maxX: 270, speed: 1.8, direction: 1 } },
            { x: 260, y: 404, width: 12, height: 12, health: 1, moving: { minX: 150, maxX: 370, speed: 1.8, direction: -1 } },
            { x: 160, y: 324, width: 12, height: 12, health: 1, moving: { minX: 0, maxX: 220, speed: 1.8, direction: 1 } },
            { x: 320, y: 244, width: 12, height: 12, health: 1, moving: { minX: 210, maxX: 380, speed: 1.8, direction: -1 } },
            { x: 160, y: 164, width: 12, height: 12, health: 1, moving: { minX: 50, maxX: 270, speed: 1.8, direction: 1 } },
            { x: 260, y: 84, width: 12, height: 12, health: 1, moving: { minX: 160, maxX: 360, speed: 1.8, direction: -1 } },        
        ],
        exit: { x: 340, y: 500, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },

    // Level 33: Shield Puzzle (Must hit from correct angles with vertical movers)
    {
        name: "Shield Puzzle",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 80, y: 480, pixelWidth: 2, pixelHeight: 3 },
            { x: 160, y: 380, pixelWidth: 2, pixelHeight: 3 },
            { x: 240, y: 280, pixelWidth: 2, pixelHeight: 3 },
            { x: 320, y: 180, pixelWidth: 2, pixelHeight: 3 },
            { x: 180, y: 80, pixelWidth: 6, pixelHeight: 3 },
            { x: 80, y: 180, pixelWidth: 2, pixelHeight: 3 },
        ],
        enemies: [
            { x: 150, y: 80, width: 12, height: 12, health: 2, shield: 'right', moving: { minY: 80, maxY: 220, speed: 1.8, direction: 1 } },
            { x: 80, y: 564, width: 12, height: 12, health: 2, shield: 'right', moving: { minX: 80, maxX: 220, speed: 1.8, direction: 1 }, shoots: true },
            { x: 80, y: 364, width: 12, height: 12, health: 2, shield: 'left', moving: { minY: 220, maxY: 380, speed: 1.8, direction: 1 } },
        ],
        exit: { x: 20, y: 556, width: 20, height: 20 },
        playerStart: { x: 380, y: 550 },
        refreshPixel: { x: 200, y: 68 } 
    },

    // Level 34: The Elevator (Ride moving platforms past moving enemies - timing puzzle)
    {
        name: "The Elevator",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 80, y: 550, pixelWidth: 6, pixelHeight: 3, moving: { minY: 100, maxY: 550, speed: 2, direction: -1 }, oneWay: true },
            { x: 180, y: 300, pixelWidth: 6, pixelHeight: 3, moving: { minY: 100, maxY: 500, speed: 2, direction: 1 }, oneWay: true },
            { x: 280, y: 200, pixelWidth: 6, pixelHeight: 3, moving: { minY: 100, maxY: 450, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 350, y: 80, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 130, y: 400, width: 12, height: 12, health: 2, floating: true, moving: { minY: 250, maxY: 500, speed: 1.5, direction: 1 } },
            { x: 230, y: 200, width: 12, height: 12, health: 2, shield: 'right', floating: true, moving: { minY: 150, maxY: 400, speed: 1.2, direction: -1 } },
            { x: 330, y: 350, width: 12, height: 12, health: 2, floating: true, moving: { minY: 200, maxY: 450, speed: 1.8, direction: 1 } },
        ],
        exit: { x: 360, y: 56, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null 
    },

    // Level 35: The Pendulum (Horizontal moving platforms with enemies on them)
    {
        name: "The Pendulum",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 350, y: 580, pixelWidth: 20, pixelHeight: 10 },
            { x: 100, y: 480, pixelWidth: 15, pixelHeight: 3, moving: { minX: 50, maxX: 250, speed: 2, direction: 1 } },
            { x: 200, y: 360, pixelWidth: 15, pixelHeight: 3, moving: { minX: 100, maxX: 300, speed: 1.8, direction: -1 } },
            { x: 150, y: 240, pixelWidth: 12, pixelHeight: 3, moving: { minX: 80, maxX: 280, speed: 2, direction: 1 } },
            { x: 50, y: 120, pixelWidth: 30, pixelHeight: 3 },
        ],
        enemies: [
            { x: 110, y: 464, width: 12, height: 12, health: 2, shield: 'left', onPlatform: true },
            { x: 210, y: 344, width: 12, height: 12, health: 2, shield: 'right', onPlatform: true },
            { x: 160, y: 224, width: 12, height: 12, health: 2, onPlatform: true },
        ],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 70, y: 104 }

    },

    // Level 36: The Labyrinth (Complex maze with one-way platforms and strategic enemy placement)
    {
        name: "The Labyrinth",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 100, y: 500, pixelWidth: 40, pixelHeight: 3 },
            { x: 0, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 0, y: 430, pixelWidth: 8, pixelHeight: 9 },
            { x: 100, y: 430, pixelWidth: 10, pixelHeight: 7.5 },
            { x: 210, y: 430, pixelWidth: 25, pixelHeight: 3 },
            { x: 260, y: 340, pixelWidth: 1, pixelHeight: 3 },
            { x: 0, y: 260, pixelWidth: 30, pixelHeight: 3 },
            { x: 280, y: 260, pixelWidth: 20, pixelHeight: 3 },
            { x: 0, y: 180, pixelWidth: 5, pixelHeight: 3, moving: { minY: 130, maxY: 190, speed: 2, direction: 1 } },
            { x: 190, y: 100, pixelWidth: 20, pixelHeight: 3 },
        ],
        enemies: [
            { x: 190, y: 484, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 350, y: 484, width: 12, height: 12, health: 2, shoots: true },
            { x: 50, y: 414, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 160, y: 164, width: 12, height: 12, health: 2},
            { x: 210, y: 84, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 240, y: 76, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 310, y: 84 }
    }
];