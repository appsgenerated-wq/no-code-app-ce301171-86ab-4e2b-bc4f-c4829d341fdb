import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import './index.css';

/**
 * Main application component.
 * Handles user authentication, data fetching, and screen routing.
 */
function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [monkeys, setMonkeys] = useState([]);
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [backendConnected, setBackendConnected] = useState(false);
  const manifest = new Manifest();

  useEffect(() => {
    // Test backend connection on app start
    const testConnection = async () => {
      try {
        const response = await fetch('/api/health');
        if (response.ok) {
          console.log('✅ [APP] Backend connection successful.');
          setBackendConnected(true);
          // Check if a user is already logged in
          manifest.from('User').me()
            .then(userData => {
              if (userData) {
                setCurrentUser(userData);
                setCurrentScreen('dashboard');
              }
            })
            .catch(() => setCurrentUser(null));
        } else {
          throw new Error('Backend not responding');
        }
      } catch (error) {
        console.error('❌ [APP] Backend connection failed:', error);
        setBackendConnected(false);
      }
    };
    
    testConnection();
  }, []);

  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      const userData = await manifest.from('User').me();
      setCurrentUser(userData);
      setCurrentScreen('dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setCurrentUser(null);
    setMonkeys([]);
    setCurrentScreen('landing');
  };

  const loadMonkeys = async () => {
    try {
      const response = await manifest.from('Monkey').find({ 
        include: ['researcher'],
        sort: { createdAt: 'desc' } 
      });
      setMonkeys(response.data);
    } catch (error) {
      console.error('Failed to load monkeys:', error);
    }
  };

  const createMonkey = async (monkeyData) => {
    try {
      const newMonkey = await manifest.from('Monkey').create(monkeyData);
      // Refetch all monkeys to get the latest list including the new one
      await loadMonkeys();
    } catch (error) {
      console.error('Failed to create monkey:', error);
      alert('Failed to create monkey. Please check the form and try again.');
    }
  };

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className={`text-sm font-medium ${backendConnected ? 'text-gray-700' : 'text-red-700'}`}>
          {backendConnected ? 'Backend Connected' : 'Connection Failed'}
        </span>
      </div>
      
      {currentScreen === 'landing' ? (
        <LandingPage onLogin={handleLogin} />
      ) : (
        <DashboardPage 
          user={currentUser} 
          monkeys={monkeys} 
          onLogout={handleLogout} 
          onLoadMonkeys={loadMonkeys}
          onCreateMonkey={createMonkey}
        />
      )}
    </div>
  );
}

export default App;
