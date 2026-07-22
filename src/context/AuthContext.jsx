import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { loginApi, meApi, registerApi } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setAuthLoading(true);
    try {
      const response = await loginApi({ email, password });
      setToken(response.token);
      setUser({
        _id: response._id,
        name: response.name,
        email: response.email,
        role: response.role,
      });
      return response;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setAuthLoading(true);
    try {
      const response = await registerApi({ name, email, password });
      setToken(response.token);
      setUser({
        _id: response._id,
        name: response.name,
        email: response.email,
        role: response.role,
      });
      return response;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!token) {
      return null;
    }
    const profile = await meApi(token);
    setUser(profile);
    return profile;
  }, [token]);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({
    token,
    user,
    authLoading,
    isAuthenticated: Boolean(token),
    login,
    register,
    refreshProfile,
    logout,
  }), [token, user, authLoading, login, register, refreshProfile, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit etre utilise dans AuthProvider.');
  }
  return context;
}
