import { createContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async () => {
    try {
      const user = await apiRequest('/api/auth/profile/');
      setIsAuthenticated(true);
      setAdminUser(user);
    } catch {
      setIsAuthenticated(false);
      setAdminUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const login = async (username, password) => {
    await apiRequest('/api/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    await loadProfile();
    return { success: true };
  };

  const register = async () => {
    throw new Error('Admin registration is not enabled in backend yet.');
  };

  const logout = async () => {
    try {
      await apiRequest('/api/auth/logout/', { method: 'POST' });
    } finally {
      setIsAuthenticated(false);
      setAdminUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, adminUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
