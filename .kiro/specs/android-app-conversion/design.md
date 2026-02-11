# Design Document: Android App Conversion

## Overview

This design describes the technical architecture for converting the Pixel Platformer web game into a native Android application using Capacitor. The solution wraps the existing HTML/CSS/JavaScript game in a native Android shell, integrating Google AdMob for monetization, Firebase Crashlytics for error tracking, and Google's User Messaging Platform for GDPR consent management.

The architecture follows a bridge pattern where the native Android layer communicates with the web game through Capacitor plugins and JavaScript interfaces. This approach preserves all existing game logic while adding native capabilities for ads, crash reporting, and lifecycle management.

## Architecture

```mermaid
graph TB
    subgraph "Android Native Layer"
        MA[MainActivity]
        WV[WebView]
        AM[AdMob SDK]
        FC[Firebase Crashlytics]
        UMP[User Messaging Platform]
    end
    
    subgraph "Capacitor Bridge"
        CP[Capacitor Core]
        AP[AdMob Plugin]
        SP[Splash Screen Plugin]
        PP[Preferences Plugin]
    end
    
    subgraph "Web Game Layer"
        HTML[index.html]
        GJS[game.js]
        AJS[ad-bridge.js]
        LJS[lifecycle-bridge.js]
    end
    
    MA --> WV
    WV --> CP
    CP --> AP
    CP --> SP
    CP --> PP
    AP --> AM
    MA --> FC
    MA --> UMP
    
    CP <--> HTML
    HTML --> GJS
    HTML --> AJS
    HTML --> LJS
    AJS <--> AP

```

### Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Native Wrapper | Capacitor 6.x | Bridge between web and native Android |
| Ad Integration | @capacitor-community/admob | AdMob plugin for Capacitor |
| Crash Reporting | Firebase Crashlytics | Native crash and JS error tracking |
| Consent Management | Google UMP SDK | GDPR consent collection |
| Local Storage | @capacitor/preferences | Persistent key-value storage |
| Splash Screen | @capacitor/splash-screen | Native splash screen display |

## Components and Interfaces

### 1. Ad Manager Module (ad-bridge.js)

The Ad Manager handles all advertisement logic, communicating with the native AdMob SDK through the Capacitor AdMob plugin.

```typescript
// ad-bridge.js - Advertisement management interface

interface AdConfig {
  bannerAdId: string;
  interstitialAdId: string;
  rewardedAdId: string;
  testMode: boolean;
}

interface AdManager {
  // Initialization
  initialize(config: AdConfig): Promise<void>;
  
  // Banner ads
  showBanner(): Promise<void>;
  hideBanner(): Promise<void>;
  
  // Interstitial ads
  prepareInterstitial(): Promise<void>;
  showInterstitial(): Promise<boolean>;
  
  // Rewarded video ads
  prepareRewarded(): Promise<void>;
  showRewarded(): Promise<boolean>;
  
  // Tracking
  getLevelCompletionCount(): number;
  incrementLevelCompletion(): void;
  resetLevelCompletionCount(): void;
  shouldShowInterstitial(): boolean;
  shouldShowRewardedVideo(worldCompleted: boolean): boolean;
}
```

**Ad Display Logic:**
- Interstitial ads: Show after every 3 level completions
- Rewarded video ads: Show after completing a world (all levels in that world)
- Banner ads: Show on menu/level select, hide during gameplay
- 1-second delay after screen transitions before showing interstitials

### 2. Progress Manager Module (progress-manager.js)

Handles game progress persistence using Capacitor Preferences plugin for reliable storage.

```typescript
// progress-manager.js - Progress persistence interface

interface ProgressManager {
  // Core operations
  loadProgress(): Promise<number[]>;
  saveProgress(completedLevels: number[]): Promise<void>;
  
  // Level operations
  markLevelComplete(levelIndex: number): Promise<void>;
  isLevelUnlocked(levelIndex: number): boolean;
  
  // World operations
  isWorldComplete(worldIndex: number): boolean;
  getCompletedLevelsInWorld(worldIndex: number): number[];
  
  // Session tracking
  getCurrentLevelIndex(): number;
  setCurrentLevelIndex(levelIndex: number): Promise<void>;
}
```

