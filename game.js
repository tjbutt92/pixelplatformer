// UPDATED: Import the necessary data from our module files
import { allLevels, worlds } from './worlds.js';
import progressManager from './progress-manager.js';
import adManager from './ad-bridge.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Constants
const PIXEL_SIZE = 8;
const GRAVITY = 0.5;
const JUMP_FORCE = -9;
const MOVE_SPEED = 2.5;
const BULLET_SPEED = 12;
const MAX_FALL_SPEED = 12;

// Game state
let gameState = 'menu';
let currentLevel = 0;
let currentWorldIndex = 0;
let bullets = [];
let enemyBullets = [];
let enemies = [];
let platforms = [];
let exit = {};
let refreshPixels = [];
let explosions = [];
const camera = { x: 0, y: 0 };
let levelWidth = 400;  // Default to canvas size
let levelHeight = 600; // Default to canvas size

// Input buffering for better jump-shoot mechanics
let jumpBuffer = 0;
let shootBuffer = 0;
const BUFFER_TIME = 8;
let coyoteTime = 0;
const COYOTE_TIME = 6;

// Progress tracking - loaded asynchronously from Capacitor Preferences
let completedLevels = [];

// Player object
const player = {
    x: 50, y: 500, vx: 0, vy: 0,
    pixels: [
        [1, 1, 1],
        [1, 1, 1],
        [1, 1, 1]
    ],
    pixelCount: 9,
    onGround: false,
    width: 24,
    height: 24,
    facingRight: true,
    jumpsUsed: 0,
    maxJumps: 2,
    lastJump: false,
    lastShoot: false,
    hitFlash: 0
};

const input = {
    left: false, right: false, jump: false, shoot: false
};

// UI elements
const pixelCountUI = document.getElementById('pixelCount');
const levelUI = document.getElementById('level');
const enemyCountUI = document.getElementById('enemyCount');
const startLevelBtn = document.getElementById('startLevelBtn');
const levelMessage = document.getElementById('levelMessage');
const continueMessage = document.getElementById('continueMessage');
const levelSelectBtn = document.getElementById('levelSelectBtn');
const levelSelector = document.getElementById('levelSelector');
const levelGrid = document.getElementById('levelGrid');
const backToMenuBtn = document.getElementById('backToMenuBtn');
const worldSelector = document.getElementById('worldSelector');
const worldTitle = document.getElementById('worldTitle');
const aboutBtn = document.getElementById('aboutBtn');
const aboutOverlay = document.getElementById('aboutOverlay');
const closeAboutBtn = document.getElementById('closeAboutBtn');
const privacyPolicyBtn = document.getElementById('privacyPolicyBtn');
const contactSupportBtn = document.getElementById('contactSupportBtn');

// Privacy Policy URL - Replace with actual URL before publishing
const PRIVACY_POLICY_URL = 'https://pixelplatformer.co.uk/privacy';

// Support email - Replace with actual email before publishing
const SUPPORT_EMAIL = 'support@pixelplatformer.example.com';

function initLevel(levelIndex) {
    const levelData = allLevels[levelIndex];
    
    // Set level dimensions (default to canvas size for backward compatibility)
    levelWidth = levelData.levelWidth || canvas.width;
    levelHeight = levelData.levelHeight || canvas.height;
    
    // Reset camera
    camera.x = 0;
    camera.y = 0;
    
    platforms = levelData.platforms.map(p => ({
        x: p.x, y: p.y,
        width: p.pixelWidth * PIXEL_SIZE,
        height: p.pixelHeight * PIXEL_SIZE,
        oneWay: p.oneWay || false,
        moving: p.moving ? { ...p.moving } : null,
        shootable: p.shootable || false,
        destroyed: false,
        deltaX:0,
        deltaY:0,
    }));
    
    enemies = levelData.enemies ? levelData.enemies.map(e => {
        let shootConfig = null;
        
        if (e.shoots === true) {
            // Default shooting configuration
            shootConfig = {
                cooldown: 100,
                range: 300,
                bulletSpeed: 5,
                requiresLineOfSight: true
            };
        } else if (typeof e.shoots === 'object') {
            // Custom shooting configuration with defaults
            shootConfig = {
                cooldown: e.shoots.cooldown || 100,
                range: e.shoots.range || 300,
                bulletSpeed: e.shoots.bulletSpeed || 5,
                requiresLineOfSight: e.shoots.requiresLineOfSight !== undefined ? e.shoots.requiresLineOfSight : true
            };
        }
        
        return {
            ...e,
            direction: e.direction || 1,
            maxHealth: e.health || 1,
            shoots: shootConfig,
            shootTimer: shootConfig ? shootConfig.cooldown : 0,
            chargeTime: 0
        };
    }) : [];

    if (levelData.exit) {
        exit = { ...levelData.exit, active: false };
    } else {
        exit = { x: 350, y: 556, width: 20, height: 20, active: false };
    }

    // Handle both single refreshPixel and array refreshPixels
    const pixelData = levelData.refreshPixels || (levelData.refreshPixel ? [levelData.refreshPixel] : []);
    refreshPixels = pixelData.map(rp => ({
        x: rp.x,
        y: rp.y,
        width: PIXEL_SIZE,
        height: PIXEL_SIZE,
        collected: false,
        onPlatform: rp.onPlatform || false
    }));

    player.x = levelData.playerStart.x;
    player.y = levelData.playerStart.y;
    player.vx = 0;
    player.vy = 0;
    player.onGround = false;
    player.pixelCount = 9;
    player.pixels = [ [1, 1, 1], [1, 1, 1], [1, 1, 1] ];
    player.jumpsUsed = 0;

    bullets = [];
    enemyBullets = [];
    explosions = [];
    
    jumpBuffer = 0;
    shootBuffer = 0;
    coyoteTime = 0;
    
    updateDOM();
}

