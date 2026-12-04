import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

/**
 * Global application state provider.
 * Manages user info, sessions, and app-wide settings.
 */
export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Jing Kai',
    role: 'doctor',
    notifications: 0
  });

  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);

  const value = {
    user,
    setUser,
    sessions,
    setSessions,
    currentSession,
    setCurrentSession
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
