import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Auth from './components/Auth';
import Resources from './components/Resources';
import Events from './components/Events';
import Profile from './components/Profile';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState(null);

  const renderContent = () => {
    if (!user && activeTab !== 'home' && activeTab !== 'auth') {
      return <Auth setUser={setUser} setActiveTab={setActiveTab} />;
    }

    switch (activeTab) {
      case 'home':
        return <Hero />;
      case 'auth':
        return <Auth setUser={setUser} setActiveTab={setActiveTab} />;
      case 'resources':
        return <Resources user={user} />;
      case 'events':
        return <Events user={user} />;
      case 'profile':
        return <Profile user={user} setUser={setUser} />;
      default:
        return <Hero />;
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