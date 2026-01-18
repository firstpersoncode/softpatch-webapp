/**
 * Google Analytics & Tag Manager Tracking Utilities
 * 
 * This file provides helper functions to track custom events using Google Analytics 4
 * and Google Tag Manager. All events are sent to the dataLayer.
 */

/**
 * Send a custom event to Google Analytics via dataLayer
 * @param {string} eventName - The name of the event
 * @param {object} eventParams - Additional parameters for the event
 */
export const trackEvent = (eventName, eventParams = {}) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...eventParams,
    });
  }
};

/**
 * Track successful user registration
 * @param {string} userType - Type of user ('talent' or 'recruiter')
 * @param {string} method - Registration method ('email', 'google', etc.)
 * @param {string} userId - User ID (optional, for better tracking)
 */
export const trackRegistration = (userType, method = 'email', userId = null) => {
  trackEvent('sign_up', {
    method,
    user_type: userType,
    user_id: userId,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track failed user registration
 * @param {string} userType - Type of user ('talent' or 'recruiter')
 * @param {string} method - Registration method ('email', 'google', etc.)
 * @param {string} errorType - Type of error (e.g., 'validation_error', 'server_error', 'duplicate_email')
 * @param {string} errorMessage - Error message (optional)
 */
export const trackRegistrationFailure = (
  userType,
  method = 'email',
  errorType = 'unknown',
  errorMessage = null
) => {
  trackEvent('sign_up_failed', {
    method,
    user_type: userType,
    error_type: errorType,
    error_message: errorMessage,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track user sign in
 * @param {string} userType - Type of user ('talent' or 'recruiter')
 * @param {string} method - Sign in method ('email', 'google', etc.)
 * @param {string} userId - User ID (optional)
 */
export const trackSignIn = (userType, method = 'email', userId = null) => {
  trackEvent('login', {
    method,
    user_type: userType,
    user_id: userId,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track job application submission
 * @param {string} jobId - ID of the job
 * @param {string} jobTitle - Title of the job
 * @param {string} userId - User ID
 */
export const trackJobApplication = (jobId, jobTitle, userId = null) => {
  trackEvent('job_application', {
    job_id: jobId,
    job_title: jobTitle,
    user_id: userId,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track failed job application
 * @param {string} jobId - ID of the job
 * @param {string} jobTitle - Title of the job
 * @param {string} errorType - Type of error
 * @param {string} errorMessage - Error message (optional)
 * @param {string} userId - User ID
 */
export const trackJobApplicationFailure = (
  jobId,
  jobTitle,
  errorType = 'unknown',
  errorMessage = null,
  userId = null
) => {
  trackEvent('job_application_failed', {
    job_id: jobId,
    job_title: jobTitle,
    error_type: errorType,
    error_message: errorMessage,
    user_id: userId,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track page view (automatically handled by GTM, but can be called manually if needed)
 * @param {string} pagePath - Path of the page
 * @param {string} pageTitle - Title of the page
 */
export const trackPageView = (pagePath, pageTitle) => {
  trackEvent('page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track custom conversion events
 * @param {string} conversionName - Name of the conversion
 * @param {object} conversionData - Additional conversion data
 */
export const trackConversion = (conversionName, conversionData = {}) => {
  trackEvent('conversion', {
    conversion_name: conversionName,
    ...conversionData,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track email verification
 * @param {string} userType - Type of user ('talent' or 'recruiter')
 * @param {boolean} success - Whether verification was successful
 */
export const trackEmailVerification = (userType, success = true) => {
  trackEvent(success ? 'email_verified' : 'email_verification_failed', {
    user_type: userType,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Track search actions
 * @param {string} searchType - Type of search ('jobs', 'talents', etc.)
 * @param {string} searchTerm - Search term used
 * @param {number} resultsCount - Number of results returned
 */
export const trackSearch = (searchType, searchTerm, resultsCount = 0) => {
  trackEvent('search', {
    search_type: searchType,
    search_term: searchTerm,
    results_count: resultsCount,
    timestamp: new Date().toISOString(),
  });
};
