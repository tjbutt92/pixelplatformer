// world10.js

/*
World 10: GRAVITY WELLS (Levels 55-60)
Focus: Extreme vertical gameplay with tight corridors and precision shooting.
Combines all previous mechanics in claustrophobic spaces.
Progression: The Shaft -> Narrow Escape -> Bullet Corridor -> Vertical Siege -> The Needle -> Final Drop
*/

export const world10Levels = [
    // Level 55: The Shaft (Vertical descent with narrow platforms)
    {
        name: "The Shaft",
        platforms: [
            { x: 150, y: 50, pixelWidth: 10, pixelHeight: 3 },
            { x: 250, y: 150, pixelWidth: 6, pixelHeight: 3 },
            { x: 100, y: 250, pixelWidth: 6, pixelHeight: 3 },
            { x: 250, y: 350, pixelWidth: 6, pixelHeight: 3 },
            { x: 100, y: 450, pixelWidth: 6, pixelHeight: 3 },
            { x: 200, y: 580, pixelWidth: 10, pixelHeight: 10 },
        ],
        enemies: [
            { x: 280, y: 134, width: 12, height: 12, health: 1 },
            { x: 280, y: 334, width: 12, height: 12, health: 1 },
        ],
        exit: { x: 220, y: 556, width: 20, height: 20 },
        playerStart: { x: 160, y: 20 },
        refreshPixel: null
    },
    // Level 56: Narrow Escape (Tight corridors with moving platforms)
    {
        name: "Narrow Escape",
        platforms: [
            { x: 0, y: 580, pixelWidth: 8, pixelHeight: 10 },
            { x: 100, y: 500, pixelWidth: 5, pixelHeight: 3, moving: { minX: 80, maxX: 180, speed: 1.5, direction: 1 }, oneWay: true },
            { x: 250, y: 400, pixelWidth: 5, pixelHeight: 3, moving: { minX: 220, maxX: 320, speed: 1.8, direction: -1 }, oneWay: true },
            { x: 100, y: 300, pixelWidth: 5, pixelHeight: 3, moving: { minX: 80, maxX: 180, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 300, y: 200, pixelWidth: 8, pixelHeight: 3 },
        ],
        enemies: [
            { x: 320, y: 184, width: 12, height: 12, health: 2, shield: 'left' },
        ],
        exit: { x: 350, y: 176, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 280, y: 384 }
    },
    // Level 57: Bullet Corridor (Long horizontal with shooting enemies)
    // NOTE: Platforms must have gaps or be oneWay:true so player can jump between floors
    // NOTE: Vertical gaps must be <=140px (max double jump height)
    {
        name: "Bullet Corridor",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 0, y: 460, pixelWidth: 20, pixelHeight: 3, oneWay: true },
            { x: 200, y: 460, pixelWidth: 20, pixelHeight: 3, oneWay: true },
            { x: 0, y: 340, pixelWidth: 20, pixelHeight: 3, oneWay: true },
            { x: 200, y: 340, pixelWidth: 20, pixelHeight: 3, oneWay: true },
            { x: 0, y: 220, pixelWidth: 20, pixelHeight: 3, oneWay: true },
            { x: 200, y: 220, pixelWidth: 20, pixelHeight: 3, oneWay: true },
        ],
        enemies: [
            { x: 350, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 50, y: 444, width: 12, height: 12, health: 2, shoots: true },
            { x: 350, y: 324, width: 12, height: 12, health: 1, shield: 'left' },
            { x: 50, y: 204, width: 12, height: 12, health: 2, shield: 'right' },
        ],
        exit: { x: 350, y: 196, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 200, y: 324 }
    },
    // Level 58: Vertical Siege (Climb while enemies shoot from above)
    {
        name: "Vertical Siege",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 150, y: 480, pixelWidth: 5, pixelHeight: 3, moving: { minY: 380, maxY: 480, speed: 1.2, direction: -1 } },
            { x: 50, y: 280, pixelWidth: 5, pixelHeight: 3 },
            { x: 250, y: 180, pixelWidth: 5, pixelHeight: 3, moving: { minY: 100, maxY: 180, speed: 1.5, direction: -1 } },
            { x: 350, y: 80, pixelWidth: 8, pixelHeight: 3 },
        ],
        enemies: [
            { x: 300, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 100, y: 264, width: 12, height: 12, health: 2 },
            { x: 360, y: 64, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 380, y: 56, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 70, y: 264 }
    },
    // Level 59: The Needle (Extremely narrow vertical climb)
    {
        name: "The Needle",
        platforms: [
            { x: 180, y: 580, pixelWidth: 5, pixelHeight: 10 },
            { x: 180, y: 480, pixelWidth: 3, pixelHeight: 3 },
            { x: 180, y: 380, pixelWidth: 3, pixelHeight: 3 },
            { x: 180, y: 280, pixelWidth: 3, pixelHeight: 3 },
            { x: 180, y: 180, pixelWidth: 3, pixelHeight: 3 },
            { x: 180, y: 80, pixelWidth: 5, pixelHeight: 3 },
        ],
        enemies: [
            { x: 50, y: 430, width: 12, height: 12, health: 1, floating: true },
            { x: 330, y: 330, width: 12, height: 12, health: 1, floating: true },
            { x: 50, y: 230, width: 12, height: 12, health: 2, floating: true },
            { x: 330, y: 130, width: 12, height: 12, health: 1, floating: true },
        ],
        exit: { x: 188, y: 56, width: 20, height: 20 },
        playerStart: { x: 188, y: 550 },
        refreshPixel: { x: 196, y: 264 }
    },
    // Level 60: Final Drop (The ultimate challenge - descend through chaos)
    // NOTE: Shielded enemies MUST have a reachable platform on their unshielded side
    {
        name: "Final Drop",
        platforms: [
            { x: 180, y: 50, pixelWidth: 5, pixelHeight: 3 },
            { x: 50, y: 150, pixelWidth: 5, pixelHeight: 3, moving: { minX: 30, maxX: 150, speed: 2.0, direction: 1 }, oneWay: true },
            { x: 300, y: 250, pixelWidth: 5, pixelHeight: 3, moving: { minX: 250, maxX: 370, speed: 2.2, direction: -1 }, oneWay: true },
            { x: 50, y: 250, pixelWidth: 5, pixelHeight: 3 },
            { x: 100, y: 350, pixelWidth: 5, pixelHeight: 3, moving: { minX: 50, maxX: 200, speed: 1.8, direction: 1 }, oneWay: true },
            { x: 50, y: 450, pixelWidth: 5, pixelHeight: 3 },
            { x: 250, y: 450, pixelWidth: 5, pixelHeight: 3 },
            { x: 150, y: 580, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 100, y: 134, width: 12, height: 12, health: 2, onPlatform: true, shoots: true },
            { x: 320, y: 234, width: 12, height: 12, health: 2, onPlatform: true, shield: 'right' },
            { x: 120, y: 334, width: 12, height: 12, health: 2, onPlatform: true },
            { x: 270, y: 434, width: 12, height: 12, health: 3, shield: 'right' },
        ],
        exit: { x: 170, y: 556, width: 20, height: 20 },
        playerStart: { x: 188, y: 20 },
        refreshPixel: { x: 68, y: 434 }
    },
];
