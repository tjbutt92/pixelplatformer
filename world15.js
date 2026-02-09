// world15.js

/*
World 15: LOST RUINS (Levels 85-90)
Focus: Exploration-based gameplay in massive interconnected levels.
Players must explore in all directions to find the hidden exit.
Enemies are sparse but scattered throughout. No clear path - pure exploration.
Difficulty: 5.0 - Combat is light, challenge is navigation and discovery.
Progression: The Caverns -> Forgotten Temple -> Sunken City -> The Depths -> Ancient Maze -> The Abyss
*/

export const world15Levels = [
    // Level 85: The Caverns (Introduction to exploration - 3x2 screens)
    {
        name: "The Caverns",
        levelWidth: 1200,
        levelHeight: 1200,
        platforms: [
            // Starting area - center bottom
            { x: 500, y: 1180, pixelWidth: 25, pixelHeight: 10 },
            // Left branch
            { x: 350, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 940, pixelWidth: 10, pixelHeight: 3 },
            { x: 100, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 620, pixelWidth: 10, pixelHeight: 3 },
            // Right branch
            { x: 750, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 940, pixelWidth: 10, pixelHeight: 3 },
            { x: 1000, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 620, pixelWidth: 10, pixelHeight: 3 },
            // Upper left area
            { x: 100, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 220, pixelWidth: 10, pixelHeight: 3 },
            // Upper right area
            { x: 1000, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 220, pixelWidth: 10, pixelHeight: 3 },
            // Center vertical path
            { x: 550, y: 1080, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 980, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 680, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 580, pixelWidth: 8, pixelHeight: 3 },
            // Center upper connections
            { x: 400, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 420, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 420, pixelWidth: 8, pixelHeight: 3 },
            // Top area
            { x: 400, y: 340, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 340, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 180, pixelWidth: 10, pixelHeight: 3 },
            // Hidden exit area - upper left corner
            { x: 50, y: 140, pixelWidth: 8, pixelHeight: 3 },
        ],
        enemies: [
            { x: 70, y: 924, width: 12, height: 12, health: 1, shoots: true },
            { x: 1070, y: 924, width: 12, height: 12, health: 1 },
            { x: 520, y: 764, width: 12, height: 12, health: 1 },
            { x: 120, y: 364, width: 12, height: 12, health: 1, shoots: true },
            { x: 1020, y: 364, width: 12, height: 12, health: 1 },
        ],
        exit: { x: 70, y: 116, width: 20, height: 20 },
        playerStart: { x: 560, y: 1150 },
        refreshPixel: { x: 520, y: 564 }
    },

    // Level 86: Forgotten Temple (Sprawling temple ruins - 4x2 screens)
    {
        name: "Forgotten Temple",
        levelWidth: 1600,
        levelHeight: 1200,
        platforms: [
            // Starting area - left side
            { x: 0, y: 1180, pixelWidth: 15, pixelHeight: 10 },
            // Lower left exploration
            { x: 150, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 780, pixelWidth: 8, pixelHeight: 3 },
            // Lower center-left
            { x: 300, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 780, pixelWidth: 8, pixelHeight: 3 },
            // Lower center
            { x: 550, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 860, pixelWidth: 8, pixelHeight: 3 },
            // Lower center-right
            { x: 800, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 780, pixelWidth: 8, pixelHeight: 3 },
            // Lower right
            { x: 1050, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 1150, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 1150, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 780, pixelWidth: 8, pixelHeight: 3 },
            // Far right
            { x: 1300, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 1020, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 1180, pixelWidth: 12, pixelHeight: 10 },
            { x: 1500, y: 940, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 860, pixelWidth: 8, pixelHeight: 3 },
            // Mid level connections
            { x: 200, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 1250, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 700, pixelWidth: 8, pixelHeight: 3 },
            // Upper exploration - left
            { x: 100, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 220, pixelWidth: 8, pixelHeight: 3 },
            // Upper exploration - center-left
            { x: 350, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 380, pixelWidth: 8, pixelHeight: 3 },
            // Upper exploration - center
            { x: 600, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 300, pixelWidth: 8, pixelHeight: 3 },
            // Upper exploration - center-right
            { x: 850, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 850, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 380, pixelWidth: 8, pixelHeight: 3 },
            // Upper exploration - right
            { x: 1100, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 220, pixelWidth: 8, pixelHeight: 3 },
            // Upper exploration - far right
            { x: 1350, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 1350, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 1350, y: 300, pixelWidth: 8, pixelHeight: 3 },
            // Top connections
            { x: 350, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 220, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 220, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 300, pixelWidth: 8, pixelHeight: 3 },
            // Hidden exit - far right upper corner
            { x: 1500, y: 140, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 70, y: 844, width: 12, height: 12, health: 1 },
            { x: 670, y: 844, width: 12, height: 12, health: 1, shoots: true },
            { x: 1170, y: 844, width: 12, height: 12, health: 1 },
            { x: 220, y: 524, width: 12, height: 12, health: 1, shoots: true },
            { x: 720, y: 524, width: 12, height: 12, health: 1 },
            { x: 1220, y: 524, width: 12, height: 12, health: 1, shoots: true },
        ],
        exit: { x: 1520, y: 116, width: 20, height: 20 },
        playerStart: { x: 50, y: 1150 },
        refreshPixel: { x: 720, y: 684 }
    },

    // Level 87: Sunken City (Underwater ruins feel - 3x3 screens)
    {
        name: "Sunken City",
        levelWidth: 1200,
        levelHeight: 1800,
        platforms: [
            // Starting area - top center
            { x: 500, y: 80, pixelWidth: 25, pixelHeight: 10 },
            // Upper left descent
            { x: 350, y: 160, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 320, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 560, pixelWidth: 8, pixelHeight: 3 },
            // Upper right descent
            { x: 750, y: 160, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 320, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 560, pixelWidth: 8, pixelHeight: 3 },
            // Center vertical
            { x: 550, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 600, pixelWidth: 8, pixelHeight: 3 },
            // Mid level - left
            { x: 100, y: 640, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 720, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 800, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 960, pixelWidth: 8, pixelHeight: 3 },
            // Mid level - center-left
            { x: 350, y: 680, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 980, pixelWidth: 8, pixelHeight: 3 },
            // Mid level - center
            { x: 550, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 800, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 900, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            // Mid level - center-right
            { x: 750, y: 680, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 980, pixelWidth: 8, pixelHeight: 3 },
            // Mid level - right
            { x: 1000, y: 640, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 720, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 800, pixelWidth: 8, pixelHeight: 3 },
            { x: 900, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 960, pixelWidth: 8, pixelHeight: 3 },
            // Lower level - left
            { x: 50, y: 1040, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1120, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1200, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1280, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1360, pixelWidth: 8, pixelHeight: 3 },
            // Lower level - center-left
            { x: 300, y: 1080, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1280, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 1380, pixelWidth: 8, pixelHeight: 3 },
            // Lower level - center
            { x: 550, y: 1100, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 1200, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1300, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 1400, pixelWidth: 8, pixelHeight: 3 },
            // Lower level - center-right
            { x: 750, y: 1080, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 1280, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1380, pixelWidth: 8, pixelHeight: 3 },
            // Lower level - right
            { x: 1000, y: 1040, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 1120, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 1200, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 1280, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 1360, pixelWidth: 8, pixelHeight: 3 },
            // Bottom connections
            { x: 200, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1500, pixelWidth: 8, pixelHeight: 3 },
            { x: 600, y: 1500, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1500, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            // Bottom floor
            { x: 100, y: 1580, pixelWidth: 10, pixelHeight: 3 },
            { x: 500, y: 1600, pixelWidth: 10, pixelHeight: 3 },
            { x: 900, y: 1580, pixelWidth: 10, pixelHeight: 3 },
            // Hidden exit - bottom left corner
            { x: 50, y: 1700, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 120, y: 464, width: 12, height: 12, health: 1 },
            { x: 1020, y: 464, width: 12, height: 12, health: 1, shoots: true },
            { x: 570, y: 684, width: 12, height: 12, health: 1 },
            { x: 120, y: 944, width: 12, height: 12, health: 1, shoots: true },
            { x: 1020, y: 944, width: 12, height: 12, health: 1 },
            { x: 570, y: 1284, width: 12, height: 12, health: 1, shoots: true },
        ],
        exit: { x: 70, y: 1676, width: 20, height: 20 },
        playerStart: { x: 560, y: 50 },
        refreshPixel: { x: 570, y: 884 }
    },

    // Level 88: The Depths (Deep underground - 2x4 screens)
    {
        name: "The Depths",
        levelWidth: 800,
        levelHeight: 2400,
        platforms: [
            // Starting area - top left
            { x: 0, y: 80, pixelWidth: 15, pixelHeight: 10 },
            // Upper section - left path
            { x: 50, y: 180, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 340, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 420, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 500, pixelWidth: 8, pixelHeight: 3 },
            // Upper section - right path
            { x: 650, y: 180, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 340, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 420, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 500, pixelWidth: 8, pixelHeight: 3 },
            // Upper section - center
            { x: 300, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 500, pixelWidth: 8, pixelHeight: 3 },
            // Mid-upper section
            { x: 100, y: 580, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 580, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 580, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 580, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 580, pixelWidth: 8, pixelHeight: 3 },
            // Second tier - left
            { x: 50, y: 660, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 740, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 820, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 900, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 980, pixelWidth: 8, pixelHeight: 3 },
            // Second tier - center
            { x: 300, y: 680, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 980, pixelWidth: 8, pixelHeight: 3 },
            // Second tier - right
            { x: 650, y: 660, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 740, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 820, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 900, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 980, pixelWidth: 8, pixelHeight: 3 },
            // Mid level connections
            { x: 100, y: 1060, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 1060, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1060, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1060, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1060, pixelWidth: 8, pixelHeight: 3 },
            // Third tier - left
            { x: 50, y: 1140, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1220, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1300, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1380, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            // Third tier - center
            { x: 300, y: 1160, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1260, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1360, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            // Third tier - right
            { x: 650, y: 1140, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1220, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 1300, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1380, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            // Lower level connections
            { x: 100, y: 1540, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 1540, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1540, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1540, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1540, pixelWidth: 8, pixelHeight: 3 },
            // Fourth tier - left
            { x: 50, y: 1620, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1700, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1780, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1860, pixelWidth: 8, pixelHeight: 3 },
            // Fourth tier - center
            { x: 300, y: 1640, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1740, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1840, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1940, pixelWidth: 8, pixelHeight: 3 },
            // Fourth tier - right
            { x: 650, y: 1620, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1700, pixelWidth: 8, pixelHeight: 3 },
            { x: 650, y: 1780, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1860, pixelWidth: 8, pixelHeight: 3 },
            // Bottom connections
            { x: 100, y: 1940, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 2020, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 2020, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1940, pixelWidth: 8, pixelHeight: 3 },
            // Bottom floor
            { x: 50, y: 2100, pixelWidth: 10, pixelHeight: 3 },
            { x: 350, y: 2120, pixelWidth: 10, pixelHeight: 3 },
            { x: 650, y: 2100, pixelWidth: 10, pixelHeight: 3 },
            // Very bottom
            { x: 200, y: 2220, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 2220, pixelWidth: 8, pixelHeight: 3 },
            // Hidden exit - bottom center
            { x: 350, y: 2320, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 320, y: 384, width: 12, height: 12, health: 1 },
            { x: 70, y: 804, width: 12, height: 12, health: 1, shoots: true },
            { x: 670, y: 804, width: 12, height: 12, health: 1 },
            { x: 320, y: 1244, width: 12, height: 12, health: 1, shoots: true },
            { x: 70, y: 1764, width: 12, height: 12, health: 1 },
            { x: 670, y: 1764, width: 12, height: 12, health: 1, shoots: true },
        ],
        exit: { x: 370, y: 2296, width: 20, height: 20 },
        playerStart: { x: 50, y: 50 },
        refreshPixel: { x: 420, y: 1044 }
    },

    // Level 89: Ancient Maze (Complex interconnected maze - 4x3 screens)
    {
        name: "Ancient Maze",
        levelWidth: 1600,
        levelHeight: 1800,
        platforms: [
            // Starting area - center
            { x: 700, y: 900, pixelWidth: 25, pixelHeight: 10 },
            // Radiating paths from center
            // North
            { x: 750, y: 820, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 740, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 660, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 580, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 500, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 420, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 340, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 180, pixelWidth: 8, pixelHeight: 3 },
            // South
            { x: 750, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1080, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1160, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1240, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1320, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1400, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1480, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1560, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 1640, pixelWidth: 8, pixelHeight: 3 },
            // West from center
            { x: 600, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 860, pixelWidth: 8, pixelHeight: 3 },
            // East from center
            { x: 900, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 860, pixelWidth: 8, pixelHeight: 3 },
            { x: 1300, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 860, pixelWidth: 8, pixelHeight: 3 },
            // Northwest branch
            { x: 550, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 220, pixelWidth: 8, pixelHeight: 3 },
            // Northeast branch
            { x: 950, y: 780, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 700, pixelWidth: 8, pixelHeight: 3 },
            { x: 1150, y: 620, pixelWidth: 8, pixelHeight: 3 },
            { x: 1250, y: 540, pixelWidth: 8, pixelHeight: 3 },
            { x: 1350, y: 460, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 380, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 300, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 220, pixelWidth: 8, pixelHeight: 3 },
            // Southwest branch
            { x: 550, y: 980, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 1060, pixelWidth: 8, pixelHeight: 3 },
            { x: 350, y: 1140, pixelWidth: 8, pixelHeight: 3 },
            { x: 250, y: 1220, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1300, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1380, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1540, pixelWidth: 8, pixelHeight: 3 },
            // Southeast branch
            { x: 950, y: 980, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 1060, pixelWidth: 8, pixelHeight: 3 },
            { x: 1150, y: 1140, pixelWidth: 8, pixelHeight: 3 },
            { x: 1250, y: 1220, pixelWidth: 8, pixelHeight: 3 },
            { x: 1350, y: 1300, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 1380, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 1540, pixelWidth: 8, pixelHeight: 3 },
            // Far corners - upper left
            { x: 100, y: 140, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 180, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 140, pixelWidth: 8, pixelHeight: 3 },
            // Far corners - upper right
            { x: 1300, y: 140, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 180, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 140, pixelWidth: 8, pixelHeight: 3 },
            // Far corners - lower left
            { x: 100, y: 1620, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 1680, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 1740, pixelWidth: 10, pixelHeight: 3 },
            // Far corners - lower right
            { x: 1400, y: 1620, pixelWidth: 8, pixelHeight: 3 },
            { x: 1300, y: 1680, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 1740, pixelWidth: 10, pixelHeight: 3 },
            // Cross connections - upper
            { x: 400, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 260, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 260, pixelWidth: 8, pixelHeight: 3 },
            // Cross connections - lower
            { x: 400, y: 1560, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 1560, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 1560, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 1560, pixelWidth: 8, pixelHeight: 3 },
            // Hidden exit - far upper left corner
            { x: 50, y: 80, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 720, y: 564, width: 12, height: 12, health: 1 },
            { x: 720, y: 1384, width: 12, height: 12, health: 1 },
            { x: 120, y: 844, width: 12, height: 12, health: 1, shoots: true },
            { x: 1420, y: 844, width: 12, height: 12, health: 1, shoots: true },
            { x: 70, y: 364, width: 12, height: 12, health: 1 },
            { x: 1470, y: 364, width: 12, height: 12, health: 1 },
            { x: 70, y: 1364, width: 12, height: 12, health: 1, shoots: true },
            { x: 1470, y: 1364, width: 12, height: 12, health: 1 },
        ],
        exit: { x: 70, y: 56, width: 20, height: 20 },
        playerStart: { x: 760, y: 870 },
        refreshPixel: { x: 760, y: 884 }
    },

    // Level 90: The Abyss (Final exploration challenge - 4x4 screens)
    {
        name: "The Abyss",
        levelWidth: 1600,
        levelHeight: 2400,
        platforms: [
            // Starting area - dead center
            { x: 700, y: 1200, pixelWidth: 25, pixelHeight: 10 },
            // North path
            { x: 750, y: 1120, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1040, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 960, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 880, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 800, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 720, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 640, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 560, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 480, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 400, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 320, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 160, pixelWidth: 8, pixelHeight: 3 },
            // South path
            { x: 750, y: 1300, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1380, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1460, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1540, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1620, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1700, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1780, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 1860, pixelWidth: 8, pixelHeight: 3 },
            { x: 800, y: 1940, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 2020, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 2100, pixelWidth: 8, pixelHeight: 3 },
            { x: 700, y: 2180, pixelWidth: 8, pixelHeight: 3 },
            { x: 750, y: 2260, pixelWidth: 8, pixelHeight: 3 },
            // West path
            { x: 600, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 500, y: 1160, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1160, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 1160, pixelWidth: 8, pixelHeight: 3 },
            // East path
            { x: 900, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 1000, y: 1160, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 1160, pixelWidth: 8, pixelHeight: 3 },
            { x: 1300, y: 1180, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 1160, pixelWidth: 8, pixelHeight: 3 },
            // Northwest quadrant
            { x: 500, y: 1080, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 920, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 840, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 760, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 680, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 600, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 520, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 440, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 360, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 280, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 120, pixelWidth: 10, pixelHeight: 3 },
            // Northeast quadrant
            { x: 1000, y: 1080, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 1000, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 920, pixelWidth: 8, pixelHeight: 3 },
            { x: 1300, y: 840, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 760, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 680, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 600, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 520, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 440, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 360, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 280, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 120, pixelWidth: 10, pixelHeight: 3 },
            // Southwest quadrant
            { x: 500, y: 1280, pixelWidth: 8, pixelHeight: 3 },
            { x: 400, y: 1360, pixelWidth: 8, pixelHeight: 3 },
            { x: 300, y: 1440, pixelWidth: 8, pixelHeight: 3 },
            { x: 200, y: 1520, pixelWidth: 8, pixelHeight: 3 },
            { x: 100, y: 1600, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1680, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1760, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 1840, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 1920, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 2000, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 2080, pixelWidth: 8, pixelHeight: 3 },
            { x: 150, y: 2160, pixelWidth: 8, pixelHeight: 3 },
            { x: 50, y: 2240, pixelWidth: 10, pixelHeight: 3 },
            // Southeast quadrant
            { x: 1000, y: 1280, pixelWidth: 8, pixelHeight: 3 },
            { x: 1100, y: 1360, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 1440, pixelWidth: 8, pixelHeight: 3 },
            { x: 1300, y: 1520, pixelWidth: 8, pixelHeight: 3 },
            { x: 1400, y: 1600, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 1680, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 1760, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 1840, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 1920, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 2000, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 2080, pixelWidth: 8, pixelHeight: 3 },
            { x: 1450, y: 2160, pixelWidth: 8, pixelHeight: 3 },
            { x: 1500, y: 2240, pixelWidth: 10, pixelHeight: 3 },
            // Corner connections - upper
            { x: 300, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 200, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 240, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 200, pixelWidth: 8, pixelHeight: 3 },
            // Corner connections - lower
            { x: 300, y: 2200, pixelWidth: 8, pixelHeight: 3 },
            { x: 450, y: 2240, pixelWidth: 8, pixelHeight: 3 },
            { x: 550, y: 2200, pixelWidth: 8, pixelHeight: 3 },
            { x: 950, y: 2200, pixelWidth: 8, pixelHeight: 3 },
            { x: 1050, y: 2240, pixelWidth: 8, pixelHeight: 3 },
            { x: 1200, y: 2200, pixelWidth: 8, pixelHeight: 3 },
            // Hidden exit - bottom right corner
            { x: 1500, y: 2340, pixelWidth: 10, pixelHeight: 3 },
        ],
        enemies: [
            { x: 720, y: 704, width: 12, height: 12, health: 1 },
            { x: 720, y: 1684, width: 12, height: 12, health: 1 },
            { x: 120, y: 1144, width: 12, height: 12, health: 1, shoots: true },
            { x: 1420, y: 1144, width: 12, height: 12, health: 1, shoots: true },
            { x: 70, y: 424, width: 12, height: 12, health: 1 },
            { x: 1520, y: 424, width: 12, height: 12, health: 1 },
            { x: 70, y: 1904, width: 12, height: 12, health: 1, shoots: true },
            { x: 1520, y: 1904, width: 12, height: 12, health: 1 },
        ],
        exit: { x: 1520, y: 2316, width: 20, height: 20 },
        playerStart: { x: 760, y: 1170 },
        refreshPixel: { x: 760, y: 1184 }
    }
];
