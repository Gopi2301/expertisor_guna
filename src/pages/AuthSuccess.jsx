// src/pages/AuthSuccess.jsx

import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const AuthSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    // --- 1. Extract Tokens from the URL ---
    const appToken = searchParams.get('appToken');
    // ✅ FIX: The server sends the Graphy token with the parameter name 'ssoToken'.
    // We must get the correct parameter here.
    const ssoToken = searchParams.get('ssoToken');

    // --- 2. Validate and Store Tokens ---
    // Check if both required tokens are present in the URL.
    if (appToken && ssoToken) {
      
      // We will store the tokens with consistent names in localStorage for easier use elsewhere.
      // The `ssoToken` from the URL will be stored as `graphyToken`.
      const userInfo = {
        appToken: appToken,
        graphyToken: ssoToken, // Store the ssoToken as graphyToken
      };

      localStorage.setItem('userInfo', JSON.stringify(userInfo));

      // --- 3. Redirect to Homepage ---
      navigate('/', { replace: true });
      window.location.reload();

    } else {
      // --- 4. Handle Failure ---
      console.error("AuthSuccess page reached without 'appToken' or 'ssoToken' URL parameters.");
      navigate('/?error=auth_failed', { replace: true });
    }
  }, [searchParams, navigate]);

  // --- 5. Render a Loading State ---
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontFamily: 'sans-serif',
      color: 'white',
      backgroundColor: 'black'
    }}>
      <h2>Finalizing Login...</h2>
      <p>Please wait, you will be redirected shortly.</p>
    </div>
  );
};

export default AuthSuccess;