function updateDOM() {
    pixelCountUI.textContent = player.pixelCount;
    levelUI.textContent = currentLevel + 1;
    enemyCountUI.textContent = enemies.length;
}

function saveProgress() {
    // Use progressManager for persistent storage via Capacitor Preferences
    progressManager.saveProgress(completedLevels).catch(error => {
        console.error('Failed to save progress:', error);
    });
}

/**
 * Checks if a level is the last level in its world.
 * Used to determine when to show rewarded video ads.
 * 
 * @param {number} levelIndex - The global level index
 * @returns {boolean} True if this is the last level in a world
 * 
 * **Validates: Requirements 3.2**
 */
function isLastLevelInWorld(levelIndex) {
    for (const world of worlds) {
        const worldLevels = world.levels;
        if (worldLevels.includes(levelIndex)) {
            // Check if this is the last level in this world
            const lastLevelInWorld = worldLevels[worldLevels.length - 1];
            return levelIndex === lastLevelInWorld;
        }
    }
    return false;
}

function selectWorld(worldIndex) {
    currentWorldIndex = worldIndex;
    updateLevelSelectorUI();
}

function updateLevelSelectorUI() {
    worldSelector.innerHTML = '';
    worlds.forEach((world, index) => {
        const btn = document.createElement('button');
        btn.textContent = `World ${index + 1}`;
        btn.className = 'control-btn world-btn';
        btn.style.setProperty('--world-color', world.color);
        if (index === currentWorldIndex) {
            btn.classList.add('active');
        }
        btn.addEventListener('click', () => selectWorld(index));
        worldSelector.appendChild(btn);
    });
    
    worldTitle.textContent = worlds[currentWorldIndex].name;
    worldTitle.style.color = worlds[currentWorldIndex].color;

    levelGrid.innerHTML = '';
    const worldLevels = worlds[currentWorldIndex].levels;

    worldLevels.forEach((levelIndex, localIndex) => {
        const btn = document.createElement('button');
        btn.className = 'control-btn level-btn';
        
        const isCompleted = completedLevels.includes(levelIndex);
        const isUnlocked = levelIndex === 0 || completedLevels.includes(levelIndex - 1);
        const isCurrent = levelIndex === currentLevel;
        
        if (isCompleted) {
            btn.classList.add('completed');
        } else if (!isUnlocked) {
            btn.classList.add('locked');
        }
        
        if (isCurrent) {
            btn.classList.add('current');
        }
        
        btn.innerHTML = `
            <div class="level-number">${levelIndex + 1}</div>
            <div class="level-name">Level ${levelIndex + 1}</div>
        `;
        
        if (isUnlocked) {
            btn.addEventListener('click', () => selectLevel(levelIndex));
        }
        
        levelGrid.appendChild(btn);
    });
}

function selectLevel(levelIndex) {
    currentLevel = levelIndex;
    initLevel(currentLevel);
    showMenu();
}

function showLevelSelector() {
    gameState = 'levelSelect';
    document.querySelector('.start-message').style.display = 'none';
    
    // Find which world contains the current level
    let foundWorldIndex = 0;
    for (let i = 0; i < worlds.length; i++) {
        if (worlds[i].levels.includes(currentLevel)) {
            foundWorldIndex = i;
            break;
        }
    }
    currentWorldIndex = foundWorldIndex;
    
    levelSelector.classList.add('active');
    updateLevelSelectorUI();
}

function showMenu() {
    gameState = 'menu';
    document.body.className = '';
    const startMessageDiv = document.querySelector('.start-message');
    
    levelMessage.textContent = `Level ${currentLevel + 1}: Your pixels are your life AND your ammo!`;
    startLevelBtn.style.display = 'block';
    continueMessage.style.display = 'none';

    startMessageDiv.style.display = 'block';
    levelSelector.classList.remove('active');
    aboutOverlay.classList.remove('active');
}

/**
 * Shows the about/settings overlay.
 * Provides access to privacy policy and contact support.
 * 
 * **Validates: Requirements 10.1, 10.4**
 */
function showAboutOverlay() {
    aboutOverlay.classList.add('active');
    document.querySelector('.start-message').style.display = 'none';
    levelSelector.classList.remove('active');
}

/**
 * Hides the about/settings overlay and returns to menu.
 */
function hideAboutOverlay() {
    aboutOverlay.classList.remove('active');
    if (gameState === 'menu' || gameState === 'ready') {
        document.querySelector('.start-message').style.display = 'block';
    }
}

/**
 * Opens an external URL in the system browser.
 * Uses window.open with '_system' target for Capacitor compatibility.
 * 
 * @param {string} url - The URL to open
 * 
 * **Validates: Requirements 10.1, 10.4**
 */
function openExternalUrl(url) {
    // Use '_system' to open in external browser on mobile devices
    // Falls back to '_blank' behavior on web
    window.open(url, '_system');
}

/**
 * Opens the privacy policy in an external browser.
 * 
 * **Validates: Requirements 10.1, 10.4**
 */
function openPrivacyPolicy() {
    openExternalUrl(PRIVACY_POLICY_URL);
}

/**
 * Opens the email client with pre-filled support email.
 * Includes app name and device information for troubleshooting.
 * 
 * **Validates: Requirements 11.1, 11.3**
 */
