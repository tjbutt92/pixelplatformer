/**
 * Property-Based Tests for Consent Manager Module
 * 
 * Tests the consent-based ad personalization functionality using fast-check
 * to verify properties hold across all valid consent states.
 * 
 * @module tests/consent-manager.property.test
 */

import fc from 'fast-check';

// We'll dynamically import the modules in each test to ensure fresh state
let AdMob;
let consentManager;
let adBridge;

// Valid consent statuses
const CONSENT_STATUSES = ['OBTAINED', 'NOT_REQUIRED', 'REQUIRED', 'UNKNOWN'];

// Consent statuses that allow personalized ads
const PERSONALIZED_ADS_ALLOWED_STATUSES = ['OBTAINED', 'NOT_REQUIRED'];

// Consent statuses that require non-personalized ads
const NON_PERSONALIZED_ADS_STATUSES = ['REQUIRED', 'UNKNOWN'];

// Reset mocks and re-import modules before each test
beforeEach(async () => {
    // Reset Jest module cache to get fresh module state
    jest.resetModules();
    
    // Re-import the mock
    const admobMock = await import('@capacitor-community/admob');
    AdMob = admobMock.AdMob;
    AdMob._reset();
    
    // Re-import the consent manager with fresh state
    consentManager = await import('../consent-manager.js');
    
    // Re-import the ad bridge with fresh state
    adBridge = await import('../ad-bridge.js');
});

