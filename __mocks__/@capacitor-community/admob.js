/**
 * Mock for @capacitor-community/admob
 * 
 * Provides an in-memory implementation of the Capacitor AdMob plugin
 * for testing purposes in Node.js environment.
 */

// Track banner state
let bannerState = {
    visible: false,
    loaded: false,
    options: null
};

// Track interstitial state
let interstitialState = {
    loaded: false,
    options: null
};

// Track rewarded ad state
let rewardedState = {
    loaded: false,
    options: null
};

// Track initialization state
let initialized = false;

// Track consent state
let consentState = {
    status: 'UNKNOWN', // 'OBTAINED', 'NOT_REQUIRED', 'REQUIRED', 'UNKNOWN'
    canShowPersonalizedAds: false
};

// Event listeners storage
const listeners = new Map();

// Banner Ad Size enum
const BannerAdSize = {
    BANNER: 'BANNER',
    FULL_BANNER: 'FULL_BANNER',
    LARGE_BANNER: 'LARGE_BANNER',
    MEDIUM_RECTANGLE: 'MEDIUM_RECTANGLE',
    LEADERBOARD: 'LEADERBOARD',
    ADAPTIVE_BANNER: 'ADAPTIVE_BANNER'
};

// Banner Ad Position enum
const BannerAdPosition = {
    TOP_CENTER: 'TOP_CENTER',
    CENTER: 'CENTER',
    BOTTOM_CENTER: 'BOTTOM_CENTER'
};

// Banner Ad Plugin Events
const BannerAdPluginEvents = {
    Loaded: 'bannerAdLoaded',
    FailedToLoad: 'bannerAdFailedToLoad',
    Opened: 'bannerAdOpened',
    Closed: 'bannerAdClosed',
    SizeChanged: 'bannerAdSizeChanged',
    AdImpression: 'bannerAdImpression',
    Clicked: 'bannerAdClicked'
};

// Interstitial Ad Plugin Events
const InterstitialAdPluginEvents = {
    Loaded: 'interstitialAdLoaded',
    FailedToLoad: 'interstitialAdFailedToLoad',
    Showed: 'interstitialAdShowed',
    FailedToShow: 'interstitialAdFailedToShow',
    Dismissed: 'interstitialAdDismissed'
};

// Reward Ad Plugin Events
const RewardAdPluginEvents = {
    Loaded: 'rewardAdLoaded',
    FailedToLoad: 'rewardAdFailedToLoad',
    Showed: 'rewardAdShowed',
    FailedToShow: 'rewardAdFailedToShow',
    Dismissed: 'rewardAdDismissed',
    Rewarded: 'rewardAdRewarded'
};

