# Level Generation Rules for Pixel Platformer

**PURPOSE**: This document defines rules for generating valid, completable levels. Follow these rules exactly.

---

## OUTPUT FORMAT (Required JSON Structure)

```javascript
{
    name: "Level Name",
    platforms: [
        { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },  // Ground
        { x: 100, y: 400, pixelWidth: 8, pixelHeight: 3 },  // Platform
        { x: 200, y: 300, pixelWidth: 8, pixelHeight: 3, oneWay: true },  // Jump-through
        { x: 50, y: 450, pixelWidth: 6, pixelHeight: 3, 
          moving: { minX: 50, maxX: 250, speed: 1.5, direction: 1 } },  // Moving horizontal
        { x: 150, y: 200, pixelWidth: 5, pixelHeight: 3, shootable: true }  // Destructible
    ],
    enemies: [
        { x: 200, y: 384, width: 12, height: 12, health: 1 },  // Basic
        { x: 300, y: 284, width: 12, height: 12, health: 2, shield: 'left' },  // Shielded
        { x: 100, y: 184, width: 12, height: 12, health: 1, shoots: true },  // Shooting
        { x: 150, y: 434, width: 12, height: 12, health: 1, onPlatform: true },  // On moving platform
        { x: 250, y: 350, width: 12, height: 12, health: 1, floating: true }  // Aerial
    ],
    exit: { x: 350, y: 556, width: 20, height: 20 },
    playerStart: { x: 20, y: 550 },
    refreshPixel: { x: 200, y: 376 }  // Optional, include if ammo cost > 6
}
```

---

## HARD CONSTRAINTS (Violations = UNWINNABLE Level)

These rules MUST be satisfied. A level violating any of these cannot be completed.

### 1. Maximum Vertical Jump: 140px
Player can only jump UP a maximum of 140px with double jump.
- Every platform must be reachable from another platform within 140px below it
- Gaps going DOWN are unlimited (player can fall any distance)
- **Safe gap: 100-120px** for comfortable gameplay

```javascript
// BAD: 180px gap - UNREACHABLE
{ x: 0, y: 580 },  // Ground
{ x: 0, y: 400 },  // 180px up - TOO FAR!

// GOOD: 120px gaps
{ x: 0, y: 580 },  // Ground  
{ x: 0, y: 460 },  // 120px up - reachable
{ x: 0, y: 340 },  // 120px up - reachable
```

### 2. Maximum Horizontal Jump: 160px
Player can jump horizontally ~160px with double jump and momentum.
- Platform gaps must not exceed 160px horizontally
- **Safe gap: 80-120px** for comfortable gameplay

### 3. Shielded Enemies MUST Have Flanking Route
Every shielded enemy MUST have a reachable platform on their UNSHIELDED side.
- `shield: 'left'` → Player must shoot from RIGHT → Need platform RIGHT of enemy
- `shield: 'right'` → Player must shoot from LEFT → Need platform LEFT of enemy
- Flanking platform must be at same Y level (±16px) as enemy

```javascript
// BAD: Only platform is on shielded side - UNKILLABLE
platforms: [{ x: 50, y: 400, pixelWidth: 10 }]  // Only LEFT side
enemies: [{ x: 200, y: 384, shield: 'left' }]   // Blocks from left - no way to hit!

// GOOD: Flanking platform exists
platforms: [
    { x: 50, y: 400, pixelWidth: 10 },   // Left side
    { x: 280, y: 400, pixelWidth: 10 }   // Right side - flanking route!
]
enemies: [{ x: 200, y: 384, shield: 'left' }]  // Can be hit from right
```

### 4. Player Cannot Shoot Vertically
Bullets travel HORIZONTALLY ONLY. To hit an enemy:
- Player must be at same Y level as enemy (±16px)
- Must exist a platform where player can stand at that Y level
- Must have clear horizontal line of sight to enemy

