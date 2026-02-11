/**
 * Ad Bridge Module
 * 
 * Handles all advertisement logic, communicating with the native AdMob SDK
 * through the Capacitor AdMob plugin.
 * 
 * Features:
 * - Banner ads: Show on menu/level select, hide during gameplay
 * - Interstitial ads: Show after every 3 level completions
 * - Rewarded video ads: Show after completing a world
 * - GDPR consent integration: Requests non-personalized ads when consent declined
 * 
 * @module ad-bridge
 * 
 * **Validates: Requirements 3.1, 3.9, 10.7**
 */

// Access Capacitor AdMob plugin via the global Capacitor object
// Provides no-op fallback for browser testing
const AdMob = window.Capacitor?.Plugins?.AdMob || null;

// AdMob event constants (only used when AdMob is available)
const BannerAdPluginEvents = { Loaded: 'bannerAdLoaded', FailedToLoad: 'bannerAdFailedToLoad' };
const InterstitialAdPluginEvents = { Loaded: 'interstitialAdLoaded', FailedToLoad: 'interstitialAdFailedToLoad', Dismissed: 'interstitialAdDismissed' };
const RewardAdPluginEvents = { Loaded: 'rewardAdLoaded', FailedToLoad: 'rewardAdFailedToLoad', Dismissed: 'rewardAdDismissed' };
const BannerAdSize = { ADAPTIVE_BANNER: 'ADAPTIVE_BANNER' };
const BannerAdPosition = { BOTTOM_CENTER: 'BOTTOM_CENTER' };

// Import consent manager (may not exist in all setups)
let consentManager = null;
try {
    consentManager = await import('./consent-manager.js').then(m => m.default);
} catch (e) {
    // Consent manager not available, use stub
    consentManager = {
        initialize: async () => {},
        requestConsentIfRequired: async () => {},
        canShowPersonalizedAds: () => true
    };
}

// Test Ad Unit IDs (Google's official test IDs)
const TEST_AD_UNITS = {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917'
};

// Production Ad Unit IDs (replace with actual IDs before release)
const PRODUCTION_AD_UNITS = {
    banner: '',
    interstitial: '',
    rewarded: ''
};

// Ad state tracking
let adState = {
    initialized: false,
    bannerLoaded: false,
    bannerVisible: false,
    interstitialLoaded: false,
    rewardedLoaded: false,
    levelCompletionCount: 0,
    lastScreenTransitionTimestamp: 0,
    testMode: true
};

// Configuration
let adConfig = {
    bannerAdId: '',
    interstitialAdId: '',
    rewardedAdId: '',
    testMode: true
};

/**
 * Initializes the AdMob SDK and configures ad unit IDs.
 * Should be called once when the app starts.
 * 
 * This function first initializes the consent manager to check GDPR consent status,
 * then requests consent if required, before initializing AdMob.
 * 
 * @param {Object} config - Ad configuration object
 * @param {string} [config.bannerAdId] - Banner ad unit ID (uses test ID if not provided)
 * @param {string} [config.interstitialAdId] - Interstitial ad unit ID (uses test ID if not provided)
 * @param {string} [config.rewardedAdId] - Rewarded ad unit ID (uses test ID if not provided)
 * @param {boolean} [config.testMode=true] - Whether to use test mode
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 3.1, 3.9, 10.7**
 */
export async function initialize(config = {}) {
    try {
        // Skip initialization if AdMob is not available (browser testing)
        if (!AdMob) {
            console.log('AdMob not available (browser mode), ads disabled');
            adState.initialized = false;
            return;
        }
        
        // Determine if we're in test mode
        const isTestMode = config.testMode !== undefined ? config.testMode : true;
        
        // Select appropriate ad unit IDs based on test mode
        const adUnits = isTestMode ? TEST_AD_UNITS : PRODUCTION_AD_UNITS;
        
        // Configure ad unit IDs (use provided IDs or defaults)
        adConfig = {
            bannerAdId: config.bannerAdId || adUnits.banner,
            interstitialAdId: config.interstitialAdId || adUnits.interstitial,
            rewardedAdId: config.rewardedAdId || adUnits.rewarded,
            testMode: isTestMode
        };
        
        // Initialize consent manager first to check GDPR consent status
        // This must be done before initializing AdMob
        await consentManager.initialize();
        
        // Request consent if required (for GDPR regions)
        await consentManager.requestConsentIfRequired();
        
        // Initialize AdMob SDK
        await AdMob.initialize({
            initializeForTesting: isTestMode
        });
        
        // Set up event listeners for ad state tracking
        setupAdEventListeners();
        
        // Update state
        adState.initialized = true;
        adState.testMode = isTestMode;
        adState.lastScreenTransitionTimestamp = Date.now();
        
        console.log('AdMob initialized successfully', {
            testMode: isTestMode,
            bannerAdId: adConfig.bannerAdId,
            interstitialAdId: adConfig.interstitialAdId,
            rewardedAdId: adConfig.rewardedAdId,
            canShowPersonalizedAds: consentManager.canShowPersonalizedAds()
        });
        
        // Preload interstitial and rewarded ads
        await prepareInterstitial();
        await prepareRewarded();
        
    } catch (error) {
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
        // Don't throw - allow game to continue without ads
        adState.initialized = false;
    }
}

