import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Auth from './components/Auth';
import Resources from './components/Resources';
import Events from './components/Events';
import Profile from './components/Profile';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true); // prevent flicker / logout on refresh

  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/api/profile/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          // invalid/expired token -> remove it
          localStorage.removeItem('token');
          setUser(null);
        } else {
          const data = await res.json();
          setUser(data);
        }
      } catch (err) {
        console.error('Session restore error:', err);
        localStorage.removeItem('token');
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    restoreSession();
  }, []);

  const renderContent = () => {
    if (authLoading) return <div className="min-h-screen bg-gray-50" />;

    switch (activeTab) {
      case 'home':
        return <Hero setActiveTab={setActiveTab} user={user} />;
      case 'auth':
        return <Auth setUser={setUser} setActiveTab={setActiveTab} />;
      case 'resources':
        return user ? <Resources user={user} /> : <Auth setUser={setUser} setActiveTab={setActiveTab} />;
      case 'events':
        return user ? <Events user={user} /> : <Auth setUser={setUser} setActiveTab={setActiveTab} />;
      case 'profile':
        return user ? <Profile user={user} setUser={setUser} /> : <Auth setUser={setUser} setActiveTab={setActiveTab} />;
      default:
        return <Hero setActiveTab={setActiveTab} user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        setUser={setUser}
      />
      {renderContent()}
    </div>
  );
}

export default App;