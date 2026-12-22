import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PopularDestinations } from './components/PopularDestinations';
import { TirupatiHub } from './components/TirupatiHub';
import { InteractiveMap } from './components/InteractiveMap';
import { TravelPlanner } from './components/TravelPlanner';
import { EmergencySection } from './components/EmergencySection';
import { ReviewsSection } from './components/ReviewsSection';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';

function MainApp() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'destination' | 'planner' | 'nearby'
  const [selectedDestinationId, setSelectedDestinationId] = useState('tirupati');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleSelectDestination = (destId) => {
    setSelectedDestinationId(destId);
    setActiveTab('destination');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (query) => {
    setSelectedDestinationId('tirupati');
    setActiveTab('destination');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Navbar */}
      <Header
        onSelectDestination={handleSelectDestination}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero 
              onSearch={handleSearch} 
              onSelectDestination={handleSelectDestination} 
            />
            <PopularDestinations 
              onSelectDestination={handleSelectDestination} 
            />
            <TirupatiHub 
              onOpenMap={() => setActiveTab('nearby')}
              onOpenPlanner={() => setActiveTab('planner')}
            />
            <InteractiveMap />
            <ReviewsSection />
            <EmergencySection />
          </>
        )}

        {activeTab === 'destination' && (
          <TirupatiHub 
            onOpenMap={() => setActiveTab('nearby')}
            onOpenPlanner={() => setActiveTab('planner')}
          />
        )}

        {activeTab === 'planner' && (
          <TravelPlanner />
        )}

        {activeTab === 'nearby' && (
          <InteractiveMap />
        )}
      </main>

      {/* Footer */}
      <Footer 
        onSelectDestination={handleSelectDestination}
        setActiveTab={setActiveTab}
      />

      {/* User Login/Register Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </LanguageProvider>
  );
}