### 5. Multi-Floor Levels Must Allow Vertical Traversal
Full-width solid platforms trap the player. Solutions:
- Use `oneWay: true` on horizontal platforms (player jumps through)
- Leave gaps between platform segments
- Stagger platforms so they don't form barriers

```javascript
// BAD: Full-width solid platforms - TRAPPED
platforms: [
    { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
    { x: 0, y: 400, pixelWidth: 50, pixelHeight: 3 },  // BLOCKS movement!
]

// GOOD: One-way platforms
platforms: [
    { x: 0, y: 580, pixelWidth: 50, pixelHeight: 10 },
    { x: 0, y: 400, pixelWidth: 50, pixelHeight: 3, oneWay: true },  // Can jump through
]
```

### 6. Ammo Economy Must Be Solvable
Player has 9 shots. Every enemy health point costs 1 shot.
- **Without refresh pixel**: Total enemy HP ≤ 6
- **With refresh pixel**: Total enemy HP ≤ 12
- Refresh pixel must be reachable before ammo runs out

```javascript
// Calculate ammo cost:
ammoCost = enemies.reduce((sum, e) => sum + (e.health || 1), 0);

// BAD: 8 HP without refresh - likely UNWINNABLE
enemies: [
    { health: 2 }, { health: 2 }, { health: 2 }, { health: 2 }  // 8 total
]
// No refresh pixel - player has only 9 shots with no margin for error

// GOOD: Add refresh pixel for high ammo cost
refreshPixel: { x: 200, y: 376 }  // Restores all 9 pixels
```

### 7. Required Shootable Platforms Must Be Protected
If a shootable platform is REQUIRED for progression (must stand on it):
- No shooting enemy can be within 80px vertically of it
- Or solid platform must block line of sight from enemy to platform
- Or enemy must be killed before player reaches platform

```javascript
// BAD: Shooting enemy can destroy required platform
platforms: [{ x: 160, y: 375, shootable: true }]  // Player needs this
enemies: [{ x: 384, y: 360, shoots: true }]       // 15px vertical - CAN destroy it!

// GOOD: Vertical separation > 80px
enemies: [{ x: 384, y: 484, shoots: true }]       // 109px vertical - WON'T target platform
```

### 8. Every Enemy Must Be Killable
For each enemy, verify:
- A platform exists where player can shoot the enemy
- That platform is reachable
- If shielded: flanking platform exists (see rule 3)
- If floating: platform at correct Y level exists

### 9. Exit Must Be Reachable After All Enemies Dead
- Exit must be on or above a platform
- That platform must be reachable via normal platforming
- No enemy can permanently block the only path to exit

### 10. Player Start Must Be Safe
- Player must spawn on solid ground
- `playerStart.y` should be `platform.y - 30` for platform beneath

---

## SOFT CONSTRAINTS (Violations = UNFUN Level)

These affect playability but don't make the level impossible.

### Shield Direction Should Face Threat
A shield should block the direction player CAN attack from. A shield facing a non-threat direction is pointless.

```javascript
// BAD: Shield faces wrong way - pointless modifier
platforms: [{ x: 50, y: 400 }]  // Only platform is LEFT
enemies: [{ x: 200, y: 384, shield: 'right' }]  // Shield faces right, but no threat from right!

// GOOD: Shield creates meaningful challenge
enemies: [{ x: 200, y: 384, shield: 'left' }]  // Forces player to find flanking route
```

### Shooting Enemies Need Counterplay
Player needs either:
- Cover (platform blocking line of sight)
- Dodge space (>50px horizontal movement room)
- Or enemy range doesn't reach player platforms

### Moving Platforms Must Actually Move
```javascript
// Horizontal: maxX - minX > platform.width
// Vertical: maxY > minY

// BAD: No room to move
{ pixelWidth: 10, moving: { minX: 100, maxX: 150 } }  // 80px width, 50px range - STUCK!

// GOOD: Sufficient travel
{ pixelWidth: 10, moving: { minX: 50, maxX: 300 } }   // 80px width, 250px range - moves 170px
```

---

## REFERENCE DATA

