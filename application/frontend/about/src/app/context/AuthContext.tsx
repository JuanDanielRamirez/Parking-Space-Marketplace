"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

interface User {
  email: string;
  firstName?: string;
  lastName?: string;
  role?: 'renter' | 'owner' | 'admin';
}

interface AuthContextValue {
  user: User | null;
  signup: (user: User & { password: string }) => Promise<string | null>;
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const TOKEN_KEY = 'parkspace_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      fetch(`${API_URL}/me/`, {
        headers: { 'Authorization': `Bearer ${token}` },
      })
        .then(res => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then(data => setUser({
          email: data.email,
          firstName: data.first_name,
          lastName: data.last_name,
          role: data.role,
        }))
        .catch(() => logout());
    }
  }, []);

  // signing up POST to backend, expect { token, user }
  const signup = async (newUser: User & { password: string }) => {
    try {
      const res = await fetch(`${API_URL}/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: newUser.firstName,
          last_name: newUser.lastName,
          email: newUser.email,
          password: newUser.password,
          role: newUser.role,
        }),
      });
      if (!res.ok) {
        const error = await res.json();
        return error.detail || "Signup failed";
      }
      const data = await res.json();
      localStorage.setItem(TOKEN_KEY, data.token);
      setUser({
        email: data.user.email,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        role: data.user.role,
      });
      return null;
    } catch (e) {
      return "Signup failed";
    }
  };

  // for login POST to backend, expect { token, user }
  const login = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_URL}/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const error = await res.json();
        return error.detail || "Login failed";
      }
      const data = await res.json();
      localStorage.setItem(TOKEN_KEY, data.token);
      setUser({
        email: data.user.email,
        firstName: data.user.first_name,
        lastName: data.user.last_name,
        role: data.user.role,
      });
      return null;
    } catch (e) {
      return "Login failed";
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