function openContactSupport() {
    // Gather device information for troubleshooting
    const deviceInfo = getDeviceInfo();
    
    // Create email subject and body
    const subject = encodeURIComponent('Pixel Platformer Support Request');
    const body = encodeURIComponent(
        `\n\n---\nDevice Information:\n${deviceInfo}`
    );
    
    // Create mailto URL
    const mailtoUrl = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoUrl;
}

/**
 * Gathers device information for support emails.
 * 
 * @returns {string} Device information string
 */
function getDeviceInfo() {
    const info = [];
    
    info.push(`App: Pixel Platformer v1.0.0`);
    info.push(`Platform: ${navigator.platform || 'Unknown'}`);
    info.push(`User Agent: ${navigator.userAgent || 'Unknown'}`);
    info.push(`Screen: ${window.screen.width}x${window.screen.height}`);
    info.push(`Viewport: ${window.innerWidth}x${window.innerHeight}`);
    
    return info.join('\n');
}

/**
 * Shows the ready screen after level completion.
 * Handles ad display logic:
 * - Shows rewarded video on world completion
 * - Shows interstitial every 3 levels with 1-second delay
 * - Blocks input until ad flow completes
 * 
 * @param {boolean} worldCompleted - Whether a world was just completed
 * 
 * **Validates: Requirements 3.2, 3.3, 3.5, 3.6, 3.11**
 */
async function showReadyScreen(worldCompleted = false, completedLevelNumber = null) {
    document.body.className = '';
    const startMessageDiv = document.querySelector('.start-message');

    // Use passed level number or calculate from current
    const displayLevelNumber = completedLevelNumber || currentLevel;

    levelMessage.textContent = `LEVEL ${displayLevelNumber} COMPLETE!`;
    startLevelBtn.style.display = 'none';

    const nextLevelNumber = currentLevel + 1;

    continueMessage.textContent = `Get ready for Level ${nextLevelNumber}! Press any input to continue...`;
    continueMessage.style.display = 'block';

    startMessageDiv.style.display = 'block';
    levelSelector.classList.remove('active');

    // Allow input now - ad already shown before level loaded
    gameState = 'ready';
}

async function handleLevelComplete(worldCompleted) {
    // Block input immediately when player reaches exit
    gameState = 'ad-pending';

    // Record screen transition for ad delay enforcement
    adManager.recordScreenTransition();

    // Increment level completion count for ad frequency tracking
    adManager.incrementLevelCompletion();

    const completedLevelNumber = currentLevel + 1;

    // Show interstitial ad FIRST (before loading next level)
    if (worldCompleted && adManager.shouldShowRewardedVideo(true)) {
        await adManager.showRewarded();
    } else if (adManager.shouldShowInterstitial()) {
        await adManager.showInterstitial();
    }

    // Now load the next level after ad completes
    currentLevel++;
    if (currentLevel < allLevels.length) {
        initLevel(currentLevel);
        showReadyScreen(worldCompleted, completedLevelNumber);
    } else {
        showMenu();
    }
}



function removePixel() {
    if (player.pixelCount <= 0) return;
    player.pixelCount--;
    player.hitFlash = 15;
    const positions = [
        [0,0], [0,2], [2,0], [2,2], [0,1], [1,0], [1,2], [2,1], [1,1]
    ];
    for (let [row, col] of positions) {
        if (player.pixels[row] && player.pixels[row][col]) {
            player.pixels[row][col] = 0;
            return;
        }
    }
}

function createExplosion(x, y) {
    const particles = [];
    const particleCount = 8 + Math.floor(Math.random() * 4);
    
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8,
            life: 1.0,
            decay: 0.02 + Math.random() * 0.03,
            size: 2 + Math.random() * 3,
            color: Math.random() > 0.5 ? '#ff6600' : '#ffaa00'
        });
    }
    
    explosions.push({ particles: particles });
}

function updateExplosions() {
    explosions = explosions.filter(explosion => {
        explosion.particles = explosion.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.2;
            particle.vx *= 0.98;
            particle.life -= particle.decay;
            return particle.life > 0;
        });
        return explosion.particles.length > 0;
    });
}

function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

function hasLineOfSight(enemy, target) {
    const enemyCenterX = enemy.x + enemy.width / 2;
    const enemyCenterY = enemy.y + enemy.height / 2;
    const targetCenterX = target.x + target.width / 2;
    const targetCenterY = target.y + target.height / 2;
    
    // Check if any platform blocks the line of sight
    for (let platform of platforms) {
        if (platform.destroyed) continue;
        
        // Simple line-rectangle intersection check
        if (lineIntersectsRect(
            enemyCenterX, enemyCenterY,
            targetCenterX, targetCenterY,
            platform.x, platform.y,
            platform.x + platform.width,
            platform.y + platform.height
        )) {
            return false;
        }
    }
    return true;
}

function lineIntersectsRect(x1, y1, x2, y2, left, top, right, bottom) {
    // Check if line segment intersects with rectangle
    // Using line-line intersection for each edge of the rectangle
    
    function ccw(ax, ay, bx, by, cx, cy) {
        return (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
    }
    
    function intersect(ax, ay, bx, by, cx, cy, dx, dy) {
        return ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy) &&
               ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy);
    }
    
    // Check all four edges of the rectangle
    if (intersect(x1, y1, x2, y2, left, top, right, top)) return true;      // Top edge
    if (intersect(x1, y1, x2, y2, right, top, right, bottom)) return true;   // Right edge
    if (intersect(x1, y1, x2, y2, left, bottom, right, bottom)) return true; // Bottom edge
    if (intersect(x1, y1, x2, y2, left, top, left, bottom)) return true;     // Left edge
    
    return false;
}

