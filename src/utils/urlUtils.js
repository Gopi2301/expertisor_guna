/**
 * Extracts UTM parameters from the current URL
 * @returns {Object} Object containing UTM parameters
 */
export const getUtmParams = () => {
    if (typeof window === 'undefined') return {};
    
    const params = new URLSearchParams(window.location.search);
    const utmParams = {};
    
    // List of UTM parameters we want to track
    const utmKeys = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'gclid', // Google Click Identifier
      'fbclid', // Facebook Click Identifier
      'msclkid', // Microsoft Click Identifier
    ];
    
    // Extract UTM parameters
    utmKeys.forEach(key => {
      const value = params.get(key);
      if (value) {
        utmParams[key] = value;
      }
    });
    
    return utmParams;
  };
  
  /**
   * Preserves UTM parameters in localStorage
   */
  export const preserveUtmParams = () => {
    if (typeof window === 'undefined') return;
    
    const utmParams = getUtmParams();
    
    // Only store if we have UTM parameters
    if (Object.keys(utmParams).length > 0) {
      localStorage.setItem('utm_params', JSON.stringify(utmParams));
    }
  };
  
  /**
   * Gets preserved UTM parameters from localStorage
   * @returns {Object} Stored UTM parameters
   */
  export const getPreservedUtmParams = () => {
    if (typeof window === 'undefined') return {};
    
    try {
      const storedParams = localStorage.getItem('utm_params');
      return storedParams ? JSON.parse(storedParams) : {};
    } catch (e) {
      console.error('Error parsing stored UTM params:', e);
      return {};
    }
  };
  
  /**
   * Appends UTM parameters to a URL
   * @param {string} url - The original URL
   * @param {Object} params - Parameters to append
   * @returns {string} URL with appended parameters
   */
  export const appendUtmParams = (url, params) => {
    if (!url || !params || Object.keys(params).length === 0) return url;
    
    try {
      const urlObj = new URL(url, window.location.origin);
      const searchParams = new URLSearchParams(urlObj.search);
      
      // Add UTM parameters if they don't already exist in the URL
      Object.entries(params).forEach(([key, value]) => {
        if (!searchParams.has(key) && value) {
          searchParams.append(key, value);
        }
      });
      
      urlObj.search = searchParams.toString();
      return urlObj.toString();
    } catch (e) {
      console.error('Error appending UTM params:', e);
      return url;
    }
  };
  
  /**
   * Gets the current URL with UTM parameters
   * @returns {string} Current URL with UTM parameters
   */
  export const getCurrentUrlWithUtm = () => {
    if (typeof window === 'undefined') return '';
    
    const currentUrl = new URL(window.location.href);
    const utmParams = getUtmParams();
    
    // If already has UTM params, return current URL
    if (Object.keys(utmParams).length > 0) {
      return currentUrl.toString();
    }
    
    // Otherwise, append preserved UTM params
    const preservedParams = getPreservedUtmParams();
    return appendUtmParams(currentUrl.toString(), preservedParams);
  };
  
