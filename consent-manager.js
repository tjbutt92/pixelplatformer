/**
 * Consent Manager Module
 * 
 * Handles GDPR consent collection using Google's User Messaging Platform (UMP)
 * through the @capacitor-community/admob plugin's consent APIs.
 * 
 * Features:
 * - Initialize and check consent status
 * - Request consent for users in GDPR regions (EEA)
 * - Track consent status for ad personalization decisions
 * 
 * @module consent-manager
 * 
 * **Validates: Requirements 10.5, 10.6, 10.7**
 */

import { AdMob } from '@capacitor-community/admob';

/**
 * Consent status types
 * @typedef {'OBTAINED' | 'NOT_REQUIRED' | 'REQUIRED' | 'UNKNOWN'} ConsentStatus
 */

// Internal consent state
let consentState = {
    initialized: false,
    status: 'UNKNOWN',
    canShowPersonalized: false
};

/**
 * Initializes the consent manager by checking the current consent status.
 * Should be called once when the app starts, before initializing ads.
 * 
 * @returns {Promise<void>}
 * 
 * **Validates: Requirements 10.5, 10.6**
 */
export async function initialize() {
    try {
        // Request consent info update to get current status
        const consentInfo = await AdMob.requestConsentInfo();
        
        // Map the consent info to our status types
        consentState.status = mapConsentStatus(consentInfo);
        consentState.canShowPersonalized = determinePersonalizedAdsAllowed(consentInfo);
        consentState.initialized = true;
        
        console.log('Consent manager initialized', {
            status: consentState.status,
            canShowPersonalized: consentState.canShowPersonalized
        });
    } catch (error) {
        console.error('Consent Manager Error:', error.message || error, error.stack || '');
        // Default to UNKNOWN status on failure - will use non-personalized ads
        consentState.status = 'UNKNOWN';
        consentState.canShowPersonalized = false;
        consentState.initialized = true;
    }
}

/**
 * Checks the current consent status.
 * 
 * @returns {Promise<ConsentStatus>} The current consent status
 * 
 * **Validates: Requirements 10.5, 10.6**
 */
export async function checkConsentStatus() {
    try {
        const consentInfo = await AdMob.requestConsentInfo();
        consentState.status = mapConsentStatus(consentInfo);
        consentState.canShowPersonalized = determinePersonalizedAdsAllowed(consentInfo);
        
        return consentState.status;
    } catch (error) {
        console.error('Consent Manager Error:', error.message || error, error.stack || '');
        return 'UNKNOWN';
    }
}

/**
 * Requests consent from the user if required (for GDPR regions).
 * Shows the consent form if consent is required and not yet obtained.
 * 
 * @returns {Promise<ConsentStatus>} The consent status after the request
 * 
 * **Validates: Requirements 10.5, 10.6**
 */
export async function requestConsentIfRequired() {
    try {
        // First, get the current consent info
        const consentInfo = await AdMob.requestConsentInfo();
        const currentStatus = mapConsentStatus(consentInfo);
        
        // If consent is required, show the consent form
        if (currentStatus === 'REQUIRED') {
            try {
                // Show the consent form
                const formResult = await AdMob.showConsentForm();
                
                // Update state based on form result
                consentState.status = mapConsentStatus(formResult);
                consentState.canShowPersonalized = determinePersonalizedAdsAllowed(formResult);
                
                console.log('Consent form completed', {
                    status: consentState.status,
                    canShowPersonalized: consentState.canShowPersonalized
                });
                
                return consentState.status;
            } catch (formError) {
                console.error('Consent Manager Error:', formError.message || formError, formError.stack || '');
                // If form fails, keep the REQUIRED status
                consentState.status = 'REQUIRED';
                consentState.canShowPersonalized = false;
                return 'REQUIRED';
            }
        }
        
        // Update state with current info
        consentState.status = currentStatus;
        consentState.canShowPersonalized = determinePersonalizedAdsAllowed(consentInfo);
        
        return consentState.status;
    } catch (error) {
        console.error('Consent Manager Error:', error.message || error, error.stack || '');
        // Default to non-personalized ads on failure
        consentState.status = 'UNKNOWN';
        consentState.canShowPersonalized = false;
        return 'UNKNOWN';
    }
}