function updatePlayer() {
    if (gameState !== 'playing') return;

    if (player.hitFlash > 0) {
        player.hitFlash--;
    }

    if (input.jump && !player.lastJump) jumpBuffer = BUFFER_TIME;
    if (input.shoot && !player.lastShoot) shootBuffer = BUFFER_TIME;
    
    if (jumpBuffer > 0) jumpBuffer--;
    if (shootBuffer > 0) shootBuffer--;
    if (coyoteTime > 0) coyoteTime--;

    platforms.forEach(platform => {
        if (platform.destroyed) return;
        
        if (platform.moving) {
            const oldX = platform.x;
            const oldY = platform.y;
            platform.deltaX = 0;
            platform.deltaY = 0;

            if (platform.moving.minX !== undefined && platform.moving.maxX !== undefined) {
                platform.x += platform.moving.speed * platform.moving.direction;
                
                if (platform.x <= platform.moving.minX) {
                    platform.x = platform.moving.minX;
                    platform.moving.direction = 1;
                } else if (platform.x + platform.width >= platform.moving.maxX) {
                    platform.x = platform.moving.maxX - platform.width;
                    platform.moving.direction = -1;
                }
                platform.deltaX = platform.x - oldX;
            }
            else if (platform.moving.minY !== undefined && platform.moving.maxY !== undefined) {
                platform.y += platform.moving.speed * platform.moving.direction;

                if (platform.y <= platform.moving.minY) {
                    platform.y = platform.moving.minY;
                    platform.moving.direction = 1;
                } else if (platform.y >= platform.moving.maxY) {
                    platform.y = platform.moving.maxY;
                    platform.moving.direction = -1;
                }
                platform.deltaY = platform.y - oldY;
            }
        }
    });

    if (input.left) {
        player.vx = -MOVE_SPEED;
        player.facingRight = false;
    } else if (input.right) {
        player.vx = MOVE_SPEED;
        player.facingRight = true;
    } else {
        player.vx *= 0.8;
    }

    const canJump = (player.onGround || coyoteTime > 0) ? 
        player.jumpsUsed < 1 : player.jumpsUsed < player.maxJumps;
    
    if (jumpBuffer > 0 && !player.lastJump && canJump) {
        player.vy = JUMP_FORCE;
        if (player.onGround || coyoteTime > 0) {
            player.jumpsUsed = 1;
        } else {
            player.jumpsUsed++;
        }
        player.onGround = false;
        coyoteTime = 0;
        player.lastJump = true;
        jumpBuffer = 0;
    } else if (!input.jump) {
        player.lastJump = false;
    }

    if (shootBuffer > 0 && !player.lastShoot && player.pixelCount > 0) {
        removePixel();
        
        const bulletStartX = player.facingRight ? 
            player.x + player.width + 4 : player.x - 8;
        const bulletStartY = player.y + player.height / 2 - 2;
        
        const inheritedVelocity = player.vx * 0.3;
        const bulletVx = player.facingRight ? 
            BULLET_SPEED + inheritedVelocity : -BULLET_SPEED + inheritedVelocity;
        
        bullets.push({
            x: bulletStartX, 
            y: bulletStartY,
            vx: bulletVx, 
            vy: 0,
            size: 4, 
            width: 4, 
            height: 4,
            trail: []
        });
        
        player.lastShoot = true;
        shootBuffer = 0;
    } else if (!input.shoot) {
        player.lastShoot = false;
    }

    player.vy += GRAVITY;
    
    if (player.vy > MAX_FALL_SPEED) {
        player.vy = MAX_FALL_SPEED;
    }
    
    const maxStep = 8;
    const stepsX = Math.ceil(Math.abs(player.vx) / maxStep);
    const stepsY = Math.ceil(Math.abs(player.vy) / maxStep);
    const steps = Math.max(stepsX, stepsY, 1);
    
    const stepVx = player.vx / steps;
    const stepVy = player.vy / steps;
    
    const wasOnGround = player.onGround;
    
    for (let step = 0; step < steps; step++) {
        player.x += stepVx;
        player.y += stepVy;

        if (player.x < 0) {
            player.x = 0;
            player.vx = 0;
        }
        if (player.x + player.width > levelWidth) {
            player.x = levelWidth - player.width;
            player.vx = 0;
        }

        player.onGround = false;

        platforms.forEach(platform => {
        if (platform.destroyed) return;
        
        if (checkCollision(player, platform)) {
            const overlapTop = (player.y + player.height) - platform.y;
            const overlapBottom = (platform.y + platform.height) - player.y;
            const overlapLeft = (player.x + player.width) - platform.x;
            const overlapRight = (platform.x + platform.width) - player.x;

            if (platform.oneWay) {
                const playerBottom = player.y + player.height;
                const playerWasAbove = playerBottom - player.vy <= platform.y;
                
                if (playerWasAbove && player.vy >= 0 && overlapTop < 12) {
                    player.y = platform.y - player.height;
                    player.vy = 0;
                    player.onGround = true;
                    player.jumpsUsed = 0;
                    
                    if (platform.moving && platform.deltaX) {
                        player.x += platform.deltaX;
                    }
                }
                return;
            }

            const prevPlayerY = player.y - player.vy;
            const prevPlayerX = player.x - player.vx;
            const prevPlayerBottom = prevPlayerY + player.height;
            const prevPlayerRight = prevPlayerX + player.width;

            const wasAbove = prevPlayerBottom <= platform.y + 2;
            const wasBelow = prevPlayerY >= platform.y + platform.height - 2;
            const wasLeft = prevPlayerRight <= platform.x + 2;
            const wasRight = prevPlayerX >= platform.x + platform.width - 2;

            if (wasAbove && player.vy >= 0 && overlapTop < overlapBottom) {
                player.y = platform.y - player.height;
                player.vy = 0;
                player.onGround = true;
                player.jumpsUsed = 0;
                
                if (platform.moving && platform.deltaX) {
                    player.x += platform.deltaX;
                }
            }
            else if (wasBelow && player.vy < 0 && overlapBottom < overlapTop) {
                player.y = platform.y + platform.height;
                player.vy = 0;
            }
            else if (wasLeft && player.vx > 0) {
                player.x = platform.x - player.width;
                player.vx = 0;
            }
            else if (wasRight && player.vx < 0) {
                player.x = platform.x + platform.width;
                player.vx = 0;
            }
        }
    });
    
        if (player.onGround && !wasOnGround) {
            break;
        }
    }

    if (!player.onGround && wasOnGround) {
        coyoteTime = COYOTE_TIME;
    }

    if (player.hitFlash <= 0) {
        enemies.forEach(enemy => {
            if (checkCollision(player, enemy)) {
                removePixel();
                
                Object.keys(input).forEach(key => input[key] = false);
                Object.keys(touches).forEach(key => touches[key] = false);
                Object.keys(keys).forEach(key => keys[key] = false);
                
                jumpBuffer = 0;
                shootBuffer = 0;
                
                let pushDirection;
                if (Math.abs(player.vx) > 0.1) {
                    pushDirection = player.vx > 0 ? -1 : 1;
                } else {
                    pushDirection = player.x < enemy.x ? -1 : 1;
                }
                
                player.vx = pushDirection * 8;
                player.vy = -5;
                
                player.hitFlash = 45;
            }
        });
    }

    refreshPixels.forEach(rp => {
        if (!rp.collected && checkCollision(player, rp)) {
            rp.collected = true;
            player.pixelCount = 9;
            player.pixels = [ [1, 1, 1], [1, 1, 1], [1, 1, 1] ];
        }
    });
    
    if (player.pixelCount <= 0 || player.y > levelHeight + 50) {
        console.log('Player died - pixelCount:', player.pixelCount, 'y:', player.y, 'levelHeight:', levelHeight);
        initLevel(currentLevel); 
        showMenu();
        return; 
    }
    
    exit.active = enemies.length === 0;
    if (checkCollision(player, exit) && enemies.length === 0) {
        const completedLevelIndex = currentLevel;
        
        // Check if this level completion completes a world
        const worldCompleted = isLastLevelInWorld(completedLevelIndex);
        
        if (!completedLevels.includes(currentLevel)) {
            completedLevels.push(currentLevel);
            // Use progressManager.markLevelComplete() for immediate save
            progressManager.markLevelComplete(currentLevel).catch(error => {
                console.error('Failed to mark level complete:', error);
            });
        }

        // Show interstitial ad FIRST before loading next level
        handleLevelComplete(worldCompleted);
    }
    
    // Update camera to follow player (both X and Y)
    camera.x = player.x + player.width / 2 - canvas.width / 2;
    camera.y = player.y + player.height / 2 - canvas.height / 2;
    
    // Clamp camera to level bounds
    camera.x = Math.max(0, Math.min(camera.x, levelWidth - canvas.width));
    camera.y = Math.max(0, Math.min(camera.y, levelHeight - canvas.height));
}

