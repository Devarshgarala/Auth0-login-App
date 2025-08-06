import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';

const Login = () => {
  const { loginWithRedirect, isLoading } = useAuth0();

  const handleLogin = () => {
    loginWithRedirect();
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <h2>Welcome Back!</h2>
        <p>Please sign in to your account</p>
      </div>
      
      <div className="login-form">
        <div className="login-icon">
          <svg 
            width="60" 
            height="60" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" 
              stroke="#667eea" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <circle 
              cx="12" 
              cy="7" 
              r="4" 
              stroke="#667eea" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>
        
        <button 
          className="btn btn-primary login-btn"
          onClick={handleLogin}
          disabled={isLoading}
          style={{ width: '100%', marginTop: '20px' }}
        >
          {isLoading ? 'Signing in...' : 'Sign In with Auth0'}
        </button>
        
        <div className="login-footer">
          <p style={{ marginTop: '20px', color: '#666', fontSize: '14px' }}>
            Secure login powered by Auth0
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;