### Canvas & Coordinates
| Property | Value |
|----------|-------|
| Canvas Size | 400×600 px |
| PIXEL_SIZE | 8px (multiply pixelWidth/Height by this) |
| Origin | Top-left (0,0), Y increases downward |
| Death Zone | y > 650 |

### Player Dimensions & Physics
| Property | Value |
|----------|-------|
| Size | 24×24 px |
| Starting Pixels | 9 (health AND ammo) |
| Max Jumps | 2 (double jump) |
| Move Speed | 2.5 px/frame |
| Jump Force | -9 (upward) |
| Gravity | 0.5 px/frame² |
| Max Fall Speed | 12 px/frame |

### Jump Capabilities
| Jump Type | Vertical Up | Horizontal |
|-----------|-------------|------------|
| Single | 70px | 80px |
| Double | 140px | 160px |

### Enemy Dimensions
All enemies are 12×12 px.

### Enemy Placement Formula
```javascript
enemy.y = platform.y - 16  // 16px above platform surface
enemy.x = between platform.x and (platform.x + platform.width - 12)
```

### Exit Dimensions
Standard: 20×20 px

### Exit Placement Formula
```javascript
exit.y = platform.y - 24  // 24px above platform surface
```

### Platform Size Conversion
```javascript
actualWidth = pixelWidth × 8
actualHeight = pixelHeight × 8
// Example: pixelWidth: 5 → 40px actual width
```

### Moving Platform Speeds
| Speed | Difficulty |
|-------|------------|
| 0.5-1.0 | Easy |
| 1.5-2.0 | Medium |
| 2.5-3.0 | Hard |
| 3.5+ | Very Hard |

### Shooting Enemy Defaults
```javascript
shoots: true  // Uses these defaults:
// cooldown: 100 frames, range: 300px, bulletSpeed: 5, requiresLineOfSight: true

// Or customize:
shoots: { cooldown: 50, range: 400, bulletSpeed: 8, requiresLineOfSight: false }
```

---

## PLATFORM TYPES

### Solid Platform (default)
```javascript
{ x, y, pixelWidth, pixelHeight }
```
Blocks player from all sides.

### One-Way Platform
```javascript
{ x, y, pixelWidth, pixelHeight, oneWay: true }
```
Player can jump UP through it, lands on top when falling.

### Shootable Platform
```javascript
{ x, y, pixelWidth, pixelHeight, shootable: true }
```
Destroyed by ANY bullet (player or enemy). Costs 1 ammo if player destroys it.

### Horizontal Moving Platform
```javascript
{ x, y, pixelWidth, pixelHeight,
  moving: { minX, maxX, speed, direction: 1 } }
```
Travels between minX and maxX. Direction: 1 = right, -1 = left.

### Vertical Moving Platform
```javascript
{ x, y, pixelWidth, pixelHeight,
  moving: { minY, maxY, speed, direction: 1 } }
```
Travels between minY and maxY. Direction: 1 = down, -1 = up.

---

## ENEMY TYPES

### Static Enemy
```javascript
{ x, y, width: 12, height: 12, health: 1 }
```

### Patrolling Enemy
```javascript
{ x, y, width: 12, height: 12, health: 1,
  moving: { minX, maxX, speed, direction: 1 } }
```

### Shielded Enemy
```javascript
{ x, y, width: 12, height: 12, health: 1, shield: 'left' }  // or 'right'
```
`shield: 'left'` blocks bullets from left → player must shoot from RIGHT.

### Shooting Enemy
```javascript
{ x, y, width: 12, height: 12, health: 1, shoots: true }
```
Fires at player when in range and on same vertical plane (±80px).

### Enemy on Moving Platform
```javascript
{ x, y, width: 12, height: 12, health: 1, onPlatform: true }
```
Moves with the platform beneath it. Must actually be positioned on a moving platform.

### Floating Enemy
```javascript
{ x, y, width: 12, height: 12, health: 1, floating: true }
```
Hovers in space without a platform. Must still be shootable from some platform.

