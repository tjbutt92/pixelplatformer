# Implementation Plan: Android App Conversion

## Overview

This plan converts the Pixel Platformer web game to an Android app using Capacitor. Tasks are organized to build incrementally: first the Capacitor project setup, then core modules (progress, ads, lifecycle), followed by integration and testing.

## Tasks

- [x] 1. Initialize Capacitor Project
  - [x] 1.1 Install Capacitor core and CLI dependencies
    - Run `npm init` if no package.json exists
    - Install @capacitor/core, @capacitor/cli, @capacitor/android
    - _Requirements: 1.1, 1.3_
  
  - [x] 1.2 Initialize Capacitor configuration
    - Run `npx cap init` with app name "Pixel Platformer" and package ID
    - Configure capacitor.config.ts with webDir pointing to current directory
    - Set minimum Android SDK to 24
    - _Requirements: 1.1, 1.3, 8.6_
  
  - [x] 1.3 Add Android platform
    - Run `npx cap add android`
    - Verify android/ directory is created with proper structure
    - _Requirements: 1.1_
  
  - [x] 1.4 Configure WebView settings
    - Enable hardware acceleration in AndroidManifest.xml
    - Configure WebView settings for JavaScript and DOM storage
    - Disable unnecessary features (geolocation, file access)
    - _Requirements: 1.5, 9.2, 9.6_

- [x] 2. Implement Progress Manager Module
  - [x] 2.1 Install Capacitor Preferences plugin
    - Install @capacitor/preferences
    - Sync with Android platform
    - _Requirements: 2.1_
  
  - [x] 2.2 Create progress-manager.js module
    - Implement loadProgress() using Preferences.get()
    - Implement saveProgress() using Preferences.set()
    - Implement markLevelComplete() with immediate save
    - Handle corrupted/missing data gracefully
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  
  - [x] 2.3 Write property test for progress persistence round-trip
    - **Property 1: Progress Persistence Round-Trip**
    - **Validates: Requirements 2.1, 2.2, 2.3**
  
  - [x] 2.4 Integrate Progress Manager with game.js
    - Replace localStorage calls with progressManager methods
    - Update completedLevels initialization to use async load
    - Update saveProgress() function to use progressManager
    - _Requirements: 2.1, 2.2, 2.5_
  
  - [x] 2.5 Write property test for level unlock state
    - **Property 2: Level Unlock State Consistency**
    - **Validates: Requirements 2.5**

- [x] 3. Checkpoint - Verify Progress Persistence
  - Ensure progress saves and loads correctly
  - Test on Android emulator or device
  - Ask the user if questions arise

- [x] 4. Implement Ad Manager Module
  - [x] 4.1 Install AdMob plugin and dependencies
    - Install @capacitor-community/admob
    - Add Google Mobile Ads SDK dependency to android/app/build.gradle
    - Add AdMob App ID to AndroidManifest.xml
    - Sync with Android platform
    - _Requirements: 3.1_
  
  - [x] 4.2 Create ad-bridge.js module with initialization
    - Implement initialize() with AdMob.initialize()
    - Configure test mode for development
    - Set up ad unit IDs (banner, interstitial, rewarded)
    - _Requirements: 3.1, 3.9_
  
  - [x] 4.3 Implement banner ad functionality
    - Implement showBanner() with bottom positioning
    - Implement hideBanner() for gameplay state
    - Add 16dp margin from interactive elements
    - _Requirements: 3.5, 3.6, 3.10_
  
  - [x] 4.4 Write property test for banner visibility state
    - **Property 5: Banner Visibility State Machine**
    - **Validates: Requirements 3.5, 3.6**
  
  - [x] 4.5 Implement interstitial ad functionality
    - Implement prepareInterstitial() for preloading
    - Implement showInterstitial() with error handling
    - Track level completion count for frequency control
    - Implement shouldShowInterstitial() returning true every 3 levels
    - Add 1-second delay after screen transitions
    - _Requirements: 3.3, 3.7, 3.8, 3.11_
  
  - [x] 4.6 Write property test for interstitial frequency
    - **Property 3: Interstitial Ad Frequency**
    - **Validates: Requirements 3.3**
  
  - [x] 4.7 Write property test for ad display delay
    - **Property 6: Ad Display Delay Enforcement**
    - **Validates: Requirements 3.11**
  
  - [x] 4.8 Implement rewarded video ad functionality
    - Implement prepareRewarded() for preloading
    - Implement showRewarded() with completion callback
    - Implement shouldShowRewardedVideo() for world completion detection
    - _Requirements: 3.2, 3.7, 3.8_
  
  - [x] 4.9 Write property test for rewarded video trigger
    - **Property 4: Rewarded Video on World Completion**
    - **Validates: Requirements 3.2**
  
  - [x] 4.10 Integrate Ad Manager with game.js
    - Call adManager.initialize() on app start
    - Show/hide banner on game state changes
    - Trigger interstitial in showReadyScreen() after delay
    - Trigger rewarded video on world completion
    - _Requirements: 3.2, 3.3, 3.5, 3.6_

