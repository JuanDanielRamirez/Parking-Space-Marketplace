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

  isLoading: boolean;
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

const USER_KEY = 'parkspace_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    
    const storedUser = localStorage.getItem(USER_KEY);


    const storedToken = localStorage.getItem(TOKEN_KEY);


     if (storedUser && storedToken) {

       try {


        const userData = JSON.parse(storedUser);

        
        
        try {

          const tokenData = JSON.parse(storedToken);

            if (tokenData && tokenData.token && tokenData.expiry > Date.now()) {

              setUser(userData);

             console.log('✅ Login restored from localStorage');

          } else {
            
            localStorage.removeItem(USER_KEY);

             localStorage.removeItem(TOKEN_KEY);

              console.log('❌ Token expired, cleared localStorage');

          }
        } catch (tokenError) {

          
          if (storedToken && storedToken.startsWith('mock_token_')) {

            setUser(userData);

            console.log('✅ Login restored from localStorage (legacy token)');

          } else {

            localStorage.removeItem(USER_KEY);

             localStorage.removeItem(TOKEN_KEY);

            console.log('❌ Invalid token format, cleared localStorage');

          }
        }

       } catch (e) {

        console.error('Error parsing stored user:', e);

         localStorage.removeItem(USER_KEY);

          localStorage.removeItem(TOKEN_KEY);
      }
    } else {
      

       console.log('ℹ️  No stored login found');
    }
    
    

    setIsLoading(false);
  }, []);


  const signup = async (newUser: User & { password: string }) => {
    try {
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      
      const existingUsers = JSON.parse(localStorage.getItem('parkspace_users') || '[]');

       if (existingUsers.find((u: User) => u.email === newUser.email)) {


         return "User with this email already exists";
      }
      
      
      const userData: User = {

        email: newUser.email,

         firstName: newUser.firstName,

        lastName: newUser.lastName,

         role: newUser.role || 'renter',
      };
      
      
      existingUsers.push({ ...userData, password: newUser.password });

       localStorage.setItem('parkspace_users', JSON.stringify(existingUsers));
      
      
      localStorage.setItem(USER_KEY, JSON.stringify(userData));


      localStorage.setItem(TOKEN_KEY, 'mock_token_' + Date.now());

       setUser(userData);
      
      return null;
    } catch (e) {
      return "Signup failed";
    }
  };

  
  const login = async (email: string, password: string) => {
    try {
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      
       const existingUsers = JSON.parse(localStorage.getItem('parkspace_users') || '[]');

        const foundUser = existingUsers.find((u: any) => u.email === email && u.password === password);
      
      if (!foundUser) {

        return "Invalid email or password";
      }
      
      
      const userData: User = {

        email: foundUser.email,

         firstName: foundUser.firstName,

        lastName: foundUser.lastName,

         role: foundUser.role,
      };
      
      
      const tokenExpiry = Date.now() + (7 * 24 * 60 * 60 * 1000);
      

      const tokenData = {

        token: 'mock_token_' + Date.now(),

         expiry: tokenExpiry

      };
      
      localStorage.setItem(USER_KEY, JSON.stringify(userData));

      localStorage.setItem(TOKEN_KEY, JSON.stringify(tokenData));

      setUser(userData);
       console.log('✅ Login successful, data saved to localStorage');
      
      return null;
    } catch (e) {
      return "Login failed";
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);

    localStorage.removeItem(USER_KEY);

     console.log('✅ Logout successful, localStorage cleared');

  };

  return (
    
    <AuthContext.Provider value={{ user, isLoading, signup, login, logout }}>

      {children}
    </AuthContext.Provider>
  );
}
