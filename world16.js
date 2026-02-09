// world16.js

/*
World 16: TACTICAL WARFARE II (Levels 91-96)
Focus: Large-scale tactical combat with shootable platforms and shooting enemies.
Expanded version of World 9 with multi-screen battlefields requiring strategic destruction.
Difficulty: 8.5 - Heavy combat, ammo management, and tactical platform destruction.
Progression: Forward Base -> Breach & Clear -> The Bunker -> Siege Warfare -> No Quarter -> Final Assault
*/

export const world16Levels = [
    // Level 91: Forward Base (Introduction to large-scale tactical combat - 2 screens wide)
    {
        name: "Forward Base",
        levelWidth: 800,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // First barrier wall
            { x: 150, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 380, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 200, y: 280, pixelWidth: 8, pixelHeight: 3 },
            // Second barrier wall
            { x: 350, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 420, y: 280, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 420, y: 180, pixelWidth: 8, pixelHeight: 3 },
            // Third section
            { x: 550, y: 280, pixelWidth: 8, pixelHeight: 3 },
            { x: 620, y: 180, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 700, y: 100, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 170, y: 464, width: 12, height: 12, health: 2, shoots: true },
            { x: 220, y: 264, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 370, y: 364, width: 12, height: 12, health: 2, shoots: true },
            { x: 440, y: 164, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 720, y: 84, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 750, y: 76, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixel: { x: 370, y: 364 }
    },

    // Level 92: Breach & Clear (Vertical assault with shootable barriers - 2 screens tall)
    {
        name: "Breach & Clear",
        levelWidth: 500,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 15, pixelHeight: 10 },
            // First floor
            { x: 150, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1100, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 350, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            // Second floor
            { x: 200, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 940, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 50, y: 860, pixelWidth: 8, pixelHeight: 3 },
            // Third floor
            { x: 150, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 780, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 350, y: 700, pixelWidth: 8, pixelHeight: 3 },
            // Fourth floor
            { x: 200, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 620, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 50, y: 540, pixelWidth: 8, pixelHeight: 3 },
            // Fifth floor
            { x: 150, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 460, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 350, y: 380, pixelWidth: 8, pixelHeight: 3 },
            // Sixth floor
            { x: 200, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 300, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 50, y: 220, pixelWidth: 8, pixelHeight: 3 },
            // Top floor
            { x: 200, y: 140, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 80, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 370, y: 1004, width: 12, height: 12, health: 2, shoots: true },
            { x: 70, y: 844, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 370, y: 684, width: 12, height: 12, health: 2, shoots: true },
            { x: 70, y: 524, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 370, y: 364, width: 12, height: 12, health: 2, shoots: true },
            { x: 70, y: 204, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 370, y: 64, width: 12, height: 12, health: 3, shoots: true },
        ],
        exit: { x: 400, y: 56, width: 20, height: 20 },
        playerStart: { x: 50, y: 1150 },
        refreshPixels: [
            { x: 70, y: 524 },
            { x: 370, y: 364 }
        ]
    },

    // Level 93: The Bunker (Fortified position with heavy defenses - 3 screens wide)
    {
        name: "The Bunker",
        levelWidth: 1200,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            // Outer defenses
            { x: 120, y: 500, pixelWidth: 6, pixelHeight: 3 },
            { x: 200, y: 420, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 200, y: 320, pixelWidth: 8, pixelHeight: 3 },
            // First bunker section
            { x: 300, y: 400, pixelWidth: 1, pixelHeight: 22.5, shootable: true },
            { x: 350, y: 220, pixelWidth: 10, pixelHeight: 3 },
            { x: 350, y: 320, pixelWidth: 10, pixelHeight: 3 },
            { x: 350, y: 420, pixelWidth: 10, pixelHeight: 3 },
            { x: 350, y: 520, pixelWidth: 10, pixelHeight: 3 },
            // Central corridor
            { x: 500, y: 320, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 550, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 320, pixelWidth: 1, pixelHeight: 10, shootable: true },
            // Second bunker section
            { x: 700, y: 220, pixelWidth: 10, pixelHeight: 3 },
            { x: 700, y: 320, pixelWidth: 10, pixelHeight: 3 },
            { x: 700, y: 420, pixelWidth: 10, pixelHeight: 3 },
            { x: 700, y: 520, pixelWidth: 10, pixelHeight: 3 },
            { x: 850, y: 400, pixelWidth: 1, pixelHeight: 22.5, shootable: true },
            // Inner defenses
            { x: 900, y: 320, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 420, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 1050, y: 500, pixelWidth: 6, pixelHeight: 3 },
            { x: 1100, y: 580, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 220, y: 304, width: 12, height: 12, health: 2, shoots: true },
            { x: 370, y: 204, width: 12, height: 12, health: 2, shoots: true },
            { x: 370, y: 504, width: 12, height: 12, health: 2, shoots: true },
            { x: 570, y: 224, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 720, y: 204, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 504, width: 12, height: 12, health: 2, shoots: true },
            { x: 920, y: 304, width: 12, height: 12, health: 2, shoots: true },
            { x: 1120, y: 564, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 1140, y: 556, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixels: [
            { x: 570, y: 224 },
            { x: 720, y: 504 }
        ]
    },

    // Level 94: Siege Warfare (Multi-level fortress assault - 2x2 screens)
    {
        name: "Siege Warfare",
        levelWidth: 800,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 10, pixelHeight: 10 },
            // Ground level assault
            { x: 150, y: 1100, pixelWidth: 6, pixelHeight: 3 },
            { x: 250, y: 1100, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 300, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1100, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 500, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 1100, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 700, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            // First wall
            { x: 600, y: 920, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 840, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 920, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 840, pixelWidth: 8, pixelHeight: 3 },
            // Second level
            { x: 50, y: 760, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 680, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 200, y: 600, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 680, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 400, y: 600, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 680, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 600, y: 600, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 680, pixelWidth: 8, pixelHeight: 3 },
            // Third level
            { x: 650, y: 520, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 440, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 520, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 440, pixelWidth: 8, pixelHeight: 3 },
            // Fourth level - inner fortress
            { x: 100, y: 360, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 280, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 250, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 280, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 450, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 280, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 650, y: 200, pixelWidth: 8, pixelHeight: 3 },
            // Top - command center
            { x: 550, y: 120, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 80, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            { x: 320, y: 1004, width: 12, height: 12, health: 2, shoots: true },
            { x: 520, y: 1004, width: 12, height: 12, health: 2, shoots: true },
            { x: 720, y: 1164, width: 12, height: 12, health: 2, shoots: true },
            { x: 170, y: 824, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 620, y: 584, width: 12, height: 12, health: 2, shoots: true },
            { x: 220, y: 424, width: 12, height: 12, health: 2, shield: 'right' },
            { x: 520, y: 424, width: 12, height: 12, health: 2, shoots: true },
            { x: 270, y: 184, width: 12, height: 12, health: 2, shoots: true },
            { x: 670, y: 184, width: 12, height: 12, health: 2, shoots: true },
            { x: 420, y: 64, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 460, y: 56, width: 20, height: 20 },
        playerStart: { x: 30, y: 1150 },
        refreshPixels: [
            { x: 420, y: 584 },
            { x: 220, y: 424 },
            { x: 450, y: 184 }
        ]
    },

    // Level 95: No Quarter (Intense combat gauntlet - 3 screens wide)
    {
        name: "No Quarter",
        levelWidth: 1200,
        levelHeight: 800,
        platforms: [
            { x: 0, y: 780, pixelWidth: 10, pixelHeight: 10 },
            // Opening assault
            { x: 120, y: 700, pixelWidth: 6, pixelHeight: 3 },
            { x: 200, y: 620, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 250, y: 540, pixelWidth: 8, pixelHeight: 3 },
            // First combat zone
            { x: 350, y: 620, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 350, y: 520, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 400, y: 440, pixelWidth: 10, pixelHeight: 3 },
            { x: 400, y: 540, pixelWidth: 10, pixelHeight: 3 },
            { x: 400, y: 640, pixelWidth: 10, pixelHeight: 3 },
            // Transition
            { x: 550, y: 540, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 600, y: 440, pixelWidth: 8, pixelHeight: 3 },
            // Second combat zone
            { x: 700, y: 520, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 700, y: 420, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 750, y: 340, pixelWidth: 10, pixelHeight: 3 },
            { x: 750, y: 440, pixelWidth: 10, pixelHeight: 3 },
            { x: 750, y: 540, pixelWidth: 10, pixelHeight: 3 },
            // Final approach
            { x: 900, y: 440, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 950, y: 340, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 260, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 1100, y: 180, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            { x: 270, y: 524, width: 12, height: 12, health: 2, shoots: true },
            { x: 420, y: 424, width: 12, height: 12, health: 2, shoots: true },
            { x: 420, y: 624, width: 12, height: 12, health: 2, shoots: true },
            { x: 620, y: 424, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 770, y: 324, width: 12, height: 12, health: 2, shoots: true },
            { x: 770, y: 524, width: 12, height: 12, health: 2, shoots: true },
            { x: 970, y: 324, width: 12, height: 12, health: 2, shoots: true },
            { x: 1120, y: 164, width: 12, height: 12, health: 3, shoots: true },
        ],
        exit: { x: 1150, y: 156, width: 20, height: 20 },
        playerStart: { x: 30, y: 750 },
        refreshPixels: [
            { x: 620, y: 424 },
            { x: 770, y: 324 }
        ]
    },

    // Level 96: Final Assault (Ultimate tactical challenge - 3x2 screens)
    {
        name: "Final Assault",
        levelWidth: 1200,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 10, pixelHeight: 10 },
            // Opening breach
            { x: 150, y: 1100, pixelWidth: 6, pixelHeight: 3 },
            { x: 250, y: 1020, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 300, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1020, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 500, y: 940, pixelWidth: 8, pixelHeight: 3 },
            // First defensive line
            { x: 600, y: 1020, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 650, y: 940, pixelWidth: 10, pixelHeight: 3 },
            { x: 650, y: 1040, pixelWidth: 10, pixelHeight: 3 },
            { x: 800, y: 1020, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 850, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 1020, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 1050, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            // Second level - flanking routes
            { x: 950, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 700, pixelWidth: 8, pixelHeight: 3 },
            // Third level - central fortress
            { x: 100, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 540, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 250, y: 460, pixelWidth: 10, pixelHeight: 3 },
            { x: 250, y: 560, pixelWidth: 10, pixelHeight: 3 },
            { x: 400, y: 540, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 450, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 540, pixelWidth: 1, pixelHeight: 12.5, shootable: true },
            { x: 650, y: 460, pixelWidth: 10, pixelHeight: 3 },
            { x: 650, y: 560, pixelWidth: 10, pixelHeight: 3 },
            { x: 800, y: 540, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 850, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 540, pixelWidth: 8, pixelHeight: 3 },
            // Fourth level - command bunker
            { x: 900, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 220, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 550, y: 140, pixelWidth: 10, pixelHeight: 3 },
            { x: 400, y: 220, pixelWidth: 1, pixelHeight: 10, shootable: true },
            { x: 350, y: 140, pixelWidth: 10, pixelHeight: 3 },
            { x: 200, y: 220, pixelWidth: 8, pixelHeight: 3 },
            // Top - final objective
            { x: 450, y: 60, pixelWidth: 12, pixelHeight: 3 },
        ],
        enemies: [
            // First line
            { x: 320, y: 924, width: 12, height: 12, health: 2, shoots: true },
            { x: 520, y: 924, width: 12, height: 12, health: 2, shoots: true },
            { x: 670, y: 924, width: 12, height: 12, health: 2, shoots: true },
            { x: 670, y: 1024, width: 12, height: 12, health: 2, shoots: true },
            { x: 1120, y: 1164, width: 12, height: 12, health: 2, shoots: true },
            // Second level
            { x: 820, y: 764, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 370, y: 684, width: 12, height: 12, health: 2, shield: 'right' },
            // Third level - fortress
            { x: 270, y: 444, width: 12, height: 12, health: 2, shoots: true },
            { x: 270, y: 544, width: 12, height: 12, health: 2, shoots: true },
            { x: 470, y: 444, width: 12, height: 12, health: 2, shield: 'left' },
            { x: 670, y: 444, width: 12, height: 12, health: 2, shoots: true },
            { x: 670, y: 544, width: 12, height: 12, health: 2, shoots: true },
            { x: 870, y: 444, width: 12, height: 12, health: 2, shoots: true },
            // Command bunker
            { x: 770, y: 284, width: 12, height: 12, health: 2, shoots: true },
            { x: 370, y: 124, width: 12, height: 12, health: 3, shoots: true },
            { x: 570, y: 124, width: 12, height: 12, health: 3, shoots: true },
            // Final boss
            { x: 470, y: 44, width: 12, height: 12, health: 3, shield: 'left' },
        ],
        exit: { x: 520, y: 36, width: 20, height: 20 },
        playerStart: { x: 30, y: 1150 },
        refreshPixels: [
            { x: 470, y: 444 },
            { x: 820, y: 764 },
            { x: 270, y: 444 },
            { x: 570, y: 124 }
        ]
    }
];