/**
 * Sets up event listeners for tracking ad load/show states.
 * @private
 */
function setupAdEventListeners() {
    // Banner ad events
    AdMob.addListener(BannerAdPluginEvents.Loaded, () => {
        adState.bannerLoaded = true;
        console.log('Banner ad loaded');
    });
    
    AdMob.addListener(BannerAdPluginEvents.FailedToLoad, (error) => {
        adState.bannerLoaded = false;
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
    });
    
    // Interstitial ad events
    AdMob.addListener(InterstitialAdPluginEvents.Loaded, () => {
        adState.interstitialLoaded = true;
        console.log('Interstitial ad loaded');
    });
    
    AdMob.addListener(InterstitialAdPluginEvents.FailedToLoad, (error) => {
        adState.interstitialLoaded = false;
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
    });
    
    AdMob.addListener(InterstitialAdPluginEvents.Dismissed, () => {
        adState.interstitialLoaded = false;
        // Preload next interstitial
        prepareInterstitial();
    });
    
    // Rewarded ad events
    AdMob.addListener(RewardAdPluginEvents.Loaded, () => {
        adState.rewardedLoaded = true;
        console.log('Rewarded ad loaded');
    });
    
    AdMob.addListener(RewardAdPluginEvents.FailedToLoad, (error) => {
        adState.rewardedLoaded = false;
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
    });
    
    AdMob.addListener(RewardAdPluginEvents.Dismissed, () => {
        adState.rewardedLoaded = false;
        // Preload next rewarded ad
        prepareRewarded();
    });
}

/**
 * Shows a banner advertisement at the bottom of the screen.
 * Banner is positioned with 16dp margin from interactive elements.
 * Requests non-personalized ads if consent was not obtained.
 * 
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 3.5, 3.10, 10.7**
 */
export async function showBanner() {
    if (!adState.initialized) {
        console.log('AdMob not initialized, skipping banner');
        return;
    }
    
    if (adState.bannerVisible) {
        console.log('Banner already visible');
        return;
    }
    
    try {
        // Check consent status to determine if we should request non-personalized ads
        const npa = !consentManager.canShowPersonalizedAds();
        
        await AdMob.showBanner({
            adId: adConfig.bannerAdId,
            adSize: BannerAdSize.ADAPTIVE_BANNER,
            position: BannerAdPosition.BOTTOM_CENTER,
            margin: 16, // 16dp margin from interactive elements
            npa: npa // Request non-personalized ads if consent not obtained
        });
        
        adState.bannerVisible = true;
        console.log('Banner ad shown', { npa });
    } catch (error) {
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
        // Continue without banner - don't affect gameplay
    }
}

/**
 * Hides the banner advertisement.
 * Should be called when entering gameplay state.
 * 
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 3.6**
 */
export async function hideBanner() {
    if (!adState.bannerVisible) {
        return;
    }
    
    try {
        await AdMob.hideBanner();
        adState.bannerVisible = false;
        console.log('Banner ad hidden');
    } catch (error) {
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
    }
}

/**
 * Preloads an interstitial advertisement for seamless display.
 * Requests non-personalized ads if consent was not obtained.
 * 
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 3.8, 10.7**
 */
export async function prepareInterstitial() {
    if (!adState.initialized) {
        return;
    }
    
    try {
        // Check consent status to determine if we should request non-personalized ads
        const npa = !consentManager.canShowPersonalizedAds();
        
        await AdMob.prepareInterstitial({
            adId: adConfig.interstitialAdId,
            npa: npa // Request non-personalized ads if consent not obtained
        });
        console.log('Interstitial ad prepared', { npa });
    } catch (error) {
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
        adState.interstitialLoaded = false;
    }
}

/**
 * Shows an interstitial advertisement.
 * Will only show if an ad is loaded and ready.
 * 
 * @returns {Promise<boolean>} True if ad was shown, false otherwise
 * 
 * **Validates: Requirements 3.3, 3.7**
 */
export async function showInterstitial() {
    if (!adState.initialized) {
        console.log('AdMob not initialized, skipping interstitial');
        return false;
    }
    
    if (!adState.interstitialLoaded) {
        console.log('Interstitial not loaded, skipping');
        return false;
    }
    
    try {
        await AdMob.showInterstitial();
        adState.interstitialLoaded = false;
        console.log('Interstitial ad shown');
        return true;
    } catch (error) {
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
        return false;
    }
}

/**
 * Preloads a rewarded video advertisement for seamless display.
 * Requests non-personalized ads if consent was not obtained.
 * 
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 3.8, 10.7**
 */