**Storage Keys:**
- `pixelPlatformerProgress`: JSON array of completed level indices
- `currentLevelIndex`: Last played level for resume functionality

### 3. Lifecycle Manager Module (lifecycle-bridge.js)

Manages Android app lifecycle events and back button handling.

```typescript
// lifecycle-bridge.js - App lifecycle interface

interface LifecycleManager {
  // Lifecycle hooks
  onPause(): void;
  onResume(): void;
  onBackButton(): boolean;
  
  // Game state coordination
  pauseGame(): void;
  resumeGame(): void;
  isGamePaused(): boolean;
  
  // Exit handling
  showExitConfirmation(): Promise<boolean>;
}
```

**Back Button Behavior:**
- During gameplay: Pause game, show menu
- On menu screen: Show exit confirmation dialog
- On level selector: Return to menu

### 4. Consent Manager Module (consent-manager.js)

Handles GDPR consent collection using Google's User Messaging Platform.

```typescript
// consent-manager.js - GDPR consent interface

interface ConsentManager {
  // Consent operations
  initialize(): Promise<void>;
  checkConsentStatus(): Promise<ConsentStatus>;
  requestConsentIfRequired(): Promise<ConsentStatus>;
  
  // Ad personalization
  canShowPersonalizedAds(): boolean;
}

type ConsentStatus = 'OBTAINED' | 'NOT_REQUIRED' | 'REQUIRED' | 'UNKNOWN';
```

### 5. Crash Reporter Module (Native Android)

Firebase Crashlytics integration for crash and error reporting.

```java
// CrashReporter.java - Crash reporting interface

public interface CrashReporter {
    void initialize(Context context);
    void logException(Throwable exception);
    void logMessage(String message);
    void setCustomKey(String key, String value);
    void recordJavaScriptError(String message, String source, int line);
}
```

**WebView JavaScript Error Capture:**
```java
webView.setWebChromeClient(new WebChromeClient() {
    @Override
    public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
        if (consoleMessage.messageLevel() == ConsoleMessage.MessageLevel.ERROR) {
            crashReporter.recordJavaScriptError(
                consoleMessage.message(),
                consoleMessage.sourceId(),
                consoleMessage.lineNumber()
            );
        }
        return super.onConsoleMessage(consoleMessage);
    }
});
```

## Data Models

### Ad State Model

```typescript
interface AdState {
  bannerLoaded: boolean;
  bannerVisible: boolean;
  interstitialLoaded: boolean;
  rewardedLoaded: boolean;
  levelCompletionCount: number;
  lastAdShownTimestamp: number;
}
```

### Progress State Model

```typescript
interface ProgressState {
  completedLevels: number[];
  currentLevelIndex: number;
  lastSavedTimestamp: number;
}
```

### Game State Integration

The existing game.js will be modified minimally to integrate with the new modules:

