/*
World 9: TACTICAL WARFARE (Levels 49-54)
Focus: Introduces shootable platforms and shooting enemies. Players must use cover,
destroy obstacles, and dodge enemy fire while managing limited ammo.
Progression: First Contact -> Breaking Through -> Under Fire -> Cover to Cover -> Crossfire -> War Zone
*/

export const world9Levels = [
    // Level 49: First Contact (Introduction to shooting enemies)
    {
        name: "First Contact",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 250, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 200, y: 320, pixelWidth: 1, pixelHeight: 50, shootable: true },
        ],
        enemies: [],
        exit: { x: 275, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },

    // Level 50: Breaking Through
    {
        name: "Breaking Through",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 350, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 175, y: 0, pixelWidth: 1, pixelHeight: 54, shootable: true },
            { x: 175, y: 440, pixelWidth: 5, pixelHeight: 3, shootable: true },
        ],
        enemies: [],
        exit: { x: 355, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },

    // Level 51: 
    {
        name: "big up",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 358, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 175, y: 440, pixelWidth: 1, pixelHeight: 3 },
            { x: 300, y: 300, pixelWidth: 1, pixelHeight: 3 },
            { x: 175, y: 160, pixelWidth: 1, pixelHeight: 3 },
            { x: 355, y: 0, pixelWidth: 1, pixelHeight: 5 },
            { x: 355, y: 100, pixelWidth: 1, pixelHeight: 75 },
            { x: 355, y: 50, pixelWidth: 1, pixelHeight: 5, shootable: true },
        ],
        enemies: [],
        exit: { x: 375, y: 556, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },

    // Level 52:
    {
        name: "multi",
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            { x: 240, y: 580, pixelWidth: 13, pixelHeight: 10 },
            { x: 0, y: 100, pixelWidth: 7, pixelHeight: 3 },
            { x: 180, y: 100, pixelWidth: 7, pixelHeight: 3 },
            { x: 358, y: 100, pixelWidth: 10, pixelHeight: 3 },
            { x: 358, y: 200, pixelWidth: 10, pixelHeight: 3 },
            { x: 358, y: 300, pixelWidth: 10, pixelHeight: 3 },
            { x: 358, y: 400, pixelWidth: 10, pixelHeight: 3 },
            { x: 358, y: 500, pixelWidth: 10, pixelHeight: 3 },
            { x: 355, y: 0, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 50, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 100, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 150, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 200, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 250, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 300, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 350, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 400, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 450, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 500, pixelWidth: 1, pixelHeight: 5, shootable: true },
            { x: 355, y: 550, pixelWidth: 1, pixelHeight: 5, shootable: true },
        ],
        enemies: [],
        exit: { x: 10, y: 76, width: 20, height: 20 },
        playerStart: { x: 20, y: 550 },
        refreshPixel: null
    },

    // Level 53: 
    {
        name: "Blockages",
        platforms: [
            { x: 0, y: 580, pixelWidth: 100, pixelHeight: 10 },
            { x: 0, y: 50, pixelWidth: 19.75, pixelHeight: 3 },
            { x: 100, y: 0, pixelWidth: 1, pixelHeight: 6.25, shootable: true },
            { x: 150, y: 0, pixelWidth: 1, pixelHeight: 6.25, shootable: true },
            { x: 262, y: 50, pixelWidth: 20, pixelHeight: 3 },
            { x: 150, y: 120, pixelWidth: 15, pixelHeight: 3 },
            { x: 150, y: 74, pixelWidth: 1, pixelHeight: 5.75, shootable: true },
            { x: 262, y: 74, pixelWidth: 1, pixelHeight: 5.75, shootable: true },
            { x: 0, y: 120, pixelWidth: 10, pixelHeight: 3 },
            { x: 0, y: 190, pixelWidth: 10, pixelHeight: 3 },
            { x: 80, y:120, pixelWidth: 1, pixelHeight: 11.75, shootable: true },
            { x: 0, y: 310, pixelWidth: 44, pixelHeight: 3 },
            { x: 360, y:280, pixelWidth: 1, pixelHeight: 7, shootable: true },
            { x: 375, y:280, pixelWidth: 1, pixelHeight: 7, shootable: true },
            { x: 390, y:280, pixelWidth: 1, pixelHeight: 7, shootable: true },

        ],
        enemies: [
            { x: 10, y: 104, width: 12, height: 12, health: 1, shoots: true },
            { x: 100, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 250, y: 564, width: 12, height: 12, health: 1, shoots: true },
        ],
        exit: { x: 10, y: 556, width: 20, height: 20 },
        playerStart: { x: 10, y: 25 },
        refreshPixel: { x: 36, y: 180 }
    },

    // Level 54: 
    {
        name: "War Zone",
        platforms: [
            { x: 0, y: 50, pixelWidth: 10, pixelHeight: 3, shootable: true },
            { x: 320, y: 50, pixelWidth: 10, pixelHeight: 3, shootable: true },
            { x: 0, y: 100, pixelWidth: 15, pixelHeight: 3, shootable: true },
            { x: 280, y: 100, pixelWidth: 15, pixelHeight: 3, shootable: true },
            { x: 160, y: 175, pixelWidth: 10, pixelHeight: 3, shootable: true },
            { x: 0, y: 250, pixelWidth: 50, pixelHeight: 3, shootable: true },
            { x: 0, y: 300, pixelWidth: 15, pixelHeight: 3, shootable: true },
            { x: 280, y: 300, pixelWidth: 15, pixelHeight: 3, shootable: true },
            { x: 160, y: 375, pixelWidth: 10, pixelHeight: 3, shootable: true },
            { x: 160, y: 375, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 232, y: 375, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 100, y: 440, pixelWidth: 40, pixelHeight: 3, shootable: true },
            { x: 100, y: 440, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 60, y: 500, pixelWidth: 10, pixelHeight: 3 },
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
        ],
        enemies: [
            { x: 10, y: 34, width: 12, height: 12, health: 2, shoots: true },
            { x: 384, y: 34, width: 12, height: 12, health: 2, shoots: true },
            { x: 384, y: 484, width: 12, height: 12, health: 2, shoots: true },
            { x: 384, y: 424, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 350, y: 556, width: 20, height: 20 },
        playerStart: { x: 10, y: 550 },
        refreshPixel: { x: 195, y: 425 }
    },
];