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
import { world10Levels } from './world10.js';
import { world11Levels } from './world11.js';
import { world12Levels } from './world12.js';
import { world13Levels } from './world13.js';
import { world14Levels } from './world14.js';
import { world15Levels } from './world15.js';
import { world16Levels } from './world16.js';
import { world17Levels } from './world17.js';
import { world18Levels } from './world18.js';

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
    ...world10Levels,
    ...world11Levels,
    ...world12Levels,
    ...world13Levels,
    ...world14Levels,
    ...world15Levels,
    ...world16Levels,
    ...world17Levels,
    ...world18Levels,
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
const world9Length = world9Levels.length;
const world10Length = world10Levels.length;
const world11Length = world11Levels.length;
const world12Length = world12Levels.length;
const world13Length = world13Levels.length;
const world14Length = world14Levels.length;
const world15Length = world15Levels.length;
const world16Length = world16Levels.length;
const world17Length = world17Levels.length;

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
        color: "#00FFFF",
        levels: world9Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + index)
    },
    {
        name: "World 10: GRAVITY WELLS",
        color: "#8B0000",
        levels: world10Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + index)
    },
    {
        name: "World 11: MEGA LEVELS",
        color: "#9400D3",
        levels: world11Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + world10Length + index)
    },
    {
        name: "World 12: MOMENTUM",
        color: "#FF6B35",
        levels: world12Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + world10Length + world11Length + index)
    },
    {
        name: "World 13: CROSSFIRE",
        color: "#8B4513",
        levels: world13Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + world10Length + world11Length + world12Length + index)
    },
    {
        name: "World 14: DEMOLITION ZONE",
        color: "#2F4F4F",
        levels: world14Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + world10Length + world11Length + world12Length + world13Length + index)
    },
    {
        name: "World 15: LOST RUINS",
        color: "#4A6741",
        levels: world15Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + world10Length + world11Length + world12Length + world13Length + world14Length + index)
    },
    {
        name: "World 16: TACTICAL WARFARE II",
        color: "#556B2F",
        levels: world16Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + world10Length + world11Length + world12Length + world13Length + world14Length + world15Length + index)
    },
    {
        name: "World 17: BULLET HELL",
        color: "#DC143C",
        levels: world17Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + world10Length + world11Length + world12Length + world13Length + world14Length + world15Length + world16Length + index)
    },
    {
        name: "World 18: GAUNTLET",
        color: "#1C1C1C",
        levels: world18Levels.map((_, index) => world1Length + world2Length + world3Length + world4Length + world5Length + world6Length + world7Length + world8Length + world9Length + world10Length + world11Length + world12Length + world13Length + world14Length + world15Length + world16Length + world17Length + index)
    },
];