// world5.js

/*
World 5: THE FLOOR IS LAVA (Levels 25-30)
Focus: Minimal ground, maximum aerial gameplay. Extensive use of moving platforms,
one-way platforms, and required double jumps over large gaps.
Progression: Long Gaps -> Platform Riding -> Aerial Combat -> The Serpent -> Ascent.
*/

export const world5Levels = [
    // Level 25: Leap of Faith (Long gaps requiring perfect double jumps)
    {
        name: "Leap of Faith",
        platforms: [
            { x: 0, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 200, y: 460, pixelWidth: 3, pixelHeight: 3 },
            { x: 300, y: 340, pixelWidth: 3, pixelHeight: 3 },
            { x: 150, y: 240, pixelWidth: 1, pixelHeight: 25 },
        ],
        enemies: [],
        exit: { x: 50, y: 350, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 26: The Ferry (Riding platforms over a massive chasm)
    {
        name: "The Ferry",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 3 },
            { x: 100, y: 580, pixelWidth: 4, pixelHeight: 3, moving: { minX: 80, maxX: 280, speed: 1.0, direction: 1 }, oneWay: true },
            { x: 330, y: 465, pixelWidth: 4, pixelHeight: 3},
            { x: 100, y: 350, pixelWidth: 4, pixelHeight: 3, moving: { minX: 120, maxX: 320, speed: 1.2, direction: -1 }, oneWay: true },
            { x: 40, y: 250, pixelWidth: 4, pixelHeight: 3},
            { x: 100, y: 150, pixelWidth: 4, pixelHeight: 3, moving: { minX: 150, maxX: 250, speed: 1.5, direction: 1 }, oneWay: true },
            { x: 355, y: 50, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [],
        exit: { x: 380, y: 26, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 27: Aerial Assault (Enemies positioned to knock you off mid-air)
    {
        name: "Aerial Assault",
        platforms: [
            { x: 0, y: 580, pixelWidth: 5, pixelHeight: 10 },
            { x: 200, y: 500, pixelWidth: 1, pixelHeight: 3 },
            { x: 300, y: 380, pixelWidth: 1, pixelHeight: 3 },
            { x: 150, y: 260, pixelWidth: 1, pixelHeight: 3 },
        ],
        enemies: [
            { x: 50, y: 484, width: 12, height: 12, health: 1 },
            { x: 50, y: 364, width: 12, height: 12, health: 1 },
            { x: 350, y: 244, width: 12, height: 12, health: 1 },
            { x: 350, y: 184, width: 12, height: 12, health: 2 },
        ],
        exit: { x: 20, y: 140, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 28: Serpent's Path (A chain of small, fast-moving platforms)
    {
        name: "Serpent's Path",
        platforms: [
            { x: 0, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 80, y: 480, pixelWidth: 3, pixelHeight: 3, moving: { minX: 80, maxX: 200, speed: 1.5, direction: 1 } },
            { x: 250, y: 460, pixelWidth: 3, pixelHeight: 3, moving: { minY: 350, maxY: 460, speed: 1.8, direction: -1 } },
            { x: 0, y: 250, pixelWidth: 3, pixelHeight: 3, moving: { minX: 0, maxX: 150, speed: 1.2, direction: -1 } },
            { x: 180, y: 180, pixelWidth: 1, pixelHeight: 3 },
        ],
        enemies: [],
        exit: { x: 50, y: 50, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 29: Vertical Limit (A pure vertical ascent on tiny moving platforms)
    {
        name: "Gaps",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 250, y: 500, pixelWidth: 1, pixelHeight: 10 },
            { x: 250, y: 400, pixelWidth: 1, pixelHeight: 8 },
            { x: 370, y: 360, pixelWidth: 4, pixelHeight: 3 },
            { x: 100, y: 300, pixelWidth: 1, pixelHeight: 5 },
            { x: 100, y: 250, pixelWidth: 1, pixelHeight: 5 },
        ],
        enemies: [
            { x: 350, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 50, y: 286, width: 12, height: 12, health: 1 },
        ],
        exit: { x: 380, y: 220, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },
    // Level 30: Chasm Gauntlet (Long aerial challenge with shielded enemies)
    {
        name: "Chasm Gauntlet",
        platforms: [
            { x: 0, y: 580, pixelWidth: 5, pixelHeight: 10 },
            { x: 200, y: 580, pixelWidth: 1, pixelHeight: 3 },
            { x: 300, y: 580, pixelWidth: 1, pixelHeight: 3 },
            { x: 340, y: 450, pixelWidth: 1, pixelHeight: 3, oneWay: true },
            { x: 340, y: 320, pixelWidth: 1, pixelHeight: 3, oneWay: true },
            { x: 80, y: 450, pixelWidth: 8, pixelHeight: 3, moving: { minX: 50, maxX: 200, speed: 1.5, direction: 1 }, oneWay: true },
            { x: 300, y: 320, pixelWidth: 8, pixelHeight: 3, moving: { minX: 200, maxX: 400, speed: 2, direction: -1 }, oneWay: true },
            { x: 150, y: 200, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 130, y: 434, width: 12, height: 12, health: 2, shield: 'left', onPlatform: true },
            { x: 310, y: 304, width: 12, height: 12, health: 2, shield: 'left', onPlatform: true }
        ],
        exit: { x: 180, y: 176, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    }
];