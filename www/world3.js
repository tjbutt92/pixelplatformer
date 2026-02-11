// world3.js

/*
World 3: MULTI-HIT PLATFORMING! (Levels 13-18)
Focus: Combining Multi-Hit Enemies (2-4 HP) with advanced platform navigation.
Progression: Intro Tank -> Platform Path + 3HP -> Vertical Jump to Tank -> Moving Platform Sniper -> Mixed Health Ladder -> Final 4HP Gauntlet.
*/

export const world3Levels = [
    // Level 13: The Tank (Intro 2-HP enemy) - Simple intro remains the same.
    {
        name: "The Tank",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
        ],
        enemies: [
            { x: 200, y: 564, width: 12, height: 12, health: 2 } ,
        ],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 },
        refreshPixel: null 
    },
    // Level 14: Platform Path & Three Hit (3-HP enemy with platform detour for required refresh)
    // Challenge: Use one-way platforms to reach the single ammo refresh, then shoot the 3-HP tank.
    {
        name: "Platform Path",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 100, y: 480, pixelWidth: 5, pixelHeight: 3, oneWay: true },
            { x: 200, y: 380, pixelWidth: 5, pixelHeight: 3 },
            { x: 300, y: 280, pixelWidth: 5, pixelHeight: 3, oneWay: true }, 
        ],
        enemies: [
            { x: 320, y: 264, width: 12, height: 12, health: 2 },
        ],
        exit: { x: 20, y: 360, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 },
        refreshPixel: null 
    },
    // Level 15: Dual Tanks (Two 2-HP enemies requiring vertical double-jump platforming)
    // Challenge: Kill one tank, then execute a challenging vertical jump sequence to reach the second tank and the exit.
    {
        name: "Vertical Tank Climb",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 200, y: 450, pixelWidth: 5, pixelHeight: 3 },
            { x: 50, y: 320, pixelWidth: 5, pixelHeight: 3 },
            { x: 300, y: 200, pixelWidth: 5, pixelHeight: 3 },
        ],
        enemies: [
            { x: 220, y: 434, width: 12, height: 12, health: 2 },
            { x: 320, y: 184, width: 12, height: 12, health: 2 },
        ],
        exit: { x: 30, y: 180, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 },
        refreshPixel: { x: 70, y: 304 } 
    },
    // Level 16: Moving Platform Sniper (2-HP moving enemy, shoot from vertical moving platform)
    // Challenge: Precision shooting of a 2-HP moving enemy while riding a moving platform.
    {
        name: "Moving Armor Sniper",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 50, y: 500, pixelWidth: 5, pixelHeight: 3, moving: { minY: 200, maxY: 500, speed: 1.2, direction: -1 } }, 
            { x: 250, y: 350, pixelWidth: 15, pixelHeight: 3 }, 
            { x: 0, y: 600, pixelWidth: 50, pixelHeight: 10 }
        ],
        enemies: [
            // 2 HP enemy moves horizontally on its platform
            { x: 260, y: 334, width: 12, height: 12, health: 2, onPlatform: true, moving: { minX: 260, maxX: 380, speed: 0.9, direction: 1 } }
        ],
        exit: { x: 380, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 200, y: 200 } 
    },
    // Level 17: Mixed Threats Gauntlet (Mix of 1-HP, 2-HP, and 3-HP, over multiple platforms)
    // Challenge: Use platforms to gain advantage and prioritize the 1-HP enemy first, then the 2-HP, then the 3-HP. Total 6 HP.
    {
        name: "Mixed Threats Gauntlet",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 100, y: 450, pixelWidth: 5, pixelHeight: 3 }, 
            { x: 200, y: 320, pixelWidth: 5, pixelHeight: 3 },
            { x: 300, y: 190, pixelWidth: 5, pixelHeight: 3 },
        ],
        enemies: [
            { x: 320, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 220, y: 304, width: 12, height: 12, health: 2 },
            { x: 320, y: 174, width: 12, height: 12, health: 2 },
        ],
        exit: { x: 380, y: 556, width: 20, height: 20 },
        playerStart: { x: 50, y: 550 },
        refreshPixel: null
    },
    // Level 18: The Final Armor (4-HP challenge in a drop-down environment)
    // Challenge: Shoot the 4-HP enemy from a great height, using a descending path of one-way platforms and a refresh.
    {
        name: "Final Armor Drop",
        platforms: [
            { x: 350, y: 580, pixelWidth: 10, pixelHeight: 10 }, 
            { x: 300, y: 450, pixelWidth: 5, pixelHeight: 3, oneWay: true },
            { x: 300, y: 300, pixelWidth: 5, pixelHeight: 3, oneWay: true },
            { x: 300, y: 150, pixelWidth: 5, pixelHeight: 3, oneWay: true },
            { x: 150, y: 300, pixelWidth: 5, pixelHeight: 3, moving: { minY: 100, maxY: 500, speed: 1.5, direction: -1 } }, 
            { x: 40, y: 50, pixelWidth: 1, pixelHeight: 14.5},
            { x: 0, y: 150, pixelWidth: 5, pixelHeight: 3 }, 
        ],
        enemies: [
            { x: 300, y: 434, width: 12, height: 12, health: 1 },
            { x: 300, y: 284, width: 12, height: 12, health: 2 },
            { x: 300, y: 134, width: 12, height: 12, health: 1 },
            { x: 50, y: 490, width: 12, height: 12, health: 1 },
        ],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 15, y: 114 }, 
    },
];