- [x] 5. Checkpoint - Verify Ad Integration
  - Test banner ads on menu screens
  - Test interstitial ads every 3 levels
  - Test rewarded video on world completion
  - Verify ads don't show during gameplay
  - Ask the user if questions arise

- [x] 6. Implement Lifecycle Manager Module
  - [x] 6.1 Create lifecycle-bridge.js module
    - Import Capacitor App plugin
    - Set up appStateChange listener for pause/resume
    - Set up backButton listener
    - _Requirements: 6.1, 6.2, 6.3_
  
  - [x] 6.2 Implement pause/resume functionality
    - Implement pauseGame() to stop game loop
    - Implement resumeGame() to restart game loop
    - Save current level index on pause
    - _Requirements: 6.1, 6.2, 6.6_
  
  - [x] 6.3 Write property test for pause/resume round-trip
    - **Property 8: Pause/Resume Round-Trip**
    - **Validates: Requirements 6.1, 6.2**
  
  - [x] 6.4 Implement back button handling
    - During gameplay: pause and show menu
    - On menu: show exit confirmation dialog
    - On level selector: return to menu
    - _Requirements: 6.3, 6.4_
  
  - [x] 6.5 Write property test for back button behavior
    - **Property 9: Back Button Gameplay Behavior**
    - **Validates: Requirements 6.3**
  
  - [x] 6.6 Implement level restoration on app relaunch
    - Save currentLevelIndex to Preferences on background
    - Load and restore currentLevelIndex on app start
    - _Requirements: 6.5, 6.6_
  
  - [x] 6.7 Write property test for level index persistence
    - **Property 10: Level Index Persistence on Background**
    - **Validates: Requirements 6.5, 6.6**

- [x] 7. Checkpoint - Verify Lifecycle Management
  - Test pause when app goes to background
  - Test resume when app returns to foreground
  - Test back button behavior in different states
  - Test level restoration after app termination
  - Ask the user if questions arise

- [x] 8. Implement Consent Manager Module
  - [x] 8.1 Install User Messaging Platform dependencies
    - Add Google UMP SDK to android/app/build.gradle
    - Sync with Android platform
    - _Requirements: 10.5, 10.6_
  
  - [x] 8.2 Create consent-manager.js module
    - Implement initialize() to check consent status
    - Implement requestConsentIfRequired() for GDPR regions
    - Implement canShowPersonalizedAds() based on consent
    - _Requirements: 10.5, 10.6, 10.7_
  
  - [x] 8.3 Integrate consent with Ad Manager
    - Check consent status before requesting ads
    - Request non-personalized ads if consent declined
    - _Requirements: 10.7_
  
  - [x] 8.4 Write property test for consent-based ad personalization
    - **Property 11: Consent-Based Ad Personalization**
    - **Validates: Requirements 10.7**

