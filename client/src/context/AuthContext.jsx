import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('incant_user');
    const token = localStorage.getItem('incant_token');
    if (stored && token) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('incant_user');
        localStorage.removeItem('incant_token');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    localStorage.setItem('incant_token', data.token);
    localStorage.setItem('incant_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const signup = async (email, password) => {
    const data = await authService.signup(email, password);
    localStorage.setItem('incant_token', data.token);
    localStorage.setItem('incant_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  // Used by Google OAuth callback to set the user from a token
  const loginWithToken = async (token) => {
    localStorage.setItem('incant_token', token);
    const user = await authService.getMe(token);
    localStorage.setItem('incant_user', JSON.stringify(user));
    setUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('incant_token');
    localStorage.removeItem('incant_user');
    setUser(null);
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    localStorage.setItem('incant_user', JSON.stringify(updated));
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, loginWithToken, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