export async function prepareRewarded() {
    if (!adState.initialized) {
        return;
    }
    
    try {
        // Check consent status to determine if we should request non-personalized ads
        const npa = !consentManager.canShowPersonalizedAds();
        
        await AdMob.prepareRewardVideoAd({
            adId: adConfig.rewardedAdId,
            npa: npa // Request non-personalized ads if consent not obtained
        });
        console.log('Rewarded ad prepared', { npa });
    } catch (error) {
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
        adState.rewardedLoaded = false;
    }
}

/**
 * Shows a rewarded video advertisement.
 * Will only show if an ad is loaded and ready.
 * 
 * @returns {Promise<boolean>} True if ad was shown, false otherwise
 * 
 * **Validates: Requirements 3.2, 3.7**
 */
export async function showRewarded() {
    if (!adState.initialized) {
        console.log('AdMob not initialized, skipping rewarded');
        return false;
    }
    
    if (!adState.rewardedLoaded) {
        console.log('Rewarded ad not loaded, skipping');
        return false;
    }
    
    try {
        await AdMob.showRewardVideoAd();
        adState.rewardedLoaded = false;
        console.log('Rewarded ad shown');
        return true;
    } catch (error) {
        console.error('Ad Bridge Error:', error.message || error, error.stack || '');
        return false;
    }
}

/**
 * Gets the current level completion count for the session.
 * Used to determine when to show interstitial ads.
 * 
 * @returns {number} Number of levels completed in current session
 */
export function getLevelCompletionCount() {
    return adState.levelCompletionCount;
}

/**
 * Increments the level completion counter.
 * Should be called each time a level is completed.
 * 
 * **Validates: Requirements 3.4**
 */
export function incrementLevelCompletion() {
    adState.levelCompletionCount++;
    console.log('Level completion count:', adState.levelCompletionCount);
}

/**
 * Resets the level completion counter to zero.
 * Can be used when starting a new session.
 */
export function resetLevelCompletionCount() {
    adState.levelCompletionCount = 0;
}

/**
 * Determines if an interstitial ad should be shown.
 * Returns true every 3 level completions.
 * 
 * @returns {boolean} True if interstitial should be shown
 * 
 * **Validates: Requirements 3.3**
 */
export function shouldShowInterstitial() {
    return adState.levelCompletionCount > 0 && adState.levelCompletionCount % 3 === 0;
}

/**
 * Determines if a rewarded video ad should be shown.
 * Returns true when a world has been completed.
 * 
 * @param {boolean} worldCompleted - Whether a world was just completed
 * @returns {boolean} True if rewarded video should be shown
 * 
 * **Validates: Requirements 3.2**
 */
export function shouldShowRewardedVideo(worldCompleted) {
    return worldCompleted === true;
}

/**
 * Records a screen transition timestamp.
 * Used to enforce the 1-second delay before showing interstitials.
 * 
 * **Validates: Requirements 3.11**
 */
export function recordScreenTransition() {
    adState.lastScreenTransitionTimestamp = Date.now();
}

/**
 * Gets the time elapsed since the last screen transition.
 * 
 * @returns {number} Milliseconds since last screen transition
 */
export function getTimeSinceScreenTransition() {
    return Date.now() - adState.lastScreenTransitionTimestamp;
}

/**
 * Checks if enough time has passed since the last screen transition
 * to show an interstitial ad (minimum 1 second).
 * 
 * @returns {boolean} True if at least 1 second has passed
 * 
 * **Validates: Requirements 3.11**
 */
export function canShowInterstitialAfterDelay() {
    return getTimeSinceScreenTransition() >= 1000;
}

/**
 * Gets the current ad state for debugging/testing purposes.
 * 
 * @returns {Object} Current ad state
 */
export function getAdState() {
    return { ...adState };
}

/**
 * Gets the current ad configuration.
 * 
 * @returns {Object} Current ad configuration
 */
export function getAdConfig() {
    return { ...adConfig };
}

/**
 * Checks if AdMob has been initialized.
 * 
 * @returns {boolean} True if initialized
 */
export function isInitialized() {
    return adState.initialized;
}

/**
 * Checks if personalized ads can be shown based on consent status.
 * Delegates to the consent manager.
 * 
 * @returns {boolean} True if personalized ads can be shown
 * 
 * **Validates: Requirements 10.7**
 */
export function canShowPersonalizedAds() {
    return consentManager.canShowPersonalizedAds();
}

/**
 * Gets the consent manager instance for direct access if needed.
 * 
 * @returns {Object} The consent manager module
 */
export function getConsentManager() {
    return consentManager;
}

// Export the AdManager interface as a default object for convenience
export default {
    initialize,
    showBanner,
    hideBanner,
    prepareInterstitial,
    showInterstitial,
    prepareRewarded,
    showRewarded,
    getLevelCompletionCount,
    incrementLevelCompletion,
    resetLevelCompletionCount,
    shouldShowInterstitial,
    shouldShowRewardedVideo,
    recordScreenTransition,
    getTimeSinceScreenTransition,
    canShowInterstitialAfterDelay,
    getAdState,
    getAdConfig,
    isInitialized,
    canShowPersonalizedAds,
    getConsentManager
};
