// world17.js

/*
World 17: BULLET HELL (Levels 97-102)
Focus: Intense shooter combat with enemies firing from multiple directions.
Multiple ammo refresh points. Pure action - dodge, shoot, survive.
Difficulty: 9.0 - Constant crossfire, reaction-based gameplay.
Progression: First Volley -> Crossfire Alley -> The Killbox -> Firing Squad -> Death From Above -> Armageddon

RULES COMPLIANCE:
- Max vertical jump: 140px (using 100-120px gaps)
- Max horizontal jump: 160px (using 80-140px gaps)
- Ammo: ≤12 HP with refresh pixel (multiple refresh pixels for high enemy counts)
- Every enemy must be killable from a platform at same Y level (±16px)
- Shooting enemies need counterplay (dodge space on platforms)
*/

export const world17Levels = [
    // Level 97: First Volley (Introduction to heavy crossfire - 2 screens wide)
    // Ammo: 10 HP, 1 refresh = OK
    {
        name: "First Volley",
        levelWidth: 800,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 12, pixelHeight: 10 },
            // Row 1 - y:480 (100px up from ground)
            { x: 150, y: 480, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 480, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 550, y: 480, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Row 2 - y:360 (120px up)
            { x: 50, y: 360, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 250, y: 360, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 360, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 650, y: 360, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Row 3 - y:240 (120px up)
            { x: 150, y: 240, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 240, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 550, y: 240, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Exit platform - y:120 (120px up)
            { x: 650, y: 120, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // Row 1 shooters (y: 480 - 16 = 464)
            { x: 170, y: 464, width: 12, height: 12, health: 1, shoots: true },
            { x: 570, y: 464, width: 12, height: 12, health: 1, shoots: true },
            // Row 2 shooters (y: 360 - 16 = 344)
            { x: 70, y: 344, width: 12, height: 12, health: 1, shoots: true },
            { x: 270, y: 344, width: 12, height: 12, health: 1, shoots: true },
            { x: 470, y: 344, width: 12, height: 12, health: 1, shoots: true },
            { x: 670, y: 344, width: 12, height: 12, health: 1, shoots: true },
            // Row 3 shooters (y: 240 - 16 = 224)
            { x: 170, y: 224, width: 12, height: 12, health: 1, shoots: true },
            { x: 370, y: 224, width: 12, height: 12, health: 1, shoots: true },
            { x: 570, y: 224, width: 12, height: 12, health: 1, shoots: true },
            // Boss (y: 120 - 16 = 104)
            { x: 670, y: 104, width: 12, height: 12, health: 1, shoots: true },
        ],
        exit: { x: 700, y: 96, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixel: { x: 370, y: 344 }
    },

    // Level 98: Crossfire Alley (Long horizontal gauntlet - 3 screens wide)
    // Ammo: 12 HP, 1 refresh = OK
    {
        name: "Crossfire Alley",
        levelWidth: 1200,
        levelHeight: 600,
        platforms: [
            { x: 0, y: 580, pixelWidth: 10, pixelHeight: 10 },
            // Bottom row - y:480 (100px up)
            { x: 120, y: 480, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 280, y: 480, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 440, y: 480, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 600, y: 480, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 760, y: 480, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 920, y: 480, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 1080, y: 480, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            // Top row - y:360 (120px up) - shooter platforms
            { x: 200, y: 360, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 360, y: 360, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 520, y: 360, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 680, y: 360, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 840, y: 360, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 1000, y: 360, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            // Exit platform
            { x: 1100, y: 580, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // Top row shooters (y: 360 - 16 = 344) - firing down at player
            { x: 220, y: 344, width: 12, height: 12, health: 1, shoots: true },
            { x: 380, y: 344, width: 12, height: 12, health: 1, shoots: true },
            { x: 540, y: 344, width: 12, height: 12, health: 1, shoots: true },
            { x: 700, y: 344, width: 12, height: 12, health: 1, shoots: true },
            { x: 860, y: 344, width: 12, height: 12, health: 1, shoots: true },
            { x: 1020, y: 344, width: 12, height: 12, health: 1, shoots: true },
            // Bottom row shooters (y: 480 - 16 = 464)
            { x: 140, y: 464, width: 12, height: 12, health: 1, shoots: true },
            { x: 460, y: 464, width: 12, height: 12, health: 1, shoots: true },
            { x: 780, y: 464, width: 12, height: 12, health: 1, shoots: true },
            { x: 1100, y: 464, width: 12, height: 12, health: 1, shoots: true },
            // Ground level (y: 580 - 16 = 564)
            { x: 1120, y: 564, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 1140, y: 556, width: 20, height: 20 },
        playerStart: { x: 30, y: 550 },
        refreshPixel: { x: 620, y: 464 }
    },

    // Level 99: The Killbox (Enclosed arena - 2x2 screens)
    // Ammo: 12 HP, 1 refresh = OK
    {
        name: "The Killbox",
        levelWidth: 800,
        levelHeight: 1200,
        platforms: [
            { x: 0, y: 1180, pixelWidth: 100, pixelHeight: 10 },
            // Level 1 - y:1060 (120px up)
            { x: 100, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 300, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 500, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Level 2 - y:940 (120px up)
            { x: 50, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 200, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 400, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Level 3 - y:820 (120px up)
            { x: 100, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 300, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 500, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Level 4 - y:700 (120px up)
            { x: 50, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 200, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 400, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Level 5 - y:580 (120px up)
            { x: 100, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 300, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 500, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Level 6 - y:460 (120px up)
            { x: 50, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 200, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 400, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Level 7 - y:340 (120px up)
            { x: 150, y: 340, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 340, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 550, y: 340, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Level 8 - y:220 (120px up)
            { x: 250, y: 220, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 220, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Exit - y:100 (120px up)
            { x: 350, y: 100, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // Scattered shooters - 2 per level = 12 total
            { x: 120, y: 1044, width: 12, height: 12, health: 1, shoots: true },
            { x: 520, y: 1044, width: 12, height: 12, health: 1, shoots: true },
            { x: 70, y: 924, width: 12, height: 12, health: 1, shoots: true },
            { x: 420, y: 924, width: 12, height: 12, health: 1, shoots: true },
            { x: 320, y: 804, width: 12, height: 12, health: 1, shoots: true },
            { x: 720, y: 804, width: 12, height: 12, health: 1, shoots: true },
            { x: 70, y: 684, width: 12, height: 12, health: 1, shoots: true },
            { x: 620, y: 684, width: 12, height: 12, health: 1, shoots: true },
            { x: 120, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 520, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 370, y: 324, width: 12, height: 12, health: 1, shoots: true },
            { x: 370, y: 84, width: 12, height: 12, health: 1, shoots: true },
        ],
        exit: { x: 390, y: 76, width: 20, height: 20 },
        playerStart: { x: 400, y: 1150 },
        refreshPixel: { x: 420, y: 684 }
    },

    // Level 100: Firing Squad (Enemies on all sides - 3 screens wide)
    // Ammo: 12 HP, 1 refresh = OK
    {
        name: "Firing Squad",
        levelWidth: 1200,
        levelHeight: 800,
        platforms: [
            { x: 0, y: 780, pixelWidth: 10, pixelHeight: 10 },
            // Left wall platforms (for left-side shooters)
            { x: 50, y: 660, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 50, y: 540, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 50, y: 420, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 50, y: 300, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            // Right wall platforms (for right-side shooters)
            { x: 1100, y: 660, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 1100, y: 540, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 1100, y: 420, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            { x: 1100, y: 300, pixelWidth: 8, pixelHeight: 3, oneWay: true },
            // Central path - bottom (y:660, 120px up from ground)
            { x: 200, y: 660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 400, y: 660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 800, y: 660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 1000, y: 660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Central path - mid (y:540, 120px up)
            { x: 300, y: 540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 500, y: 540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 900, y: 540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Central path - upper (y:420, 120px up)
            { x: 400, y: 420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 800, y: 420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Top platforms (y:300, 120px up)
            { x: 500, y: 300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Exit area (y:180, 120px up)
            { x: 550, y: 180, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // Left wall shooters (y - 16)
            { x: 70, y: 644, width: 12, height: 12, health: 1, shoots: true },
            { x: 70, y: 524, width: 12, height: 12, health: 1, shoots: true },
            { x: 70, y: 404, width: 12, height: 12, health: 1, shoots: true },
            // Right wall shooters
            { x: 1120, y: 644, width: 12, height: 12, health: 1, shoots: true },
            { x: 1120, y: 524, width: 12, height: 12, health: 1, shoots: true },
            { x: 1120, y: 404, width: 12, height: 12, health: 1, shoots: true },
            // Central threats
            { x: 420, y: 644, width: 12, height: 12, health: 1, shoots: true },
            { x: 820, y: 644, width: 12, height: 12, health: 1, shoots: true },
            { x: 520, y: 524, width: 12, height: 12, health: 1, shoots: true },
            { x: 620, y: 404, width: 12, height: 12, health: 1, shoots: true },
            // Top
            { x: 570, y: 164, width: 12, height: 12, health: 2, shoots: true },
        ],
        exit: { x: 600, y: 156, width: 20, height: 20 },
        playerStart: { x: 30, y: 750 },
        refreshPixel: { x: 620, y: 524 }
    },

    // Level 101: Death From Above (Vertical gauntlet - 2x3 screens)
    // Ammo: 12 HP, 1 refresh = OK
    {
        name: "Death From Above",
        levelWidth: 800,
        levelHeight: 1800,
        platforms: [
            { x: 0, y: 1780, pixelWidth: 100, pixelHeight: 10 },
            // Tier 1 - y:1660 (120px up)
            { x: 100, y: 1660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 1660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 1660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 2 - y:1540 (120px up)
            { x: 200, y: 1540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 1540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 1540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 3 - y:1420 (120px up)
            { x: 100, y: 1420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 1420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 1420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 4 - y:1300 (120px up)
            { x: 200, y: 1300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 1300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 1300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 5 - y:1180 (120px up)
            { x: 100, y: 1180, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 1180, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 1180, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 6 - y:1060 (120px up)
            { x: 200, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 7 - y:940 (120px up)
            { x: 100, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 8 - y:820 (120px up)
            { x: 200, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 9 - y:700 (120px up)
            { x: 100, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 10 - y:580 (120px up)
            { x: 200, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 11 - y:460 (120px up)
            { x: 150, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 400, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 650, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 12 - y:340 (120px up)
            { x: 250, y: 340, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 500, y: 340, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 13 - y:220 (120px up)
            { x: 350, y: 220, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Exit - y:100 (120px up)
            { x: 350, y: 100, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // Scattered shooters - 1 per 2 tiers = 12 total
            { x: 370, y: 1644, width: 12, height: 12, health: 1, shoots: true },
            { x: 220, y: 1524, width: 12, height: 12, health: 1, shoots: true },
            { x: 620, y: 1404, width: 12, height: 12, health: 1, shoots: true },
            { x: 470, y: 1284, width: 12, height: 12, health: 1, shoots: true },
            { x: 120, y: 1164, width: 12, height: 12, health: 1, shoots: true },
            { x: 720, y: 1044, width: 12, height: 12, health: 1, shoots: true },
            { x: 370, y: 924, width: 12, height: 12, health: 1, shoots: true },
            { x: 220, y: 804, width: 12, height: 12, health: 1, shoots: true },
            { x: 620, y: 684, width: 12, height: 12, health: 1, shoots: true },
            { x: 470, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 270, y: 324, width: 12, height: 12, health: 1, shoots: true },
            { x: 370, y: 84, width: 12, height: 12, health: 1, shoots: true },
        ],
        exit: { x: 390, y: 76, width: 20, height: 20 },
        playerStart: { x: 400, y: 1750 },
        refreshPixel: { x: 370, y: 924 }
    },

    // Level 102: Armageddon (Ultimate bullet hell - 3x3 screens)
    // Ammo: 12 HP, 1 refresh = OK
    {
        name: "Armageddon",
        levelWidth: 1200,
        levelHeight: 1800,
        platforms: [
            // Starting area - center bottom
            { x: 500, y: 1780, pixelWidth: 25, pixelHeight: 10 },
            // Tier 1 - y:1660 (120px up)
            { x: 100, y: 1660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 1660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 1660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 850, y: 1660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 1050, y: 1660, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 2 - y:1540 (120px up)
            { x: 200, y: 1540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 1540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 1540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 950, y: 1540, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 3 - y:1420 (120px up)
            { x: 100, y: 1420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 1420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 1420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 850, y: 1420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 1050, y: 1420, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 4 - y:1300 (120px up)
            { x: 200, y: 1300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 1300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 1300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 950, y: 1300, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 5 - y:1180 (120px up)
            { x: 100, y: 1180, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 1180, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 1180, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 850, y: 1180, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 1050, y: 1180, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 6 - y:1060 (120px up)
            { x: 200, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 950, y: 1060, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 7 - y:940 (120px up)
            { x: 100, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 850, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 1050, y: 940, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 8 - y:820 (120px up)
            { x: 200, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 950, y: 820, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 9 - y:700 (120px up)
            { x: 100, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 350, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 600, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 850, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 1050, y: 700, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 10 - y:580 (120px up)
            { x: 200, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 450, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 950, y: 580, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 11 - y:460 (120px up)
            { x: 150, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 400, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 650, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 900, y: 460, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 12 - y:340 (120px up)
            { x: 300, y: 340, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 550, y: 340, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 800, y: 340, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Tier 13 - y:220 (120px up)
            { x: 400, y: 220, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            { x: 700, y: 220, pixelWidth: 10, pixelHeight: 3, oneWay: true },
            // Exit - y:100 (120px up)
            { x: 550, y: 100, pixelWidth: 12, pixelHeight: 10 },
        ],
        enemies: [
            // 12 shooters spread across the level
            { x: 120, y: 1644, width: 12, height: 12, health: 1, shoots: true },
            { x: 870, y: 1644, width: 12, height: 12, health: 1, shoots: true },
            { x: 470, y: 1524, width: 12, height: 12, health: 1, shoots: true },
            { x: 620, y: 1404, width: 12, height: 12, health: 1, shoots: true },
            { x: 1070, y: 1404, width: 12, height: 12, health: 1, shoots: true },
            { x: 220, y: 1284, width: 12, height: 12, health: 1, shoots: true },
            { x: 720, y: 1164, width: 12, height: 12, health: 1, shoots: true },
            { x: 370, y: 924, width: 12, height: 12, health: 1, shoots: true },
            { x: 970, y: 804, width: 12, height: 12, health: 1, shoots: true },
            { x: 470, y: 564, width: 12, height: 12, health: 1, shoots: true },
            { x: 570, y: 324, width: 12, height: 12, health: 1, shoots: true },
            { x: 570, y: 84, width: 12, height: 12, health: 1, shoots: true },
        ],
        exit: { x: 600, y: 76, width: 20, height: 20 },
        playerStart: { x: 560, y: 1750 },
        refreshPixel: { x: 620, y: 924 }
    }
];
