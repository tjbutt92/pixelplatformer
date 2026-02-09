# Pixel Platformer - Code Navigation Context

## Game Overview
A pixel-art platformer where the player's pixels serve as both health AND ammunition. Kill all enemies to activate the exit.

---

## Controls

### Keyboard
| Action | Keys |
|--------|------|
| Move Left | `A` / `ArrowLeft` |
| Move Right | `D` / `ArrowRight` |
| Jump | `W` / `J` / `ArrowUp` / `Space` |
| Shoot | `X` |

### Mobile
Touch buttons: `leftBtn`, `rightBtn`, `jumpBtn`, `shootBtn`

---

## Physics Constants (game.js ~lines 10-14)

```javascript
PIXEL_SIZE = 8        // Base unit for rendering
GRAVITY = 0.5         // Downward acceleration per frame
JUMP_FORCE = -9       // Initial upward velocity on jump
MOVE_SPEED = 2.5      // Horizontal movement speed
BULLET_SPEED = 12     // Player bullet velocity
MAX_FALL_SPEED = 12   // Terminal velocity
```

## Input Buffering (game.js ~lines 27-31)
```javascript
BUFFER_TIME = 8       // Frames to buffer jump/shoot inputs
COYOTE_TIME = 6       // Frames player can jump after leaving ground
```

---

## Core Game Objects

### Player (game.js ~lines 37-52)
```javascript
player = {
    x, y,                    // Position
    vx, vy,                  // Velocity
    pixels: [[1,1,1]x3],     // 3x3 grid of pixels (visual + health)
    pixelCount: 9,           // Current health/ammo
    onGround: false,
    facingRight: true,
    jumpsUsed: 0,
    maxJumps: 2,             // Double jump enabled
    hitFlash: 0              // Invincibility frames after hit
}
```

### Platform Properties
```javascript
{
    x, y,
    pixelWidth, pixelHeight, // Multiplied by PIXEL_SIZE
    oneWay: false,           // Can jump through from below
    shootable: false,        // Destroyed by bullets
    moving: {                // Optional movement
        minX/maxX OR minY/maxY,
        speed,
        direction: 1 or -1
    }
}
```

### Enemy Properties
```javascript
{
    x, y, width, height,
    health: 1,               // Hits to kill
    shield: 'left'|'right',  // Blocks bullets from that side
    moving: {...},           // Same as platforms
    onPlatform: false,       // Moves with platform
    shoots: {                // Optional shooting
        cooldown: 100,
        range: 300,
        bulletSpeed: 5,
        requiresLineOfSight: true
    }
}
```

---

## Key Functions by Purpose

### Level Management
| Function | Location | Purpose |
|----------|----------|---------|
| `initLevel(levelIndex)` | ~line 73 | Load level data, reset player |
| `selectLevel(levelIndex)` | ~line 200 | Change level from selector |
| `saveProgress()` | ~line 140 | Save to localStorage |

### Player Mechanics
| Function | Location | Purpose |
|----------|----------|---------|
| `updatePlayer()` | ~line 330 | Main player update loop |
| `removePixel()` | ~line 240 | Damage player, remove pixel |

### Combat
| Function | Location | Purpose |
|----------|----------|---------|
| `updateBullets()` | ~line 560 | Player bullet physics/collision |
| `updateEnemyBullets()` | ~line 720 | Enemy bullet physics/collision |
| `updateEnemyShooting()` | ~line 830 | Enemy AI shooting logic |
| `hasLineOfSight()` | ~line 290 | Check if enemy can see player |

### Movement & Collision
| Function | Location | Purpose |
|----------|----------|---------|
| `checkCollision(rect1, rect2)` | ~line 285 | AABB collision detection |
| `lineIntersectsRect()` | ~line 305 | Line-rectangle intersection |
| `updateEnemies()` | ~line 780 | Enemy patrol movement |

### Visual
| Function | Location | Purpose |
|----------|----------|---------|
| `render()` | ~line 920 | Main draw function |
| `createExplosion(x, y)` | ~line 255 | Particle effect on hit |
| `updateExplosions()` | ~line 275 | Animate particles |

### UI & State
| Function | Location | Purpose |
|----------|----------|---------|
| `showMenu()` | ~line 210 | Display start screen |
| `showReadyScreen()` | ~line 225 | Level complete screen |
| `showLevelSelector()` | ~line 195 | World/level grid |
| `updateDOM()` | ~line 135 | Update HUD elements |
| `gameLoop()` | ~line 1050 | Main loop (60fps) |

---

## File Structure

| File | Purpose |
|------|---------|
| `game.js` | Core engine, physics, rendering, input |
| `worlds.js` | Aggregates all world files, exports `allLevels` and `worlds` |
| `world1.js` - `world9.js` | Level definitions by world |
| `levels.js` | Legacy/unused |
| `index.html` | Canvas, UI elements, mobile controls |
| `styles.css` | Styling |

---

## Level Data Structure (worldX.js)

```javascript
{
    name: "Level Name",
    platforms: [...],
    enemies: [...],
    exit: { x, y, width, height },
    playerStart: { x, y },
    refreshPixel: { x, y, onPlatform } | null  // Restores all pixels
}
```

---

## Game States
- `'menu'` - Start screen visible
- `'playing'` - Active gameplay
- `'ready'` - Level complete, waiting for input
- `'levelSelect'` - World/level grid visible

---

## Common Edit Scenarios

### Adjust Jump Feel
→ Modify `JUMP_FORCE`, `GRAVITY`, `MAX_FALL_SPEED` in constants

### Change Movement Speed
→ Modify `MOVE_SPEED` constant

### Add New Enemy Type
→ Add properties to enemy object in level file, handle in `updateEnemies()` and `render()`

### New Platform Type
→ Add property to platform object, handle in collision loop in `updatePlayer()` and `render()`

### Modify Shooting
→ `updateBullets()` for player, `updateEnemyShooting()` + `updateEnemyBullets()` for enemies

### Add New Level
→ Create entry in appropriate `worldX.js`, ensure it's exported in `worlds.js`
