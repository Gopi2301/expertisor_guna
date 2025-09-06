import { getPreservedUtmParams } from './urlUtils';

/**
 * Enhances all anchor tags on the page to preserve UTM parameters
 * Call this function after the page loads or after dynamic content is added
 */
export const enhanceLinksWithUtm = () => {
  if (typeof document === 'undefined') return;
  
  // Get all anchor tags that don't have a data-utm-enhanced attribute
  const links = document.querySelectorAll('a:not([data-utm-enhanced])');
  
  links.forEach(link => {
    // Skip if already enhanced or if it's an external link
    if (link.hasAttribute('data-utm-enhanced') || 
        link.hostname !== window.location.hostname ||
        link.getAttribute('target') === '_blank' ||
        link.getAttribute('href')?.startsWith('http') ||
        link.getAttribute('href')?.startsWith('//') ||
        !link.getAttribute('href')) {
      return;
    }
    
    // Mark as enhanced
    link.setAttribute('data-utm-enhanced', 'true');
    
    // Add click handler
    link.addEventListener('click', (e) => {
      // Only handle left clicks without modifier keys
      if (e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) {
        return;
      }
      
      const utmParams = getPreservedUtmParams();
      if (Object.keys(utmParams).length > 0) {
        e.preventDefault();
        const url = new URL(link.href);
        
        // Add UTM params if they don't already exist
        Object.entries(utmParams).forEach(([key, value]) => {
          if (!url.searchParams.has(key)) {
            url.searchParams.set(key, value);
          }
        });
        
        // Navigate to the new URL
        window.location.href = url.toString();
      }
    });
  });
};

/**
 * Sets up a MutationObserver to automatically enhance dynamically added links
 */
export const setupUtmLinkObserver = () => {
  if (typeof document === 'undefined') return;
  
  // Run once on page load
  enhanceLinksWithUtm();
  
  // Set up observer to handle dynamically added content
  const observer = new MutationObserver((mutations) => {
    let shouldEnhance = false;
    
    mutations.forEach((mutation) => {
      if (mutation.addedNodes.length) {
        shouldEnhance = true;
      }
    });
    
    if (shouldEnhance) {
      enhanceLinksWithUtm();
    }
  });
  
  // Start observing the document with the configured parameters
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  return observer;
};
