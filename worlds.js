// worlds.js
import { world1Levels } from './world1.js';
import { world2Levels } from './world2.js';
import { world3Levels } from './world3.js';
import { world4Levels } from './world4.js';
import { world5Levels } from './world5.js';
import { world6Levels } from './world6.js';
import { world7Levels } from './world7.js';
import { world8Levels } from './world8.js';
import { world9Levels } from './world9.js';

// Combine all level arrays into one master array for the game engine to use.
export const allLevels = [
    ...world1Levels,
    ...world2Levels,
    ...world3Levels,
    ...world4Levels,
    ...world5Levels,
    ...world6Levels,
    ...world7Levels,
    ...world8Levels,
    ...world9Levels,
];

// Dynamically generate the worlds array with correct global level indices.
const world1Length = world1Levels.length;
const world2Length = world2Levels.length;
const world3Length = world3Levels.length;
const world4Length = world4Levels.length;
const world5Length = world5Levels.length;
const world6Length = world6Levels.length;
const world7Length = world7Levels.length;
const world8Length = world8Levels.length;

export const worlds = [
    {
        name: "World 1: JUMP!",
        color: "#006600",
        levels: world1Levels.map((_, index) => index)
    },
    {
        name: "World 2: ENEMIES!",
        color: "#660000",
        levels: world2Levels.map((_, index) => world1Length + index)
    },
    {
        name: "World 3: MULTI-HIT!",
        color: "#003366",
        levels: world3Levels.map((_, index) => world1Length + world2Length + index)
    },
    {
        name: "World 4: SHIELDS & STRATEGY",
        color: "#663399",
        levels: world4Levels.map((_, index) => world1Length + world2Length + world3Length + index)
    },
    {
        name: "World 5: THE FLOOR IS LAVA",
        color: "#FF4500",
        levels: world5Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + index)
    },
    {
        name: "World 6: AMMO CRISIS",
        color: "#FFD700",
        levels: world6Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + index)
    },
    {
        name: "World 7: KINETIC CHAOS",
        color: "#00CED1",
        levels: world7Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + index)
    },
    {
        name: "World 8: THE APEX",
        color: "#C71585",
        levels: world8Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + index)
    },
    {
        name: "World 9: BONUS STAGE",
        color: "#00FFFF", // New Color: Cyan/Aqua
        levels: world9Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + index)
    },
];