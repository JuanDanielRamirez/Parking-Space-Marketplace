'use client';

import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

type User = {
  user_id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  role?: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  accessToken: string | null;
  login: (email: string, password: string) => Promise<string | null>;
  signup: (data: {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    role: string;
  }) => Promise<string | null>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // token handling
  const ACCESS_TOKEN_KEY = "access_token";
  const USER_KEY = "user_data";

  // Load from storage
  useEffect(() => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  const userRaw = localStorage.getItem(USER_KEY);
  if (token && userRaw) {
    setUser(JSON.parse(userRaw));
    setAccessToken(token);
  } else {
    setUser(null);
    setAccessToken(null);
  }
  setIsLoading(false);
}, []);

  // useEffect(() => {
  //   const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  //   const userRaw = localStorage.getItem(USER_KEY);
  //   if (token && userRaw) {
  //     setUser(JSON.parse(userRaw));
  //   }
  //   setIsLoading(false);
  //   setAccessToken(token);
  // }, []);

  // Signup
  const signup: AuthContextType["signup"] = async (data) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${API}/register/`, data);
      localStorage.setItem(ACCESS_TOKEN_KEY, res.data.access);
      localStorage.setItem(USER_KEY, JSON.stringify(res.data.user));
      setUser(res.data.user);
      setAccessToken(res.data.access);
      return null;
    } catch (err: any) {
      console.log("Signup error details:", err?.response?.data);
      return (
        err?.response?.data?.detail ||
        err?.response?.data?.email?.[0] ||
        "Signup failed"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Login
  const login: AuthContextType["login"] = async (email, password) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${API}/login/`, { email, password });
      localStorage.setItem(ACCESS_TOKEN_KEY, res.data.access);
      localStorage.setItem(USER_KEY, JSON.stringify(res.data.user));
      setUser(res.data.user);
      setAccessToken(res.data.access);
      router.push("/"); 
      return null;
    } catch (err: any) {
      console.log("Login error details:", err?.response?.data);
      return (
        err?.response?.data?.detail ||
        "Login failed"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
    setAccessToken(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, accessToken, isLoading, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}