function updateBullets() {
    bullets = bullets.filter(bullet => {
        const oldX = bullet.x;
        const oldY = bullet.y;
        
        bullet.trail.push({ x: bullet.x, y: bullet.y });
        
        if (bullet.trail.length > 5) {
            bullet.trail.shift();
        }
        
        bullet.x += bullet.vx;
        
        // Cull bullets that are far outside the level bounds
        if (bullet.x < -50 || bullet.x > levelWidth + 50) return false;

        // Check collision with platforms using swept collision
        for (let i = 0; i < platforms.length; i++) {
            let platform = platforms[i];
            if (platform.destroyed) continue;
            
            // Check if bullet's path from oldX to bullet.x intersects with platform
            const bulletCrossed = lineIntersectsRect(
                oldX, oldY, bullet.x, bullet.y,
                platform.x, platform.y,
                platform.x + platform.width,
                platform.y + platform.height
            );
            
            if (checkCollision(bullet, platform) || bulletCrossed) {
                createExplosion(bullet.x, bullet.y);
                
                if (platform.shootable) {
                    platform.destroyed = true;
                    createExplosion(platform.x + platform.width/2, platform.y + platform.height/2);
                }
                
                return false;
            }
        }

        for (let i = enemies.length - 1; i >= 0; i--) {
            let enemy = enemies[i];
            
            // Check if bullet's path from oldX to bullet.x intersects with enemy (swept collision)
            const bulletCrossedEnemy = lineIntersectsRect(
                oldX, oldY, bullet.x, bullet.y,
                enemy.x, enemy.y,
                enemy.x + enemy.width,
                enemy.y + enemy.height
            );
            
            if (checkCollision(bullet, enemy) || bulletCrossedEnemy) {
                
                if (enemy.shield) {
                    const bulletFromLeft = bullet.vx > 0;
                    const bulletFromRight = bullet.vx < 0;
                    
                    if ((enemy.shield === 'left' && bulletFromLeft) || 
                        (enemy.shield === 'right' && bulletFromRight)) {
                        
                        createExplosion(bullet.x, bullet.y);
                        return false;
                    }
                }
                
                createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2);
                
                if (enemy.health && enemy.health > 1) {
                    enemy.health--;
                } else {
                    enemies.splice(i, 1);
                }
                return false;
            }
        }
        return true;
    });
}

