import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('jwt_token') || '');
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user_info');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const isLoggedIn = !!token;

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      const jwtToken = response.data; // token string returned
      setToken(jwtToken);
      localStorage.setItem('jwt_token', jwtToken);

      const userInfo = { username: credentials.usernameOrEmail, role: 'ADMIN' };
      setUser(userInfo);
      localStorage.setItem('user_info', JSON.stringify(userInfo));

      return { success: true };
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed. Invalid credentials.';
      return { success: false, message: msg };
    }
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_info');
  };

  return (
    <AuthContext.Provider value={{ token, user, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
