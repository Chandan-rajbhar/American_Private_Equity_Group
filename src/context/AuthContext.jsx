import React, { createContext, useContext, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  const login = async (credentials) => {
    setAuthLoading(true);
    try {
      const result = await authService.login(credentials);
      setUser(result.user);
      return result.user;
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (payload) => {
    setAuthLoading(true);
    try {
      const result = await authService.register(payload);
      setUser(result.user);
      return result.user;
    } finally {
      setAuthLoading(false);
    }
  };

  const enterPreview = () => {
    setUser({
      id: 'demo-guest',
      name: 'Valued Partner',
      email: 'partner@american-privateequity.demo',
      organization: 'Investor Preview (Demo)',
      phone: '(470) 795-8118',
      location: 'Atlanta, GA',
      role: 'Guest Preview',
      isDemoSession: true,
    });
  };

  const updateProfile = async (updates) => {
    setAuthLoading(true);
    try {
      const updated = await authService.updateProfile(user, updates);
      setUser(updated);
      return updated;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    try {
      await authService.logout();
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        authLoading,
        login,
        register,
        enterPreview,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
