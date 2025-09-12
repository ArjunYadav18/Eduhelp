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
    switch (activeTab) {
      case 'home':
        return <Hero setActiveTab={setActiveTab} user={user} />;
      case 'auth':
        return <Auth setUser={setUser} setActiveTab={setActiveTab} />;
      
      // --- Protected Routes Logic ---
      // For each protected tab, we check if the `user` object exists.
      // If it does, we show the component. If not, we show the Auth form.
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
      {/* ensure Home/Hero can navigate via the app state */}
      {/* if Hero is rendered by renderContent it will receive setActiveTab via the switch below */}
    </div>
  );
}

export default App;