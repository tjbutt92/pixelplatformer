/*
World 7: MIRROR MAZE (Levels 37-42)
Focus: Symmetrical level design with mirrored enemy patterns. Requires reading both sides
of the screen simultaneously and adapting strategy on the fly.
Progression: Reflection -> Twin Towers -> Double Vision -> Mirror Match -> Symmetry Break -> Kaleidoscope
*/

export const world7Levels = [
    // Level 37: Reflection (Simple symmetric introduction)
    {
        name: "Reflection",
        platforms: [
            { x: 0, y: 80, pixelWidth: 22, pixelHeight: 3 },
            { x: 220, y: 80, pixelWidth: 20, pixelHeight: 3 },
            { x: 35, y: 140, pixelWidth: 42, pixelHeight: 3 },
            { x: 0, y: 200, pixelWidth: 10, pixelHeight: 8 },
            { x: 110, y: 200, pixelWidth: 20, pixelHeight: 3 },
            { x: 300, y: 200, pixelWidth: 12, pixelHeight: 8 },
            { x: 0, y: 300, pixelWidth: 10, pixelHeight: 3 },
            { x: 300, y: 300, pixelWidth: 10, pixelHeight: 3 },
            { x: 150, y: 400, pixelWidth: 1, pixelHeight: 3 },
            { x: 250, y: 400, pixelWidth: 1, pixelHeight: 3 },
            { x: 175, y: 580, pixelWidth: 1, pixelHeight: 5 },
            { x: 225, y: 580, pixelWidth: 1, pixelHeight: 5 },
            { x: 10, y: 480, pixelWidth: 1, pixelHeight: 5 },
            { x: 385, y: 480, pixelWidth: 1, pixelHeight: 5 },

        ],
        enemies: [
            { x: 164, y: 124, width: 12, height: 12, health: 1, shoots: true },
            { x: 224, y: 124, width: 12, height: 12, health: 1, shoots: true },
            { x: 190, y: 250, width: 12, height: 12, health: 1 },
            { x: 190, y: 320, width: 12, height: 12, health: 1 },
        ],
        exit: { x: 350, y: 580, width: 20, height: 20 },
        playerStart: { x: 0, y: 50 },
        refreshPixel: null
    },

    // Level 38: Twin Towers (Vertical climb with mirrored platforms)
    {
        name: "Twin Towers",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 80, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 212, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 80, y: 360, pixelWidth: 8, pixelHeight: 3 },
            { x: 212, y: 360, pixelWidth: 8, pixelHeight: 3 },
            { x: 80, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 212, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 145, y: 120, pixelWidth: 10, pixelHeight: 10 },
        ],
        enemies: [
            { x: 80, y: 464, width: 12, height: 12, health: 2, shoots: true },
            { x: 212, y: 464, width: 12, height: 12, health: 2, shoots: true },
            { x: 10, y: 300, width: 12, height: 12, health: 2, floating: true },
            { x: 370, y: 300, width: 12, height: 12, health: 2, floating: true },
        ],
        exit: { x: 155, y: 96, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 180, y: 96 }
    },

    // Level 39: Double Vision (Moving platforms in sync)
    {
        name: "Double Vision",
        platforms: [
            { x: 0, y: 580, pixelWidth: 15, pixelHeight: 10 },
            { x: 80, y: 480, pixelWidth: 8, pixelHeight: 3, moving: { minX: 60, maxX: 160, speed: 2.5, direction: 1 } },
            { x: 260, y: 480, pixelWidth: 8, pixelHeight: 3, moving: { minX: 180, maxX: 280, speed: 2.5, direction: -1 } },
            { x: 80, y: 340, pixelWidth: 8, pixelHeight: 3, moving: { minX: 60, maxX: 160, speed: 2.5, direction: 1 } },
            { x: 260, y: 340, pixelWidth: 8, pixelHeight: 3, moving: { minX: 180, maxX: 280, speed: 2.5, direction: -1 } },
            { x: 330, y: 240, pixelWidth: 15, pixelHeight: 3 },
        ],
        enemies: [
            { x: 180, y: 520, width: 12, height: 12, health: 2 },
            { x: 90, y: 424, width: 12, height: 12, health: 2, onPlatform: true },
            { x: 270, y: 424, width: 12, height: 12, health: 2, onPlatform: true },
        ],
        exit: { x: 340, y: 176, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 350, y: 520 }
    },

    // Level 40: Mirror Match (Enemies that mirror your position)
    {
        name: "Mirror Match",
        platforms: [
            { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
            { x: 100, y: 440, pixelWidth: 1, pixelHeight: 3 },
            { x: 295, y: 440, pixelWidth: 1, pixelHeight: 3 },
            { x: 10, y: 300, pixelWidth: 1, pixelHeight: 3 },
            { x: 385, y: 300, pixelWidth: 1, pixelHeight: 3 },
            { x: 100, y: 200, pixelWidth: 1, pixelHeight: 3 },
            { x: 295, y: 200, pixelWidth: 1, pixelHeight: 3 },
        ],
        enemies: [
            { x: 60, y: 564, width: 12, height: 12, health: 2, moving: { minX: 10, maxX: 180, speed: 1.2, direction: 1 } },
            { x: 340, y: 564, width: 12, height: 12, health: 2, moving: { minX: 220, maxX: 370, speed: 1.2, direction: -1 } },
            { x: 196, y: 500, width: 12, height: 12, health: 2 },
            { x: 10, y: 404, width: 12, height: 12, health: 2 },
            { x: 385, y: 404, width: 12, height: 12, health: 2 },
        ],
        exit: { x: 380, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 200, y: 60 }
    },

    // Level 41: Symmetry Break (Pattern breaks halfway through)
    {
        name: "Symmetry Break",
        platforms: [
            { x: 0, y: 580, pixelWidth: 12, pixelHeight: 10 },
            { x: 0, y: 0, pixelWidth: 12, pixelHeight: 1 },
            { x: 97, y: 40, pixelWidth: 1, pixelHeight: 12.5 },
            { x: 97, y: 150, pixelWidth: 1, pixelHeight: 17.5 },
            { x: 97, y: 150, pixelWidth: 8, pixelHeight: 3 },
            { x: 97, y: 300, pixelWidth: 1, pixelHeight: 17.5 },
            { x: 97, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 97, y: 450, pixelWidth: 1, pixelHeight: 17.5 },
            { x: 97, y: 450, pixelWidth: 8, pixelHeight: 3 },
            { x: 97, y: 580, pixelWidth: 1, pixelHeight: 17.5 },
            { x: 0, y: 480, pixelWidth: 1, pixelHeight: 3 },
            { x: 0, y: 380, pixelWidth: 1, pixelHeight: 3 },
            { x: 0, y: 280, pixelWidth: 1, pixelHeight: 3 },
            { x: 0, y: 180, pixelWidth: 1, pixelHeight: 3 },
            { x: 0, y: 80, pixelWidth: 1, pixelHeight: 3 },
            { x: 250, y: 580, pixelWidth: 1, pixelHeight: 3 },
            { x: 392, y: 580, pixelWidth: 1, pixelHeight: 3 },
            { x: 392, y: 480, pixelWidth: 1, pixelHeight: 3 },
            { x: 392, y: 380, pixelWidth: 1, pixelHeight: 3 },
            { x: 392, y: 280, pixelWidth: 1, pixelHeight: 3 },
            { x: 392, y: 180, pixelWidth: 1, pixelHeight: 3 },

        ],
        enemies: [
            { x: 140, y: 434, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 140, y: 284, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 140, y: 134, width: 12, height: 12, health: 2, shield: 'right' },
        ],
        exit: { x: 375, y: 25, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: { x: 380, y: 50 }
    },

    // Level 42: Kaleidoscope (Complex rotating pattern)
    {
        name: "Kaleidoscope",
        platforms: [
            { x: 150, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 350, y: 480, pixelWidth: 1, pixelHeight: 3 },
            { x: 350, y: 380, pixelWidth: 1, pixelHeight: 3 },
            { x: 350, y: 280, pixelWidth: 1, pixelHeight: 3 },
            { x: 350, y: 180, pixelWidth: 1, pixelHeight: 3 },
            { x: 50, y: 480, pixelWidth: 1, pixelHeight: 3 },
            { x: 50, y: 380, pixelWidth: 1, pixelHeight: 3 },
            { x: 50, y: 280, pixelWidth: 1, pixelHeight: 3 },
            { x: 50, y: 180, pixelWidth: 1, pixelHeight: 3 },
            { x: 200, y: 430, pixelWidth: 1, pixelHeight: 3 },
            { x: 200, y: 330, pixelWidth: 1, pixelHeight: 3 },
            { x: 200, y: 230, pixelWidth: 1, pixelHeight: 3 },
        ],
        enemies: [
            { x: 148, y: 464, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 252, y: 464, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 196, y: 404, width: 12, height: 12, hea3lth: 2 },
            { x: 148, y: 264, width: 12, height: 12, health: 2 },
            { x: 252, y: 264, width: 12, height: 12, health: 2 },
        ],
        exit: { x: 190, y: 100, width: 20, height: 20 },
        playerStart: { x: 160, y: 550 },
        refreshPixel: { x: 192, y: 164 }
    }
];