"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface User {

  firstName?: string;

   lastName?: string;
  email: string;

    password: string;


  role?: 'renter' | 'owner';
}

interface AuthContextValue {

  user: User | null;

   signup: (user: User) => void;


  login: (email: string, password: string) => boolean;

  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {

   const ctx = useContext(AuthContext);

   if (!ctx) {

    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};

const CRED_KEY = 'parkspace_cred';

const SESSION_KEY = 'parkspace_session';

export function AuthProvider({ children }: { children: ReactNode }) {

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const sessionEmail = localStorage.getItem(SESSION_KEY);
     if (sessionEmail) {

      const credRaw = localStorage.getItem(CRED_KEY);
       if (!credRaw) return;

       try {
        const cred: User = JSON.parse(credRaw);
          if (cred.email === sessionEmail) {
          setUser(cred);
        }
      } catch {
        
        localStorage.removeItem(CRED_KEY);

         localStorage.removeItem(SESSION_KEY);
      }
    }
  }, []);

  const signup = (newUser: User) => {
    setUser(newUser);

    localStorage.setItem(CRED_KEY, JSON.stringify(newUser));

     localStorage.setItem(SESSION_KEY, newUser.email);
  };

  const login = (email: string, password: string) => {

    const credRaw = localStorage.getItem(CRED_KEY);

     if (!credRaw) return false;
    try {

      const existing: User = JSON.parse(credRaw);

       if (existing.email === email && existing.password === password) {
        setUser(existing);

         localStorage.setItem(SESSION_KEY, existing.email);

        return true;
      }
    } catch {
       return false;
    }
    return false;

  };

  const logout = () => {

    setUser(null);

     localStorage.removeItem(SESSION_KEY);
  };

  return (

    <AuthContext.Provider value={{ user, signup, login, logout }}>

       {children}

     </AuthContext.Provider>
  );
} 