const AdMob = {
    /**
     * Initialize AdMob SDK
     * @param {Object} options - Initialization options
     * @returns {Promise<void>}
     */
    async initialize(options = {}) {
        initialized = true;
        return Promise.resolve();
    },

    /**
     * Show a banner ad
     * @param {Object} options - Banner options
     * @returns {Promise<void>}
     */
    async showBanner(options = {}) {
        if (!initialized) {
            throw new Error('AdMob not initialized');
        }
        bannerState.options = options;
        bannerState.visible = true;
        bannerState.loaded = true;
        
        // Emit loaded event
        const loadedListeners = listeners.get(BannerAdPluginEvents.Loaded) || [];
        loadedListeners.forEach(cb => cb());
        
        return Promise.resolve();
    },

    /**
     * Hide the banner ad
     * @returns {Promise<void>}
     */
    async hideBanner() {
        bannerState.visible = false;
        return Promise.resolve();
    },

    /**
     * Resume the banner ad (show it again)
     * @returns {Promise<void>}
     */
    async resumeBanner() {
        if (bannerState.loaded) {
            bannerState.visible = true;
        }
        return Promise.resolve();
    },

    /**
     * Remove the banner ad completely
     * @returns {Promise<void>}
     */
    async removeBanner() {
        bannerState.visible = false;
        bannerState.loaded = false;
        bannerState.options = null;
        return Promise.resolve();
    },

    /**
     * Prepare an interstitial ad
     * @param {Object} options - Interstitial options
     * @returns {Promise<void>}
     */
    async prepareInterstitial(options = {}) {
        if (!initialized) {
            throw new Error('AdMob not initialized');
        }
        interstitialState.options = options;
        interstitialState.loaded = true;
        
        // Emit loaded event
        const loadedListeners = listeners.get(InterstitialAdPluginEvents.Loaded) || [];
        loadedListeners.forEach(cb => cb());
        
        return Promise.resolve();
    },

    /**
     * Show an interstitial ad
     * @returns {Promise<void>}
     */
    async showInterstitial() {
        if (!interstitialState.loaded) {
            throw new Error('Interstitial not loaded');
        }
        interstitialState.loaded = false;
        
        // Emit dismissed event after showing
        const dismissedListeners = listeners.get(InterstitialAdPluginEvents.Dismissed) || [];
        dismissedListeners.forEach(cb => cb());
        
        return Promise.resolve();
    },

    /**
     * Prepare a rewarded video ad
     * @param {Object} options - Rewarded ad options
     * @returns {Promise<void>}
     */
    async prepareRewardVideoAd(options = {}) {
        if (!initialized) {
            throw new Error('AdMob not initialized');
        }
        rewardedState.options = options;
        rewardedState.loaded = true;
        
        // Emit loaded event
        const loadedListeners = listeners.get(RewardAdPluginEvents.Loaded) || [];
        loadedListeners.forEach(cb => cb());
        
        return Promise.resolve();
    },

    /**
     * Show a rewarded video ad
     * @returns {Promise<void>}
     */
    async showRewardVideoAd() {
        if (!rewardedState.loaded) {
            throw new Error('Rewarded ad not loaded');
        }
        rewardedState.loaded = false;
        
        // Emit rewarded and dismissed events
        const rewardedListeners = listeners.get(RewardAdPluginEvents.Rewarded) || [];
        rewardedListeners.forEach(cb => cb({ type: 'reward', amount: 1 }));
        
        const dismissedListeners = listeners.get(RewardAdPluginEvents.Dismissed) || [];
        dismissedListeners.forEach(cb => cb());
        
        return Promise.resolve();
    },

    /**
     * Add an event listener
     * @param {string} eventName - Event name
     * @param {Function} callback - Callback function
     * @returns {Object} - Handle to remove listener
     */
    addListener(eventName, callback) {
        if (!listeners.has(eventName)) {
            listeners.set(eventName, []);
        }
        listeners.get(eventName).push(callback);
        
        return {
            remove: () => {
                const eventListeners = listeners.get(eventName) || [];
                const index = eventListeners.indexOf(callback);
                if (index > -1) {
                    eventListeners.splice(index, 1);
                }
            }
        };
    },

    /**
     * Remove all listeners
     * @returns {Promise<void>}
     */
    async removeAllListeners() {
        listeners.clear();
        return Promise.resolve();
    },

    /**
     * Request consent info from UMP SDK
     * @returns {Promise<Object>} Consent info object
     */
    async requestConsentInfo() {
        return Promise.resolve({
            status: consentState.status,
            consentStatus: consentState.status,
            canShowPersonalizedAds: consentState.canShowPersonalizedAds
        });
    },

    /**
     * Show consent form to user
     * @returns {Promise<Object>} Consent form result
     */
    async showConsentForm() {
        // After showing form, status changes to OBTAINED if user consents
        // For testing, we keep the current state
        return Promise.resolve({
            status: consentState.status,
            consentStatus: consentState.status,
            canShowPersonalizedAds: consentState.canShowPersonalizedAds
        });
    },

    /**
     * Reset consent info
     * @returns {Promise<void>}
     */
    async resetConsentInfo() {
        consentState = {
            status: 'UNKNOWN',
            canShowPersonalizedAds: false
        };
        return Promise.resolve();
    },

    // Test helpers
    _reset() {
        bannerState = {
            visible: false,
            loaded: false,
            options: null
        };
        interstitialState = {
            loaded: false,
            options: null
        };
        rewardedState = {
            loaded: false,
            options: null
        };
        consentState = {
            status: 'UNKNOWN',
            canShowPersonalizedAds: false
        };
        initialized = false;
        listeners.clear();
    },

    /**
     * Set consent state for testing
     * @param {string} status - Consent status ('OBTAINED', 'NOT_REQUIRED', 'REQUIRED', 'UNKNOWN')
     * @param {boolean} canShowPersonalizedAds - Whether personalized ads can be shown
     */
    _setConsentState(status, canShowPersonalizedAds = null) {
        consentState.status = status;
        // If canShowPersonalizedAds is not explicitly set, derive from status
        if (canShowPersonalizedAds !== null) {
            consentState.canShowPersonalizedAds = canShowPersonalizedAds;
        } else {
            // Personalized ads allowed for OBTAINED and NOT_REQUIRED
            consentState.canShowPersonalizedAds = (status === 'OBTAINED' || status === 'NOT_REQUIRED');
        }
    },

    _getConsentState() {
        return { ...consentState };
    },

    _getBannerState() {
        return { ...bannerState };
    },

    _getInterstitialState() {
        return { ...interstitialState };
    },

    _getRewardedState() {
        return { ...rewardedState };
    },

    _isInitialized() {
        return initialized;
    }
};

module.exports = {
    AdMob,
    BannerAdSize,
    BannerAdPosition,
    BannerAdPluginEvents,
    InterstitialAdPluginEvents,
    RewardAdPluginEvents
};
