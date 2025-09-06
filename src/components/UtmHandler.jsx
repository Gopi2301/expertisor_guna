import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { preserveUtmParams, getUtmParams } from '../utils/urlUtils';
import { setupUtmLinkObserver } from '../utils/enchanceLinks';

/**
 * Component that handles UTM parameter preservation and management
 * Should be placed near the root of your application
 */
const UtmHandler = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    // Save UTM parameters to localStorage when they're present in the URL
    const params = getUtmParams();
    if (Object.keys(params).length > 0) {
      preserveUtmParams();
    }
    
    // Set up link enhancement
    const observer = setupUtmLinkObserver();
    
    // Clean up observer on unmount
    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [location.search]); // Run when URL search params change

  return children;
};

export default UtmHandler;
