import React, { useState, useEffect } from 'react';
import Auth from './Auth';
import Dashboard from './Dashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setIsAuthenticated(true);
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="app-container">
        <Auth onLoginSuccess={() => setIsAuthenticated(true)} />
      </div>
    );
  }

  return (
    <div className="app-container" style={{ width: '100vw', display: 'flex', justifyContent: 'center' }}>
      <Dashboard />
    </div>
  );
}

export default App;
