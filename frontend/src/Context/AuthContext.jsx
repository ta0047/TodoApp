import React from 'react'
import { createContext, useEffect, useState } from 'react'
import axios from 'axios';

export const AuthContext = createContext();

export const AuthContextApi = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true)

  const refreshToken = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const response = await axios.post('http://localhost:3000/api/user/refresh', {}, { headers });
      const newToken = response.data.token;
      localStorage.setItem('token', newToken);
      setUser({ token: newToken });
      return newToken;
    } catch (error) {
      console.error('Token refresh failed:', error);
      localStorage.removeItem('token');
      setUser(null);
      throw error;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setUser({ token })
    }
    setLoading(false);
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser, refreshToken }} >
      {!loading && children}
    </AuthContext.Provider>
  );
}
