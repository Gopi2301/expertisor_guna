import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { getPreservedUtmParams } from '../utils/urlUtils';

/**
 * A custom Link component that automatically preserves UTM parameters
 * Usage: <UtmLink to="/some-path">Link text</UtmLink>
 */
const UtmLink = ({ to, children, ...props }) => {
  const location = useLocation();
  const isExternal = typeof to === 'string' && (to.startsWith('http') || to.startsWith('//'));
  
  // Get preserved UTM parameters
  const utmParams = getPreservedUtmParams();
  
  // If it's an external link or no UTM params, render a normal link
  if (isExternal || Object.keys(utmParams).length === 0) {
    return isExternal ? (
      <a href={to} {...props} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <RouterLink to={to} {...props}>
        {children}
      </RouterLink>
    );
  }
  
  // For internal links with UTM parameters
  return (
    <RouterLink
      to={{
        pathname: to,
        search: new URLSearchParams(utmParams).toString(),
        state: { from: location.pathname }
      }}
      {...props}
    >
      {children}
    </RouterLink>
  );
};

export default UtmLink;