function updateEnemyBullets() {
    enemyBullets = enemyBullets.filter(bullet => {
        const oldX = bullet.x;
        const oldY = bullet.y;
        
        bullet.trail.push({ x: bullet.x, y: bullet.y });
        
        if (bullet.trail.length > 4) {
            bullet.trail.shift();
        }
        
        bullet.x += bullet.vx;
        bullet.y += bullet.vy;
        
        // Cull bullets that are far outside the level bounds
        if (bullet.x < -50 || bullet.x > levelWidth + 50 || 
            bullet.y < -50 || bullet.y > levelHeight + 50) {
            return false;
        }

        // Check collision with platforms using swept collision
        for (let platform of platforms) {
            if (platform.destroyed) continue;
            
            // Check if bullet's path intersects with platform
            const bulletCrossed = lineIntersectsRect(
                oldX, oldY, bullet.x, bullet.y,
                platform.x, platform.y,
                platform.x + platform.width,
                platform.y + platform.height
            );
            
            if (checkCollision(bullet, platform) || bulletCrossed) {
                createExplosion(bullet.x, bullet.y);
                
                // If platform is shootable, destroy it
                if (platform.shootable) {
                    platform.destroyed = true;
                    createExplosion(platform.x + platform.width/2, platform.y + platform.height/2);
                }
                
                return false;
            }
        }

        // Check collision with player
        if (player.hitFlash <= 0 && checkCollision(bullet, player)) {
            removePixel();
            createExplosion(bullet.x, bullet.y);
            
            // Knockback
            const pushX = bullet.vx > 0 ? 1 : -1;
            player.vx = pushX * 6;
            player.vy = -4;
            player.hitFlash = 45;
            
            return false;
        }
        
        return true;
    });
}

function updateEnemies() {
    enemies.forEach(enemy => {
        if (enemy.onPlatform) {
            platforms.forEach(platform => {
                const isOnThisPlatform =
                    enemy.x + enemy.width > platform.x &&
                    enemy.x < platform.x + platform.width &&
                    Math.abs((enemy.y + enemy.height) - platform.y) < 5;

                if (isOnThisPlatform && platform.moving) {
                    enemy.x += platform.deltaX;
                    enemy.y += platform.deltaY;

                    if (enemy.moving) {
                        enemy.moving.minX += platform.deltaX;
                        enemy.moving.maxX += platform.deltaX;
                    }
                }
            });
        }

        if (enemy.moving) {
            if (enemy.moving.minX !== undefined && enemy.moving.maxX !== undefined) {
                enemy.x += enemy.moving.speed * enemy.direction;

                if (enemy.x >= enemy.moving.maxX - enemy.width) {
                    enemy.x = enemy.moving.maxX - enemy.width;
                    enemy.direction = -1;
                } else if (enemy.x <= enemy.moving.minX) {
                    enemy.x = enemy.moving.minX;
                    enemy.direction = 1;
                }
            }
            else if (enemy.moving.minY !== undefined && enemy.moving.maxY !== undefined) {
                enemy.y += enemy.moving.speed * enemy.direction;

                if (enemy.y >= enemy.moving.maxY - enemy.height) {
                    enemy.y = enemy.moving.maxY - enemy.height;
                    enemy.direction = -1;
                } else if (enemy.y <= enemy.moving.minY) {
                    enemy.y = enemy.moving.minY;
                    enemy.direction = 1;
                }
            }
        }
    });
}

function updateEnemyShooting() {
    if (gameState !== 'playing') return;
    
    enemies.forEach(enemy => {
        if (!enemy.shoots) return;
        
        // Update charge time for visual effect
        if (enemy.chargeTime > 0) {
            enemy.chargeTime--;
            
            // Fire when charge completes
            if (enemy.chargeTime === 0) {
                const enemyCenterX = enemy.x + enemy.width / 2;
                const enemyCenterY = enemy.y + enemy.height / 2;
                const playerCenterX = player.x + player.width / 2;
                const playerCenterY = player.y + player.height / 2;
                
                const dx = playerCenterX - enemyCenterX;
                const dy = playerCenterY - enemyCenterY;
                
                const angle = Math.atan2(dy, dx);
                const bulletVx = Math.cos(angle) * enemy.shoots.bulletSpeed;
                const bulletVy = Math.sin(angle) * enemy.shoots.bulletSpeed;
                
                enemyBullets.push({
                    x: enemyCenterX - 3,
                    y: enemyCenterY - 3,
                    vx: bulletVx,
                    vy: bulletVy,
                    width: 6,
                    height: 6,
                    trail: []
                });
                
                // Reset cooldown timer
                enemy.shootTimer = enemy.shoots.cooldown;
            }
            return; // Skip the rest while charging
        }
        
        // Update shoot timer
        if (enemy.shootTimer > 0) {
            enemy.shootTimer--;
        }
        
        // Check if ready to shoot
        if (enemy.shootTimer <= 0) {
            const enemyCenterX = enemy.x + enemy.width / 2;
            const enemyCenterY = enemy.y + enemy.height / 2;
            const playerCenterX = player.x + player.width / 2;
            const playerCenterY = player.y + player.height / 2;
            
            const dx = playerCenterX - enemyCenterX;
            const dy = playerCenterY - enemyCenterY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // Check if player is in range and roughly on same plane
            const inRange = distance <= enemy.shoots.range;
            const onSamePlane = Math.abs(dy) <= 80;
            
            if (inRange && onSamePlane) {
                // Check line of sight if required
                const canSee = !enemy.shoots.requiresLineOfSight || hasLineOfSight(enemy, player);
                
                if (canSee) {
                    // Start charging
                    enemy.chargeTime = 20;
                }
            }
        }
    });
}

