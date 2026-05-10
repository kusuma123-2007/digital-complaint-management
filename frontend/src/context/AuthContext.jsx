import React, { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If we have a user in local storage, check if token is valid
    const checkUser = async () => {
      if (user?.token) {
        try {
          // Simply check getMe
          const res = await api.get('/auth/me');
          if (res.data.success) {
            // Token is still valid
            setLoading(false);
          } else {
            logout();
          }
        } catch (error) {
          logout();
        }
      } else {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success) {
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
    }
    return res.data;
  };

  const register = async (name, email, password, ageCategory) => {
    const res = await api.post('/auth/register', { name, email, password, ageCategory });
    if (res.data.success) {
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
    }
    return res.data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
