import React, { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import axios from 'axios';

const Dashboard = () => {
  const { user, logout, isLoading } = useAuth0();
  const [userData, setUserData] = useState(null);
  const [dbLoading, setDbLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

  // Save user data to MongoDB when user logs in
  useEffect(() => {
    const saveUserToDatabase = async () => {
      if (user) {
        try {
          setDbLoading(true);
          
          const response = await axios.post(`${API_BASE_URL}/api/users`, {
            auth0Id: user.sub,
            name: user.name,
            email: user.email,
            picture: user.picture
          });

          if (response.data.success) {
            setUserData(response.data.user);
            console.log('User saved to database:', response.data.user);
          }
        } catch (error) {
          console.error('Error saving user to database:', error);
          setError('Failed to save user data');
        } finally {
          setDbLoading(false);
        }
      }
    };

    saveUserToDatabase();
  }, [user, API_BASE_URL]);

  const handleLogout = () => {
    logout({
      logoutParams: {
        returnTo: window.location.origin
      }
    });
  };

  if (isLoading || dbLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>{isLoading ? 'Loading...' : 'Saving user data...'}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-message">
          <h3>⚠️ Error</h3>
          <p>{error}</p>
          <p>Using Auth0 data instead.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to your secure area!</p>
      </div>

      {user && (
        <div className="profile-info">
          <h3>Profile Information</h3>
          
          {user.picture && (
            <img 
              src={user.picture} 
              alt="Profile" 
              className="profile-picture"
            />
          )}
          
          <div className="user-details">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>User ID:</strong> {user.sub}</p>
            
            {userData && (
              <>
                <p><strong>Last Login:</strong> {new Date(userData.lastLogin).toLocaleString()}</p>
                <p><strong>Login Count:</strong> {userData.loginCount}</p>
                <p><strong>Member Since:</strong> {new Date(userData.createdAt).toLocaleDateString()}</p>
                <p><strong>Database ID:</strong> {userData.id}</p>
              </>
            )}
          </div>
        </div>
      )}

      <div className="dashboard-actions">
        <button 
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <h3>Your Dashboard Content</h3>
        <div className="content-grid">
          <div className="content-card">
            <h4>Database Status</h4>
            <p>✅ Connected to MongoDB</p>
            <p>📊 User data saved successfully</p>
            {userData && (
              <p>🔢 Login #{userData.loginCount}</p>
            )}
          </div>
          <div className="content-card">
            <h4>Account Status</h4>
            <p>✅ Account Active</p>
            <p>🔒 Secure Session</p>
            <p>🛡️ Auth0 Protected</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;