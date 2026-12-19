import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('travelmate_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('travelmate_favs');
    return saved ? JSON.parse(saved) : ['att-1', 'att-2'];
  });

  const [savedItineraries, setSavedItineraries] = useState(() => {
    const saved = localStorage.getItem('travelmate_itineraries');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('travelmate_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('travelmate_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('travelmate_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('travelmate_itineraries', JSON.stringify(savedItineraries));
  }, [savedItineraries]);

  const login = (email, password) => {
    // Mock login or API integration
    const mockUser = {
      id: 'u-101',
      name: email.split('@')[0] || 'Traveler',
      email: email,
      token: 'jwt-token-sample-12345'
    };
    setUser(mockUser);
    return { success: true, user: mockUser };
  };

  const register = (name, email, password) => {
    const mockUser = {
      id: 'u-' + Date.now(),
      name,
      email,
      token: 'jwt-token-sample-' + Date.now()
    };
    setUser(mockUser);
    return { success: true, user: mockUser };
  };

  const logout = () => {
    setUser(null);
  };

  const toggleFavorite = (attractionId) => {
    setFavorites(prev => 
      prev.includes(attractionId) 
        ? prev.filter(id => id !== attractionId)
        : [...prev, attractionId]
    );
  };

  const saveItinerary = (itinerary) => {
    setSavedItineraries(prev => [itinerary, ...prev]);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      favorites,
      toggleFavorite,
      savedItineraries,
      saveItinerary
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