describe('Consent Manager Property Tests', () => {
    /**
     * Feature: android-app-conversion, Property 11: Consent-Based Ad Personalization
     * 
     * *For any* ad request after a user has declined personalized ads consent,
     * the request SHALL specify non-personalized ads only.
     * 
     * **Validates: Requirements 10.7**
     */
    describe('Property 11: Consent-Based Ad Personalization', () => {
        test('canShowPersonalizedAds returns correct value based on consent status', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constantFrom(...CONSENT_STATUSES),
                    async (consentStatus) => {
                        // Reset state
                        AdMob._reset();
                        jest.resetModules();
                        
                        // Re-import with fresh state
                        const admobMock = await import('@capacitor-community/admob');
                        const AdMobFresh = admobMock.AdMob;
                        
                        // Set up mock with consent status
                        AdMobFresh._setConsentState(consentStatus);
                        
                        // Re-import consent manager with fresh state
                        const cm = await import('../consent-manager.js');
                        
                        // Initialize consent manager (this will call requestConsentInfo)
                        await cm.initialize();
                        
                        // Check canShowPersonalizedAds
                        const canShowPersonalized = cm.canShowPersonalizedAds();
                        
                        // Verify: personalized ads allowed only for OBTAINED and NOT_REQUIRED
                        const expectedPersonalized = PERSONALIZED_ADS_ALLOWED_STATUSES.includes(consentStatus);
                        expect(canShowPersonalized).toBe(expectedPersonalized);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('npa flag is inverse of canShowPersonalizedAds for banner ads', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constantFrom(...CONSENT_STATUSES),
                    async (consentStatus) => {
                        // Reset state
                        AdMob._reset();
                        jest.resetModules();
                        
                        // Re-import with fresh state
                        const admobMock = await import('@capacitor-community/admob');
                        const AdMobFresh = admobMock.AdMob;
                        
                        // Set up mock with consent status
                        AdMobFresh._setConsentState(consentStatus);
                        
                        // Re-import ad bridge with fresh state
                        const ab = await import('../ad-bridge.js');
                        
                        // Initialize ad bridge (this initializes consent manager internally)
                        await ab.initialize({ testMode: true });
                        
                        // Show banner to capture the npa flag
                        await ab.showBanner();
                        
                        // Get the banner options that were passed to AdMob
                        const bannerState = AdMobFresh._getBannerState();
                        const npaFlag = bannerState.options?.npa;
                        
                        // Verify: npa should be true when personalized ads are NOT allowed
                        const canShowPersonalized = PERSONALIZED_ADS_ALLOWED_STATUSES.includes(consentStatus);
                        const expectedNpa = !canShowPersonalized;
                        
                        expect(npaFlag).toBe(expectedNpa);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('npa flag is inverse of canShowPersonalizedAds for interstitial ads', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constantFrom(...CONSENT_STATUSES),
                    async (consentStatus) => {
                        // Reset state
                        AdMob._reset();
                        jest.resetModules();
                        
                        // Re-import with fresh state
                        const admobMock = await import('@capacitor-community/admob');
                        const AdMobFresh = admobMock.AdMob;
                        
                        // Set up mock with consent status
                        AdMobFresh._setConsentState(consentStatus);
                        
                        // Re-import ad bridge with fresh state
                        const ab = await import('../ad-bridge.js');
                        
                        // Initialize ad bridge (this prepares interstitial internally)
                        await ab.initialize({ testMode: true });
                        
                        // Get the interstitial options that were passed to AdMob
                        const interstitialState = AdMobFresh._getInterstitialState();
                        const npaFlag = interstitialState.options?.npa;
                        
                        // Verify: npa should be true when personalized ads are NOT allowed
                        const canShowPersonalized = PERSONALIZED_ADS_ALLOWED_STATUSES.includes(consentStatus);
                        const expectedNpa = !canShowPersonalized;
                        
                        expect(npaFlag).toBe(expectedNpa);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('npa flag is inverse of canShowPersonalizedAds for rewarded ads', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constantFrom(...CONSENT_STATUSES),
                    async (consentStatus) => {
                        // Reset state
                        AdMob._reset();
                        jest.resetModules();
                        
                        // Re-import with fresh state
                        const admobMock = await import('@capacitor-community/admob');
                        const AdMobFresh = admobMock.AdMob;
                        
                        // Set up mock with consent status
                        AdMobFresh._setConsentState(consentStatus);
                        
                        // Re-import ad bridge with fresh state
                        const ab = await import('../ad-bridge.js');
                        
                        // Initialize ad bridge (this prepares rewarded ad internally)
                        await ab.initialize({ testMode: true });
                        
                        // Get the rewarded ad options that were passed to AdMob
                        const rewardedState = AdMobFresh._getRewardedState();
                        const npaFlag = rewardedState.options?.npa;
                        
                        // Verify: npa should be true when personalized ads are NOT allowed
                        const canShowPersonalized = PERSONALIZED_ADS_ALLOWED_STATUSES.includes(consentStatus);
                        const expectedNpa = !canShowPersonalized;
                        
                        expect(npaFlag).toBe(expectedNpa);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('declined consent (REQUIRED status) always results in non-personalized ads', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constant('REQUIRED'),
                    async (consentStatus) => {
                        // Reset state
                        AdMob._reset();
                        jest.resetModules();
                        
                        // Re-import with fresh state
                        const admobMock = await import('@capacitor-community/admob');
                        const AdMobFresh = admobMock.AdMob;
                        
                        // Set up mock with REQUIRED status (consent not obtained)
                        AdMobFresh._setConsentState(consentStatus);
                        
                        // Re-import ad bridge with fresh state
                        const ab = await import('../ad-bridge.js');
                        
                        // Initialize ad bridge
                        await ab.initialize({ testMode: true });
                        
                        // Show banner
                        await ab.showBanner();
                        
                        // Verify all ad types have npa: true
                        const bannerState = AdMobFresh._getBannerState();
                        const interstitialState = AdMobFresh._getInterstitialState();
                        const rewardedState = AdMobFresh._getRewardedState();
                        
                        expect(bannerState.options?.npa).toBe(true);
                        expect(interstitialState.options?.npa).toBe(true);
                        expect(rewardedState.options?.npa).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('UNKNOWN consent status always results in non-personalized ads', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constant('UNKNOWN'),
                    async (consentStatus) => {
                        // Reset state
                        AdMob._reset();
                        jest.resetModules();
                        
                        // Re-import with fresh state
                        const admobMock = await import('@capacitor-community/admob');
                        const AdMobFresh = admobMock.AdMob;
                        
                        // Set up mock with UNKNOWN status
                        AdMobFresh._setConsentState(consentStatus);
                        
                        // Re-import ad bridge with fresh state
                        const ab = await import('../ad-bridge.js');
                        
                        // Initialize ad bridge
                        await ab.initialize({ testMode: true });
                        
                        // Show banner
                        await ab.showBanner();
                        
                        // Verify all ad types have npa: true
                        const bannerState = AdMobFresh._getBannerState();
                        const interstitialState = AdMobFresh._getInterstitialState();
                        const rewardedState = AdMobFresh._getRewardedState();
                        
                        expect(bannerState.options?.npa).toBe(true);
                        expect(interstitialState.options?.npa).toBe(true);
                        expect(rewardedState.options?.npa).toBe(true);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('OBTAINED consent status allows personalized ads (npa: false)', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constant('OBTAINED'),
                    async (consentStatus) => {
                        // Reset state
                        AdMob._reset();
                        jest.resetModules();
                        
                        // Re-import with fresh state
                        const admobMock = await import('@capacitor-community/admob');
                        const AdMobFresh = admobMock.AdMob;
                        
                        // Set up mock with OBTAINED status
                        AdMobFresh._setConsentState(consentStatus);
                        
                        // Re-import ad bridge with fresh state
                        const ab = await import('../ad-bridge.js');
                        
                        // Initialize ad bridge
                        await ab.initialize({ testMode: true });
                        
                        // Show banner
                        await ab.showBanner();
                        
                        // Verify all ad types have npa: false
                        const bannerState = AdMobFresh._getBannerState();
                        const interstitialState = AdMobFresh._getInterstitialState();
                        const rewardedState = AdMobFresh._getRewardedState();
                        
                        expect(bannerState.options?.npa).toBe(false);
                        expect(interstitialState.options?.npa).toBe(false);
                        expect(rewardedState.options?.npa).toBe(false);
                    }
                ),
                { numRuns: 100 }
            );
        });

        test('NOT_REQUIRED consent status allows personalized ads (npa: false)', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constant('NOT_REQUIRED'),
                    async (consentStatus) => {
                        // Reset state
                        AdMob._reset();
                        jest.resetModules();
                        
                        // Re-import with fresh state
                        const admobMock = await import('@capacitor-community/admob');
                        const AdMobFresh = admobMock.AdMob;
                        
                        // Set up mock with NOT_REQUIRED status
                        AdMobFresh._setConsentState(consentStatus);
                        
                        // Re-import ad bridge with fresh state
                        const ab = await import('../ad-bridge.js');
                        
                        // Initialize ad bridge
                        await ab.initialize({ testMode: true });
                        
                        // Show banner
                        await ab.showBanner();
                        
                        // Verify all ad types have npa: false
                        const bannerState = AdMobFresh._getBannerState();
                        const interstitialState = AdMobFresh._getInterstitialState();
                        const rewardedState = AdMobFresh._getRewardedState();
                        
                        expect(bannerState.options?.npa).toBe(false);
                        expect(interstitialState.options?.npa).toBe(false);
                        expect(rewardedState.options?.npa).toBe(false);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});