- [x] 9. Implement Crash Reporting
  - [x] 9.1 Add Firebase Crashlytics to Android project
    - Add Firebase SDK dependencies to build.gradle
    - Add google-services.json configuration file
    - Enable Crashlytics in Firebase console
    - _Requirements: 12.1_
  
  - [x] 9.2 Configure WebView error capture
    - Override WebChromeClient.onConsoleMessage()
    - Log JavaScript errors to Crashlytics
    - Include source file and line number
    - _Requirements: 12.2, 12.3, 12.4_
  
  - [x] 9.3 Add crash reporting to error handlers
    - Log exceptions in ad-bridge.js catch blocks
    - Log exceptions in progress-manager.js catch blocks
    - Log exceptions in lifecycle-bridge.js catch blocks
    - _Requirements: 12.2, 12.5_

- [x] 10. Implement Viewport and Screen Handling
  - [x] 10.1 Configure viewport meta tag
    - Ensure viewport meta prevents user scaling
    - Set initial-scale and maximum-scale to 1.0
    - _Requirements: 5.3_
  
  - [x] 10.2 Lock screen orientation to portrait
    - Add screenOrientation="portrait" to AndroidManifest.xml
    - _Requirements: 5.4_
  
  - [x] 10.3 Implement safe area handling
    - Add CSS for safe-area-inset-* properties
    - Adjust game container for notches and system UI
    - _Requirements: 5.6_
  
  - [x] 10.4 Write property test for viewport aspect ratio
    - **Property 7: Viewport Aspect Ratio Preservation**
    - **Validates: Requirements 5.1, 5.2**

- [x] 11. Create App Assets
  - [x] 11.1 Generate launcher icons
    - Create icon in all required sizes (48, 72, 96, 144, 192 dp)
    - Create adaptive icon with foreground and background layers
    - Place in android/app/src/main/res/mipmap-* directories
    - _Requirements: 8.1, 8.2_
  
  - [x] 11.2 Create splash screen
    - Design pixel art splash screen matching game style
    - Configure @capacitor/splash-screen plugin
    - Set appropriate display duration
    - _Requirements: 8.3, 8.7, 9.4_
  
  - [x] 11.3 Add privacy policy link to app
    - Create settings/about screen with privacy policy link
    - Open privacy policy URL in external browser
    - _Requirements: 10.1, 10.4_
  
  - [x] 11.4 Add support contact to app
    - Add "Contact Support" button to menu
    - Open email client with pre-filled support address and device info
    - _Requirements: 11.1, 11.3_

- [x] 12. Configure Build Settings
  - [x] 12.1 Configure version and signing
    - Set versionCode and versionName in build.gradle
    - Configure signing config for release builds
    - Enable R8/ProGuard for release builds
    - _Requirements: 8.8, 8.9, 8.11_
  
  - [x] 12.2 Configure architecture support
    - Enable both armeabi-v7a and arm64-v8a ABIs
    - Verify APK contains both architectures
    - _Requirements: 8.10_
  
  - [x] 12.3 Configure AndroidManifest.xml
    - Set app name to "Pixel Platformer"
    - Add INTERNET and ACCESS_NETWORK_STATE permissions only
    - Add privacy policy meta-data
    - _Requirements: 8.4, 8.5, 10.4_

- [x] 13. Final Checkpoint - Full Integration Test
  - Build release APK and AAB
  - Test complete game flow on physical device
  - Verify all ads display correctly
  - Verify progress persistence across app restarts
  - Verify crash reports appear in Firebase console
  - Ensure all tests pass, ask the user if questions arise

## Notes

- Tasks marked with `*` are optional property-based tests that can be skipped for faster MVP
- Ad unit IDs should use test IDs during development, switch to production IDs before release
- Firebase google-services.json must be obtained from Firebase console
- Privacy policy URL must be created and hosted before Play Store submission
- Store listing assets (screenshots, feature graphic, descriptions) are created outside this implementation plan