/**
 * Determines if personalized ads can be shown based on consent status.
 * Returns false if consent is unknown, required but not obtained, or declined.
 * 
 * @returns {boolean} True if personalized ads can be shown
 * 
 * **Validates: Requirements 10.7**
 */
export function canShowPersonalizedAds() {
    return consentState.canShowPersonalized;
}

/**
 * Maps the AdMob consent info response to our ConsentStatus type.
 * 
 * @param {Object} consentInfo - The consent info from AdMob
 * @returns {ConsentStatus} The mapped consent status
 * @private
 */
function mapConsentStatus(consentInfo) {
    if (!consentInfo) {
        return 'UNKNOWN';
    }
    
    // The @capacitor-community/admob plugin returns consent status
    // with different possible values depending on the UMP SDK response
    const status = consentInfo.status || consentInfo.consentStatus;
    
    switch (status) {
        case 'OBTAINED':
        case 'obtained':
        case 1: // UMP SDK numeric value for OBTAINED
            return 'OBTAINED';
            
        case 'NOT_REQUIRED':
        case 'notRequired':
        case 'not_required':
        case 2: // UMP SDK numeric value for NOT_REQUIRED
            return 'NOT_REQUIRED';
            
        case 'REQUIRED':
        case 'required':
        case 3: // UMP SDK numeric value for REQUIRED
            return 'REQUIRED';
            
        default:
            return 'UNKNOWN';
    }
}

/**
 * Determines if personalized ads are allowed based on consent info.
 * 
 * @param {Object} consentInfo - The consent info from AdMob
 * @returns {boolean} True if personalized ads are allowed
 * @private
 */
function determinePersonalizedAdsAllowed(consentInfo) {
    if (!consentInfo) {
        return false;
    }
    
    const status = mapConsentStatus(consentInfo);
    
    // Personalized ads are allowed if:
    // - Consent was obtained (user agreed)
    // - Consent is not required (non-GDPR region)
    if (status === 'OBTAINED' || status === 'NOT_REQUIRED') {
        // Additionally check if the user specifically allowed personalized ads
        // The canShowAds and canShowPersonalizedAds properties may be available
        if (typeof consentInfo.canShowPersonalizedAds === 'boolean') {
            return consentInfo.canShowPersonalizedAds;
        }
        
        // If not explicitly set, assume personalized ads are allowed
        // when consent is obtained or not required
        return true;
    }
    
    // For REQUIRED or UNKNOWN status, default to non-personalized
    return false;
}

/**
 * Gets the current consent state for debugging/testing purposes.
 * 
 * @returns {Object} Current consent state
 */
export function getConsentState() {
    return { ...consentState };
}

/**
 * Checks if the consent manager has been initialized.
 * 
 * @returns {boolean} True if initialized
 */
export function isInitialized() {
    return consentState.initialized;
}

/**
 * Gets the current consent status without making a network request.
 * Uses the cached status from the last check.
 * 
 * @returns {ConsentStatus} The cached consent status
 */
export function getConsentStatus() {
    return consentState.status;
}

/**
 * Resets the consent state (useful for testing).
 * 
 * @returns {Promise<void>}
 */
export async function resetConsentState() {
    try {
        await AdMob.resetConsentInfo();
        consentState = {
            initialized: false,
            status: 'UNKNOWN',
            canShowPersonalized: false
        };
        console.log('Consent state reset');
    } catch (error) {
        console.error('Consent Manager Error:', error.message || error, error.stack || '');
    }
}

// Export the ConsentManager interface as a default object for convenience
export default {
    initialize,
    checkConsentStatus,
    requestConsentIfRequired,
    canShowPersonalizedAds,
    getConsentState,
    isInitialized,
    getConsentStatus,
    resetConsentState
};