function updateRefreshPixels() {
    refreshPixels.forEach(rp => {
        if (!rp.collected && rp.onPlatform) {
            platforms.forEach(platform => {
                const isOnThisPlatform =
                    rp.x + rp.width > platform.x &&
                    rp.x < platform.x + platform.width &&
                    Math.abs((rp.y + rp.height) - platform.y) < 5;

                if (isOnThisPlatform && platform.moving) {
                    rp.x += platform.deltaX;
                    rp.y += platform.deltaY;
                }
            });
        }
    });
}

function render() {
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Apply camera offset for all game objects
    ctx.save();
    ctx.translate(-camera.x, -camera.y);

    platforms.forEach(platform => {
        if (platform.destroyed) return;
        
        if (platform.shootable) {
            ctx.fillStyle = '#886644';
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            ctx.fillStyle = '#aa8866';
            for (let i = 0; i < platform.width; i += 8) {
                ctx.fillRect(platform.x + i, platform.y, 4, platform.height);
            }
        } else if (platform.oneWay) {
            ctx.fillStyle = '#cccccc';
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            ctx.fillStyle = '#aaaaaa';
            ctx.fillRect(platform.x, platform.y, platform.width, PIXEL_SIZE);
        } else {
            ctx.fillStyle = '#aaaaaa';
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        }
    });

    refreshPixels.forEach(rp => {
        if (!rp.collected) {
            ctx.fillStyle = '#ffff00';
            ctx.fillRect(rp.x, rp.y, rp.width, rp.height);
            
            const pulse = Math.sin(Date.now() * 0.005) * 0.3 + 0.7;
            ctx.globalAlpha = pulse;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(rp.x + 2, rp.y + 2, rp.width - 4, rp.height - 4);
            ctx.globalAlpha = 1.0;
        }
    });
    
    let playerColor = '#00ff00';
    if (player.hitFlash > 0) {
        playerColor = (player.hitFlash % 10 < 5) ? '#ff4444' : '#00ff00';
    }
    
    ctx.fillStyle = playerColor;
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            if (player.pixels[row] && player.pixels[row][col]) {
                const pixelX = player.x + col * PIXEL_SIZE;
                const pixelY = player.y + row * PIXEL_SIZE;
                ctx.fillRect(pixelX, pixelY, PIXEL_SIZE, PIXEL_SIZE);
            }
        }
    }

    if (player.pixelCount > 0) {
        ctx.fillStyle = '#ffffff';
        const eyeX = player.facingRight ? player.x + 16 + 2 : player.x + 4;
        ctx.fillRect(eyeX, player.y + 4, 2, 2);
        ctx.fillRect(eyeX, player.y + 12, 2, 2);
    }

    enemies.forEach(enemy => {
        if (enemy.chargeTime > 0 && enemy.chargeTime % 6 < 3) {
            ctx.fillStyle = '#ffaa00';
        } else {
            ctx.fillStyle = '#ff0000';
        }
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
        
        if (enemy.health > 1) {
            ctx.fillStyle = 'black';
            ctx.fillRect(
                enemy.x + enemy.width / 4, 
                enemy.y + enemy.height / 4, 
                enemy.width / 2, 
                enemy.height / 2
            );
        }

        if (enemy.shield) {
            ctx.fillStyle = '#888888';
            const shieldWidth = 3;
            if (enemy.shield === 'left') {
                ctx.fillRect(enemy.x - shieldWidth, enemy.y - 1, shieldWidth, enemy.height + 2);
            } else if (enemy.shield === 'right') {
                ctx.fillRect(enemy.x + enemy.width, enemy.y - 1, shieldWidth, enemy.height + 2);
            }
        }
        
        if (enemy.shoots && enemy.chargeTime > 0) {
            ctx.fillStyle = '#ffff00';
            ctx.fillRect(enemy.x + enemy.width/2 - 1, enemy.y - 4, 2, 2);
        }
    });

    ctx.fillStyle = exit.active ? '#00ffff' : '#004444';
    ctx.fillRect(exit.x, exit.y, exit.width, exit.height);
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px Visitor, monospace';
    ctx.fillText('EXIT', exit.x, exit.y - 8);

    bullets.forEach(bullet => {
        bullet.trail.forEach((trailPoint, index) => {
            const alpha = (index + 1) / bullet.trail.length;
            ctx.globalAlpha = alpha * 0.3;
            ctx.fillStyle = '#ffff00';
            const trailSize = bullet.size * alpha * 0.7;
            ctx.fillRect(trailPoint.x + (bullet.size - trailSize) / 2, 
                         trailPoint.y + (bullet.size - trailSize) / 2, 
                         trailSize, trailSize);
        });
        
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(bullet.x, bullet.y, bullet.size, bullet.size);
    });

    enemyBullets.forEach(bullet => {
        bullet.trail.forEach((trailPoint, index) => {
            const alpha = (index + 1) / bullet.trail.length;
            ctx.globalAlpha = alpha * 0.3;
            ctx.fillStyle = '#ff4400';
            const trailSize = 6 * alpha * 0.7;
            ctx.fillRect(trailPoint.x + (6 - trailSize) / 2, 
                         trailPoint.y + (6 - trailSize) / 2, 
                         trailSize, trailSize);
        });
        
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = '#ff4400';
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    });
    ctx.globalAlpha = 1.0;

    explosions.forEach(explosion => {
        explosion.particles.forEach(particle => {
            ctx.globalAlpha = particle.life;
            ctx.fillStyle = particle.color;
            ctx.fillRect(particle.x - particle.size/2, particle.y - particle.size/2, particle.size, particle.size);
        });
    });
    ctx.globalAlpha = 1.0;
    
    // Restore context (remove camera offset)
    ctx.restore();
}