---

## VALIDATION CHECKLIST

Run these checks on every generated level:

### Structure
- [ ] Has at least 1 platform
- [ ] Has playerStart defined
- [ ] Has exit defined  
- [ ] Has enemies array (can be empty)

### Bounds (all coordinates within canvas)
- [ ] Platforms: 0 ≤ x, x + width ≤ 400; 0 ≤ y, y + height ≤ 600
- [ ] Enemies: 0 ≤ x ≤ 388, 0 ≤ y ≤ 588
- [ ] Exit: 0 ≤ x ≤ 380, 0 ≤ y ≤ 580
- [ ] Player start: 0 ≤ x ≤ 376, 0 ≤ y ≤ 570

### Reachability
- [ ] Player start has solid platform beneath it
- [ ] Every platform reachable (≤140px up, ≤160px horizontal from another platform)
- [ ] Exit reachable after all enemies killed
- [ ] Multi-floor levels allow vertical traversal

### Combat
- [ ] Every enemy killable (platform exists at correct Y, clear line of sight)
- [ ] Every shielded enemy has flanking route on unshielded side
- [ ] Floating enemies have shooting platform at correct Y
- [ ] Shooting enemies have counterplay (cover or dodge space)

### Ammo Economy
- [ ] Total enemy HP ≤ 6 (no refresh) or ≤ 12 (with refresh)
- [ ] Refresh pixel reachable before ammo depleted (if present)

### Moving Elements
- [ ] Moving platforms have travel distance > 0
- [ ] onPlatform enemies actually positioned on moving platforms

### Shootable Platforms
- [ ] Required shootable platforms protected from enemy fire (>80px vertical separation)
- [ ] Shootable platforms counted in ammo budget

---

## WORLD THEMES (for context)

| World | Theme | Key Features |
|-------|-------|--------------|
| 1 | JUMP! | No enemies, platform navigation |
| 2 | ENEMIES! | 1-HP enemies, combat basics |
| 3 | MULTI-HIT! | 2-4 HP enemies, ammo management |
| 4 | SHIELDS | Shielded enemies, flanking puzzles |
| 5 | FLOOR IS LAVA | Minimal ground, aerial combat |
| 6 | AMMO CRISIS | Scarce refresh, precision required |
| 7 | MIRROR MAZE | Symmetrical layouts |
| 8 | HIGH VELOCITY | Fast moving platforms |
| 9 | TACTICAL | Shootable platforms, shooting enemies |

---

## COMMON FAILURE MODES

| Failure | Cause | Fix |
|---------|-------|-----|
| Unreachable platform | Vertical gap > 140px | Add intermediate platform |
| Unkillable shielded enemy | No flanking route | Add platform on unshielded side |
| Ammo starvation | Enemy HP > available ammo | Add refresh pixel or reduce enemies |
| Trapped player | Full-width solid platforms | Use oneWay: true or leave gaps |
| Destroyed required platform | Shooting enemy targets it | Increase vertical separation to >80px |
| Pointless shield | Shield faces non-threat direction | Face shield toward attack angle |
| Stuck moving platform | Travel distance ≤ 0 | Increase maxX/maxY range |
| Orphaned onPlatform enemy | Not actually on moving platform | Position enemy on platform |

---

## GENERATION ALGORITHM

1. **Place ground**: Solid platform at y:580, full width or partial
2. **Set player start**: x: 20, y: ground.y - 30
3. **Build platform path**: Each new platform within 140px vertical, 160px horizontal of previous
4. **Place exit**: On final platform, y: platform.y - 24
5. **Add enemies**: y: platform.y - 16, verify killability
6. **Check shielded enemies**: Verify flanking routes exist
7. **Calculate ammo cost**: Sum enemy HP, add refresh if > 6
8. **Validate moving platforms**: Ensure travel distance > 0
9. **Check shootable platforms**: Protect required ones from enemy fire
10. **Run validation checklist**: Fix any failures