```typescript
// Integration points in game.js

// On level complete (existing showReadyScreen function)
async function onLevelComplete(levelIndex: number, worldCompleted: boolean) {
  await progressManager.markLevelComplete(levelIndex);
  adManager.incrementLevelCompletion();
  
  if (worldCompleted && adManager.shouldShowRewardedVideo(true)) {
    await adManager.showRewarded();
  } else if (adManager.shouldShowInterstitial()) {
    await new Promise(resolve => setTimeout(resolve, 1000)); // 1s delay
    await adManager.showInterstitial();
  }
}

// On game state change
function onGameStateChange(newState: string) {
  if (newState === 'playing') {
    adManager.hideBanner();
  } else {
    adManager.showBanner();
  }
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Progress Persistence Round-Trip

*For any* set of completed level indices, saving them to storage and then loading them back SHALL produce an equivalent array of level indices.

**Validates: Requirements 2.1, 2.2, 2.3**

### Property 2: Level Unlock State Consistency

*For any* set of completed levels loaded from storage, the Level Selector SHALL display exactly those levels (and all levels before them) as unlocked, and all subsequent levels as locked.

**Validates: Requirements 2.5**

### Property 3: Interstitial Ad Frequency

*For any* sequence of level completions within a session, an interstitial advertisement SHALL be triggered if and only if the completion count is a multiple of 3.

**Validates: Requirements 3.3**

### Property 4: Rewarded Video on World Completion

*For any* level completion that results in all levels of a world being completed, a rewarded video advertisement SHALL be triggered before proceeding.

**Validates: Requirements 3.2**

### Property 5: Banner Visibility State Machine

*For any* game state transition, the banner advertisement SHALL be visible if and only if the game state is 'menu' or 'levelSelect', and hidden when the game state is 'playing'.

**Validates: Requirements 3.5, 3.6**

### Property 6: Ad Display Delay Enforcement

*For any* interstitial advertisement display request, the actual display SHALL occur at least 1000 milliseconds after the most recent screen transition.

**Validates: Requirements 3.11**

### Property 7: Viewport Aspect Ratio Preservation

*For any* screen dimensions, the calculated game viewport SHALL maintain a 4:6 aspect ratio, centered within the available space with appropriate letterboxing.

**Validates: Requirements 5.1, 5.2**

### Property 8: Pause/Resume Round-Trip

*For any* game state before pausing, moving the app to background and then returning to foreground SHALL restore the game to the same paused state with all game objects in their pre-pause positions.

**Validates: Requirements 6.1, 6.2**

### Property 9: Back Button Gameplay Behavior

*For any* back button press while the game state is 'playing', the game SHALL transition to 'menu' state and pause the game loop.

**Validates: Requirements 6.3**

### Property 10: Level Index Persistence on Background

*For any* current level index when the app moves to background, that level index SHALL be saved to storage and restored when the app is relaunched after termination.

**Validates: Requirements 6.5, 6.6**

### Property 11: Consent-Based Ad Personalization

*For any* ad request after a user has declined personalized ads consent, the request SHALL specify non-personalized ads only.

**Validates: Requirements 10.7**

## Error Handling

### Ad Loading Failures

```typescript
// Graceful degradation when ads fail to load
async function showInterstitialSafely(): Promise<boolean> {
  try {
    if (!adState.interstitialLoaded) {
      console.log('Interstitial not loaded, skipping');
      return false;
    }
    await AdMob.showInterstitial();
    adState.interstitialLoaded = false;
    prepareInterstitial(); // Preload next
    return true;
  } catch (error) {
    console.error('Failed to show interstitial:', error);
    crashReporter.logException(error);
    return false;
  }
}
```

### Storage Failures

```typescript
// Handle corrupted or unavailable storage
async function loadProgressSafely(): Promise<number[]> {
  try {
    const result = await Preferences.get({ key: 'pixelPlatformerProgress' });
    if (result.value) {
      const parsed = JSON.parse(result.value);
      if (Array.isArray(parsed) && parsed.every(n => typeof n === 'number')) {
        return parsed;
      }
    }
    return [];
  } catch (error) {
    console.error('Failed to load progress:', error);
    crashReporter.logException(error);
    return []; // Start fresh on error
  }
}
```

### Consent Manager Failures

```typescript
// Handle UMP SDK failures
async function requestConsentSafely(): Promise<ConsentStatus> {
  try {
    const info = await UserMessagingPlatform.requestConsentInfoUpdate();
    if (info.consentStatus === 'REQUIRED') {
      await UserMessagingPlatform.loadAndShowConsentFormIfRequired();
    }
    return info.consentStatus;
  } catch (error) {
    console.error('Consent request failed:', error);
    // Default to non-personalized ads on failure
    return 'UNKNOWN';
  }
}
```

### WebView JavaScript Errors

All JavaScript errors in the WebView are captured and sent to Firebase Crashlytics:

```java
// In MainActivity.java
webView.setWebChromeClient(new WebChromeClient() {
    @Override
    public boolean onConsoleMessage(ConsoleMessage msg) {
        if (msg.messageLevel() == ConsoleMessage.MessageLevel.ERROR) {
            FirebaseCrashlytics.getInstance().log(
                "JS Error: " + msg.message() + 
                " at " + msg.sourceId() + ":" + msg.lineNumber()
            );
        }
        return super.onConsoleMessage(msg);
    }
});
```

## Testing Strategy

### Unit Tests

Unit tests verify specific examples and edge cases:

1. **Progress Manager Tests**
   - Load empty storage returns empty array
   - Load corrupted JSON returns empty array
   - Save and load specific level indices
   - Level unlock logic for edge cases (first level, last level)

2. **Ad Manager Tests**
   - Interstitial triggers on exactly 3rd, 6th, 9th completions
   - Rewarded video triggers on world completion
   - Banner visibility toggles correctly
   - Ad delay timer enforces 1-second minimum

3. **Lifecycle Manager Tests**
   - Back button during gameplay shows menu
   - Back button on menu shows exit dialog
   - Level index saved on background

4. **Viewport Manager Tests**
   - 4:6 aspect ratio maintained for various screen sizes
   - Letterboxing calculated correctly

### Property-Based Tests

Property-based tests use randomized inputs to verify universal properties. Each test runs minimum 100 iterations.

**Testing Framework:** fast-check (JavaScript property-based testing library)

```typescript
// Example property test structure
import fc from 'fast-check';

