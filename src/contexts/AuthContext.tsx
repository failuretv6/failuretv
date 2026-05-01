import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { db } from '../services/db';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string) => Promise<boolean>;
  signup: (userData: Omit<UserProfile, 'id' | 'createdAt' | 'rating' | 'verified'>) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = db.auth.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = async (email: string) => {
    const loggedInUser = db.auth.login(email);
    if (loggedInUser) {
      setUser(loggedInUser);
      return true;
    }
    return false;
  };

  const signup = async (userData: Omit<UserProfile, 'id' | 'createdAt' | 'rating' | 'verified'>) => {
    const newUser: UserProfile = {
      ...userData,
      id: `u_${Date.now()}`,
      createdAt: Date.now(),
      rating: 0,
      verified: false
    };
    db.users.add(newUser);
    db.auth.setCurrentUser(newUser);
    setUser(newUser);
  };

  const logout = () => {
    db.auth.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