const keys = {};
const touches = {};

function gameLoop() {
    input.left = keys['KeyA'] || keys['ArrowLeft'] || touches['left'];
    input.right = keys['KeyD'] || keys['ArrowRight'] || touches['right'];
    input.jump = keys['KeyW'] || keys['KeyJ'] || keys['ArrowUp'] || keys['Space'] || touches['jump'];
    input.shoot = keys['KeyX'] || touches['shoot'];

    if (gameState === 'ready') {
        const anyInput = Object.values(keys).some(k => k) || Object.values(touches).some(t => t);
        
        if (anyInput) {
            gameState = 'playing';
            document.body.className = 'game-active';
            document.querySelector('.start-message').style.display = 'none';
            
            Object.keys(input).forEach(key => input[key] = false);
            Object.keys(keys).forEach(key => keys[key] = false);
            Object.keys(touches).forEach(key => touches[key] = false);
        }
    }

    if (gameState === 'playing' || gameState === 'ready') {
        updatePlayer();
        updateRefreshPixels();
        
        if (gameState === 'playing') {
            updateBullets();
            updateEnemies();
            updateEnemyShooting();
            updateEnemyBullets();
            updateExplosions();
        }
    }
    
    updateDOM();
    render();
    requestAnimationFrame(gameLoop);
}

function setupMobileControls() {
    const buttons = {
        leftBtn: 'left', rightBtn: 'right',
        jumpBtn: 'jump', shootBtn: 'shoot'
    };
    
    for (const [id, action] of Object.entries(buttons)) {
        const btn = document.getElementById(id);
        const touchHandler = (isPressed) => (e) => {
            e.preventDefault();
            btn.classList.toggle('pressed', isPressed);
            touches[action] = isPressed;
        };
        btn.addEventListener('touchstart', touchHandler(true));
        btn.addEventListener('touchend', touchHandler(false));
        btn.addEventListener('touchcancel', touchHandler(false));
        btn.addEventListener('mousedown', touchHandler(true));
        btn.addEventListener('mouseup', touchHandler(false));
        btn.addEventListener('mouseleave', touchHandler(false));
    }
}

document.addEventListener('keydown', e => keys[e.code] = true);
document.addEventListener('keyup', e => keys[e.code] = false);

startLevelBtn.addEventListener('click', () => {
    console.log('START LEVEL clicked, current gameState:', gameState);
    
    Object.keys(input).forEach(key => input[key] = false);
    Object.keys(keys).forEach(key => keys[key] = false);
    Object.keys(touches).forEach(key => touches[key] = false);
    
    gameState = 'playing';
    document.body.className = 'game-active';
    document.querySelector('.start-message').style.display = 'none';
    
    console.log('gameState now:', gameState);
});

levelSelectBtn.addEventListener('click', showLevelSelector);
backToMenuBtn.addEventListener('click', showMenu);

// About overlay event listeners
aboutBtn.addEventListener('click', showAboutOverlay);
closeAboutBtn.addEventListener('click', hideAboutOverlay);
privacyPolicyBtn.addEventListener('click', openPrivacyPolicy);
contactSupportBtn.addEventListener('click', openContactSupport);

/**
 * Ensures canvas maintains its fixed game dimensions (400x600).
 * The CSS handles scaling the container proportionally.
 * Called on init to set up pixelated rendering.
 */
function initCanvas() {
    // Keep canvas at fixed game dimensions - CSS handles display scaling
    canvas.width = 400;
    canvas.height = 600;
    
    console.log('Canvas initialized at:', canvas.width, 'x', canvas.height);
    
    // Apply pixelated rendering for crisp pixel art
    ctx.imageSmoothingEnabled = false;
}

// Async initialization function to load progress before starting the game
async function initializeGame() {
    try {
        // Set worlds configuration for progress manager
        progressManager.setWorldsConfig(worlds);
        
        // Load saved progress from Capacitor Preferences
        completedLevels = await progressManager.loadProgress();
        console.log('Loaded progress:', completedLevels.length, 'levels completed');
    } catch (error) {
        console.error('Failed to load progress, starting fresh:', error);
        completedLevels = [];
    }
    
    // Initialize AdMob for advertisements
    // Uses test mode by default during development
    try {
        await adManager.initialize({ testMode: true });
        console.log('AdMob initialized successfully');
    } catch (error) {
        console.error('Failed to initialize AdMob:', error);
        // Continue without ads - don't block game startup
    }
    
    // Initialize canvas with fixed dimensions
    initCanvas();
    
    // Initialize the first level and show menu
    initLevel(0);
    showMenu();
    
    // Show banner ad once - it stays visible always
    adManager.showBanner();
    
    setupMobileControls();
    gameLoop();
}

// Start the game with async initialization
initializeGame();