// Feature: android-app-conversion, Property 1: Progress Persistence Round-Trip
test('progress persistence round-trip', () => {
  fc.assert(
    fc.property(
      fc.array(fc.integer({ min: 0, max: 107 })), // 108 total levels
      async (completedLevels) => {
        const uniqueLevels = [...new Set(completedLevels)];
        await progressManager.saveProgress(uniqueLevels);
        const loaded = await progressManager.loadProgress();
        expect(loaded.sort()).toEqual(uniqueLevels.sort());
      }
    ),
    { numRuns: 100 }
  );
});

// Feature: android-app-conversion, Property 3: Interstitial Ad Frequency
test('interstitial shows every 3 levels', () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 1, max: 50 }),
      (completionCount) => {
        adManager.resetLevelCompletionCount();
        for (let i = 0; i < completionCount; i++) {
          adManager.incrementLevelCompletion();
        }
        const shouldShow = adManager.shouldShowInterstitial();
        expect(shouldShow).toBe(completionCount % 3 === 0);
      }
    ),
    { numRuns: 100 }
  );
});
```

### Integration Tests

Integration tests verify the complete flow:

1. **Full Game Flow Test**
   - Launch app → Load progress → Play level → Complete → Ad shown → Progress saved

2. **Lifecycle Flow Test**
   - Play level → Background app → Resume → Verify state preserved

3. **Offline Mode Test**
   - Disable network → Play game → Verify ads skipped gracefully

### Manual Testing Checklist

- [ ] App launches and displays splash screen
- [ ] Game loads correctly in WebView
- [ ] Touch controls respond correctly
- [ ] Progress saves and loads between sessions
- [ ] Interstitial ads show every 3 levels
- [ ] Rewarded video shows after world completion
- [ ] Banner ads show on menus, hide during gameplay
- [ ] Back button pauses game during play
- [ ] Back button shows exit dialog on menu
- [ ] App pauses when backgrounded
- [ ] App resumes correctly from background
- [ ] GDPR consent dialog shows for EU users
- [ ] Non-personalized ads work when consent declined
- [ ] Crash reports appear in Firebase console
