// world18.js

/*
World 18: GAUNTLET (Levels 103-108)
Focus: Pure survival marathon. Long continuous paths, ALL ENEMIES SHOOT.
Multiple refresh pixels scattered throughout - reach each checkpoint or die.
Every enemy is a shooter. Constant pressure. Pure action.
Difficulty: 9.5 - Endurance test under constant fire.
Progression: The Corridor -> Death March -> Meat Grinder -> No Mercy -> The Long Walk -> Terminus

DESIGN PHILOSOPHY:
- ALL enemies shoot - constant threat
- Multiple refresh pixels as checkpoints
- ~6 HP between each refresh pixel
- Linear progression - no exploration, just survival
- Wide platforms for dodge space (counterplay for shooters)
- Vertical gaps 100-120px, horizontal gaps 80-140px
*/

export const world18Levels = [
    // Level 103: The Corridor (Introduction - 3 screens wide)
    // 3 refresh pixels, 4 sections of ~3 HP each = 12 total
    {
        name: "The Corridor",
        levelWidth: 1200,
        levelHeight: 600,
        platforms: [
            // Start zone
            { x: 0, y: 580, pixelWidth: 15, pixelHeight: 10 },
            // Section 1
            { x: 160, y: 480, pixelWidth: 12, pixelHeight: 3 },
            { x: 300, y: 380, pixelWidth: 12, pixelHeight: 3 },
            // Section 2
            { x: 450, y: 480, pixelWidth: 12, pixelHeight: 3 },
            { x: 600, y: 380, pixelWidth: 12, pixelHeight: 3 },
            // Section 3
            { x: 750, y: 480, pixelWidth: 12, pixelHeight: 3 },
            { x: 900, y: 380, pixelWidth: 12, pixelHeight: 3 },
            // Exit
            { x: 1050, y: 480, pixelWidth: 15, pixelHeight: 10 },
        ],
        enemies: [
            // Section 1 (3 HP)
            { x: 180, y: 464, width: 12, height: 12, health: 1, shoots: true },
            { x: 320, y: 364, width: 12, height: 12, health: 2, shoots: true },
            // Section 2 (3 HP)
            { x: 470, y: 464, width: 12, height: 12, health: 1, shoots: true },
            { x: 620, y: 364, width: 12, height: 12, health: 2, shoots: true },
            // Section 3 (3 HP)
            { x: 770, y: 464, width: 12, height: 12, health: 1, shoots: true },
            { x: 920, y: 364, width: 12, height: 12, health: 2, shoots: true },
            // Final (3 HP)
            { x: 1070, y: 464, width: 12, height: 12, health: 3, shoots: true },
        ],
        exit: { x: 1120, y: 456, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixels: [
            { x: 380, y: 364 },
            { x: 680, y: 364 },
            { x: 980, y: 364 }
        ]
    },

    // Level 104: Death March (Vertical climb - 3 screens tall)
    // 3 refresh pixels, 4 sections = 12 HP total
    {
        name: "Death March",
        levelWidth: 500,
        levelHeight: 1800,
        platforms: [
            // Start - bottom
            { x: 0, y: 1780, pixelWidth: 15, pixelHeight: 10 },
            // Climb section 1
            { x: 150, y: 1660, pixelWidth: 12, pixelHeight: 3 },
            { x: 300, y: 1540, pixelWidth: 12, pixelHeight: 3 },
            // Climb section 2
            { x: 150, y: 1420, pixelWidth: 12, pixelHeight: 3 },
            { x: 300, y: 1300, pixelWidth: 12, pixelHeight: 3 },
            // Climb section 3
            { x: 150, y: 1180, pixelWidth: 12, pixelHeight: 3 },
            { x: 300, y: 1060, pixelWidth: 12, pixelHeight: 3 },
            // Climb section 4
            { x: 150, y: 940, pixelWidth: 12, pixelHeight: 3 },
            { x: 300, y: 820, pixelWidth: 12, pixelHeight: 3 },
            // Climb section 5
            { x: 150, y: 700, pixelWidth: 12, pixelHeight: 3 },
            { x: 300, y: 580, pixelWidth: 12, pixelHeight: 3 },
            // Climb section 6
            { x: 150, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 300, y: 340, pixelWidth: 12, pixelHeight: 3 },
            // Final
            { x: 150, y: 220, pixelWidth: 12, pixelHeight: 3 },
            { x: 250, y: 100, pixelWidth: 15, pixelHeight: 10 },
        ],
        enemies: [
            // Section 1 (3 HP)
            { x: 170, y: 1644, width: 12, height: 12, health: 1, shoots: true },
            { x: 320, y: 1524, width: 12, height: 12, health: 2, shoots: true },
            // Section 2 (3 HP)
            { x: 170, y: 1404, width: 12, height: 12, health: 1, shoots: true },
            { x: 320, y: 1284, width: 12, height: 12, health: 2, shoots: true },
            // Section 3 (3 HP)
            { x: 170, y: 1164, width: 12, height: 12, health: 1, shoots: true },
            { x: 320, y: 1044, width: 12, height: 12, health: 2, shoots: true },
            // Section 4 (3 HP)
            { x: 170, y: 684, width: 12, height: 12, health: 1, shoots: true },
            { x: 320, y: 564, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 280, y: 76, width: 20, height: 20 },
        playerStart: { x: 30, y: 1750 },
        refreshPixels: [
            { x: 380, y: 1284 },
            { x: 230, y: 924 },
            { x: 380, y: 564 }
        ]
    },

    // Level 105: Meat Grinder (Zigzag horizontal - 4 screens wide)
    // 4 refresh pixels, 5 sections = 15 HP total (aggressive)
    {
        name: "Meat Grinder",
        levelWidth: 1600,
        levelHeight: 600,
        platforms: [
            // Start
            { x: 0, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Wave 1
            { x: 140, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 280, y: 340, pixelWidth: 12, pixelHeight: 3 },
            // Wave 2
            { x: 420, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 560, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Wave 3
            { x: 700, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 840, y: 340, pixelWidth: 12, pixelHeight: 3 },
            // Wave 4
            { x: 980, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 1120, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Wave 5
            { x: 1260, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 1400, y: 340, pixelWidth: 12, pixelHeight: 3 },
            // Exit
            { x: 1500, y: 460, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // Wave 1 (3 HP)
            { x: 160, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 300, y: 324, width: 12, height: 12, health: 2, shoots: true },
            // Wave 2 (3 HP)
            { x: 440, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 580, y: 564, width: 12, height: 12, health: 2, shoots: true },
            // Wave 3 (3 HP)
            { x: 720, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 860, y: 324, width: 12, height: 12, health: 2, shoots: true },
            // Wave 4 (3 HP)
            { x: 1000, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 1140, y: 564, width: 12, height: 12, health: 2, shoots: true },
            // Wave 5 (3 HP)
            { x: 1280, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 1420, y: 324, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 1530, y: 436, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixels: [
            { x: 360, y: 324 },
            { x: 660, y: 564 },
            { x: 920, y: 324 },
            { x: 1200, y: 564 }
        ]
    },

    // Level 106: No Mercy (Snaking path - 3x2 screens)
    // 3 refresh pixels, 4 sections = 12 HP total
    {
        name: "No Mercy",
        levelWidth: 1200,
        levelHeight: 1200,
        platforms: [
            // Start - top left
            { x: 0, y: 100, pixelWidth: 15, pixelHeight: 10 },
            // Descent right
            { x: 160, y: 220, pixelWidth: 12, pixelHeight: 3 },
            { x: 320, y: 340, pixelWidth: 12, pixelHeight: 3 },
            { x: 480, y: 460, pixelWidth: 12, pixelHeight: 3 },
            // Cross right
            { x: 640, y: 580, pixelWidth: 12, pixelHeight: 3 },
            { x: 800, y: 580, pixelWidth: 12, pixelHeight: 3 },
            { x: 960, y: 580, pixelWidth: 12, pixelHeight: 3 },
            // Descent continued
            { x: 1050, y: 700, pixelWidth: 12, pixelHeight: 3 },
            { x: 900, y: 820, pixelWidth: 12, pixelHeight: 3 },
            { x: 750, y: 940, pixelWidth: 12, pixelHeight: 3 },
            // Final stretch
            { x: 600, y: 1060, pixelWidth: 12, pixelHeight: 3 },
            { x: 450, y: 1100, pixelWidth: 15, pixelHeight: 10 },
        ],
        enemies: [
            // Descent 1 (3 HP)
            { x: 180, y: 204, width: 12, height: 12, health: 1, shoots: true },
            { x: 340, y: 324, width: 12, height: 12, health: 2, shoots: true },
            // Cross (3 HP)
            { x: 660, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 820, y: 564, width: 12, height: 12, health: 2, shoots: true },
            // Descent 2 (3 HP)
            { x: 1070, y: 684, width: 12, height: 12, health: 1, shoots: true },
            { x: 920, y: 804, width: 12, height: 12, health: 2, shoots: true },
            // Final (3 HP)
            { x: 770, y: 924, width: 12, height: 12, health: 1, shoots: true },
            { x: 620, y: 1044, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 480, y: 1076, width: 20, height: 20 },
        playerStart: { x: 30, y: 70 },
        refreshPixels: [
            { x: 560, y: 444 },
            { x: 1040, y: 564 },
            { x: 830, y: 924 }
        ]
    },

    // Level 107: The Long Walk (Marathon - 5 screens wide)
    // 5 refresh pixels, 6 sections = 18 HP total (brutal)
    {
        name: "The Long Walk",
        levelWidth: 2000,
        levelHeight: 600,
        platforms: [
            // Start
            { x: 0, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Section 1
            { x: 140, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 280, y: 340, pixelWidth: 12, pixelHeight: 3 },
            // Section 2
            { x: 420, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 560, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Section 3
            { x: 700, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 840, y: 340, pixelWidth: 12, pixelHeight: 3 },
            // Section 4
            { x: 980, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 1120, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Section 5
            { x: 1260, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 1400, y: 340, pixelWidth: 12, pixelHeight: 3 },
            // Section 6
            { x: 1540, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 1680, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Exit
            { x: 1820, y: 460, pixelWidth: 12, pixelHeight: 3 },
            { x: 1900, y: 340, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // Section 1 (3 HP)
            { x: 160, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 300, y: 324, width: 12, height: 12, health: 2, shoots: true },
            // Section 2 (3 HP)
            { x: 440, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 580, y: 564, width: 12, height: 12, health: 2, shoots: true },
            // Section 3 (3 HP)
            { x: 720, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 860, y: 324, width: 12, height: 12, health: 2, shoots: true },
            // Section 4 (3 HP)
            { x: 1000, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 1140, y: 564, width: 12, height: 12, health: 2, shoots: true },
            // Section 5 (3 HP)
            { x: 1280, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 1420, y: 324, width: 12, height: 12, health: 2, shoots: true },
            // Section 6 (3 HP)
            { x: 1560, y: 444, width: 12, height: 12, health: 1, shoots: true },
            { x: 1700, y: 564, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 1930, y: 316, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixels: [
            { x: 360, y: 324 },
            { x: 660, y: 564 },
            { x: 920, y: 324 },
            { x: 1200, y: 564 },
            { x: 1480, y: 324 }
        ]
    },

    // Level 108: Terminus (Final gauntlet - 4x3 screens)
    // 5 refresh pixels, 6 sections = 18 HP total
    {
        name: "Terminus",
        levelWidth: 1600,
        levelHeight: 1800,
        platforms: [
            // Start - bottom left
            { x: 0, y: 1780, pixelWidth: 15, pixelHeight: 10 },
            // Phase 1 - climb right
            { x: 160, y: 1660, pixelWidth: 12, pixelHeight: 3 },
            { x: 320, y: 1540, pixelWidth: 12, pixelHeight: 3 },
            { x: 480, y: 1420, pixelWidth: 12, pixelHeight: 3 },
            // Phase 2 - traverse right
            { x: 640, y: 1300, pixelWidth: 12, pixelHeight: 3 },
            { x: 800, y: 1300, pixelWidth: 12, pixelHeight: 3 },
            { x: 960, y: 1300, pixelWidth: 12, pixelHeight: 3 },
            { x: 1120, y: 1300, pixelWidth: 12, pixelHeight: 3 },
            // Phase 3 - climb more
            { x: 1280, y: 1180, pixelWidth: 12, pixelHeight: 3 },
            { x: 1120, y: 1060, pixelWidth: 12, pixelHeight: 3 },
            { x: 960, y: 940, pixelWidth: 12, pixelHeight: 3 },
            // Phase 4 - traverse left
            { x: 800, y: 820, pixelWidth: 12, pixelHeight: 3 },
            { x: 640, y: 820, pixelWidth: 12, pixelHeight: 3 },
            { x: 480, y: 820, pixelWidth: 12, pixelHeight: 3 },
            // Phase 5 - final climb
            { x: 320, y: 700, pixelWidth: 12, pixelHeight: 3 },
            { x: 480, y: 580, pixelWidth: 12, pixelHeight: 3 },
            { x: 640, y: 460, pixelWidth: 12, pixelHeight: 3 },
            // Phase 6 - summit
            { x: 800, y: 340, pixelWidth: 12, pixelHeight: 3 },
            { x: 960, y: 220, pixelWidth: 12, pixelHeight: 3 },
            { x: 1100, y: 100, pixelWidth: 15, pixelHeight: 10 },
        ],
        enemies: [
            // Phase 1 (3 HP)
            { x: 180, y: 1644, width: 12, height: 12, health: 1, shoots: true },
            { x: 340, y: 1524, width: 12, height: 12, health: 2, shoots: true },
            // Phase 2 (3 HP)
            { x: 660, y: 1284, width: 12, height: 12, health: 1, shoots: true },
            { x: 980, y: 1284, width: 12, height: 12, health: 2, shoots: true },
            // Phase 3 (3 HP)
            { x: 1300, y: 1164, width: 12, height: 12, health: 1, shoots: true },
            { x: 1140, y: 1044, width: 12, height: 12, health: 2, shoots: true },
            // Phase 4 (3 HP)
            { x: 820, y: 804, width: 12, height: 12, health: 1, shoots: true },
            { x: 500, y: 804, width: 12, height: 12, health: 2, shoots: true },
            // Phase 5 (3 HP)
            { x: 340, y: 684, width: 12, height: 12, health: 1, shoots: true },
            { x: 660, y: 444, width: 12, height: 12, health: 2, shoots: true },
            // Phase 6 (3 HP)
            { x: 820, y: 324, width: 12, height: 12, health: 1, shoots: true },
            { x: 980, y: 204, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 1130, y: 76, width: 20, height: 20 },
        playerStart: { x: 30, y: 1750 },
        refreshPixels: [
            { x: 560, y: 1404 },
            { x: 1200, y: 1284 },
            { x: 880, y: 924 },
            { x: 400, y: 804 },
            { x: 720, y: 444 }
        ]
    }
];
