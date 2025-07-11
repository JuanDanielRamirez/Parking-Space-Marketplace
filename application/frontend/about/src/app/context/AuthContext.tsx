//AuthContext.tsx
"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import axios, { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

interface User {
    user_id: string;
    email: string;
    first_name?: string;
    last_name?: string;
    phone_number?: string | null;
    role?: 'renter' | 'owner' | 'admin';
    mfa_enabled?: boolean;
    is_active?: boolean;
    created_at?: string;
    profile_image_url?: string | null;
    address?: string | null;
    vehicle_license?: string | null;
    accessibility_needs?: string | null;
    notification_prefs?: { [key: string]: any };
    is_staff?: boolean;
}

interface AuthContextValue {
    user: User | null;
    accessToken: string | null;
    isLoading: boolean;
    signup: (userData: Omit<User, 'user_id' | 'created_at' | 'is_active' | 'is_staff'> & { password: string }) => Promise<string | null>;
    login: (email: string, password: string) => Promise<string | null>;
    logout: () => void;
    refreshAccessToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};

const ACCESS_TOKEN_KEY = 'parkspace_access_token';
const REFRESH_TOKEN_KEY = 'parkspace_refresh_token';
const USER_DATA_KEY = 'parkspace_user_data';

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    const parseJwt = (token: string) => {
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch (e) {
            console.error("Error parsing JWT:", e);
            return null;
        }
    };

    const fetchUserFromAPI = async (token: string): Promise<User | null> => {
        try {
            const response = await axios.get(`${API_BASE_URL}/me/`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const userData: User = response.data;
            localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
            return userData;
        } catch (error) {
            const axiosError = error as AxiosError;
            let logMessage: string;
            if (axiosError.response) {
                try {
                    logMessage = JSON.stringify(axiosError.response.data);
                } catch (e) {
                    logMessage = String(axiosError.response.data);
                }
            } else {
                logMessage = axiosError.message;
            }
            console.error('Failed to fetch user data from /me/:', logMessage);
            return null;
        }
    };

    const refreshAccessToken = async (): Promise<string | null> => {
        const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
        if (!refreshToken) {
            console.log("No refresh token found.");
            logout();
            return null;
        }

        try {
            console.log("Attempting to refresh token...");
            const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
                refresh: refreshToken,
            });
            const newAccessToken = response.data.access_token;
            localStorage.setItem(ACCESS_TOKEN_KEY, newAccessToken);
            setAccessToken(newAccessToken);
            console.log("Token refreshed successfully.");
            return newAccessToken;
        } catch (error) {
            const axiosError = error as AxiosError;
            let logMessage: string;
            if (axiosError.response) {
                try {
                    logMessage = JSON.stringify(axiosError.response.data);
                } catch (e) {
                    logMessage = String(axiosError.response.data);
                }
            } else {
                logMessage = axiosError.message;
            }
            console.error('Token refresh failed:', logMessage);
            logout();
            return null;
        }
    };

    const signup = async (userData: Omit<User, 'user_id' | 'created_at' | 'is_active' | 'is_staff'> & { password: string }) => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${API_BASE_URL}/register/`, {
                email: userData.email,
                password: userData.password,
                first_name: userData.first_name,
                last_name: userData.last_name,
                role: userData.role,
                phone_number: userData.phone_number,
                profile_image_url: userData.profile_image_url,
                address: userData.address,
                vehicle_license: userData.vehicle_license,
                accessibility_needs: userData.accessibility_needs,
                notification_prefs: userData.notification_prefs,
            });

            const { access, refresh, user: registeredUser } = response.data;

            localStorage.setItem(ACCESS_TOKEN_KEY, access);
            localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
            localStorage.setItem(USER_DATA_KEY, JSON.stringify(registeredUser));
            setAccessToken(access);
            setUser(registeredUser);
            console.log('✅ Signup successful and logged in');
            return null;
        } catch (error: any) {
            const axiosError = error as AxiosError;
            let logMessage: string;
            if (axiosError.response) {
                try {
                    logMessage = JSON.stringify(axiosError.response.data);
                } catch (e) {
                    logMessage = String(axiosError.response.data);
                }
            } else {
                logMessage = axiosError.message;
            }
            console.error('Signup failed:', logMessage);

            if (axiosError.response && axiosError.response.data) {
                const errorData = axiosError.response.data as { [key: string]: string[] | string };
                if (errorData.email) {
                    return `Email: ${errorData.email[0]}`;
                }
                if (errorData.password) {
                    return `Password: ${errorData.password[0]}`;
                }
                if (errorData.detail) {
                    return Array.isArray(errorData.detail) ? errorData.detail.join(', ') : errorData.detail;
                }
                if (typeof errorData === 'object' && errorData !== null) {
                    const messages = Object.values(errorData).flat();
                    return messages.join(', ') || "Signup failed.";
                }
            } else if (axiosError.message) {
                return `Signup failed: ${axiosError.message}`;
            }
            return "Signup failed due to an unknown error.";
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const response = await axios.post(`${API_BASE_URL}/token/`, { email, password });
            const { access, refresh, user: loggedInUser } = response.data;

            localStorage.setItem(ACCESS_TOKEN_KEY, access);
            localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
            localStorage.setItem(USER_DATA_KEY, JSON.stringify(loggedInUser));
            setAccessToken(access);
            setUser(loggedInUser);
            console.log('✅ Login successful');
            return null;
        } catch (error: any) {
            const axiosError = error as AxiosError;
            let logMessage: string;
            if (axiosError.response) {
                try {
                    logMessage = JSON.stringify(axiosError.response.data);
                } catch (e) {
                    logMessage = String(axiosError.response.data);
                }
            } else {
                logMessage = axiosError.message;
            }
            console.error('Login failed:', logMessage);

            if (axiosError.response && axiosError.response.data) {
                const errorData = axiosError.response.data as { [key: string]: string[] | string };
                if (errorData.detail) {
                    return Array.isArray(errorData.detail) ? errorData.detail.join(', ') : errorData.detail;
                }
                if (typeof errorData === 'object' && errorData !== null) {
                    return Object.values(errorData).flat().join(', ') || "Login failed.";
                }
            } else if (axiosError.message) {
                return `Login failed: ${axiosError.message}`;
            }
            return "Login failed due to an unknown error.";
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setAccessToken(null);
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
        localStorage.removeItem(USER_DATA_KEY);
        console.log('✅ Logout successful, localStorage cleared');
        router.push('/login');
    };

    useEffect(() => {
        const initializeAuth = async () => {
            const storedAccessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
            const storedRefreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
            const storedUserData = localStorage.getItem(USER_DATA_KEY);

            if (storedAccessToken && storedRefreshToken && storedUserData) {
                try {
                    const parsedAccessToken = parseJwt(storedAccessToken);
                    if (parsedAccessToken && parsedAccessToken.exp * 1000 > Date.now()) {
                        setUser(JSON.parse(storedUserData));
                        setAccessToken(storedAccessToken);
                        console.log('✅ Login restored from localStorage (valid token)');
                    } else {
                        console.log('❌ Access token expired, attempting refresh...');
                        const newAccessToken = await refreshAccessToken();
                        if (newAccessToken) {
                             const fetchedUser = await fetchUserFromAPI(newAccessToken);
                             if (fetchedUser) {
                                 setUser(fetchedUser);
                             } else {
                                 logout();
                             }
                        }
                    }
                } catch (e) {
                    console.error('Error parsing stored token or user data during initialization:', e);
                    logout();
                }
            } else {
                console.log('ℹ️ No valid stored login found or partial data');
                logout();
            }
            setIsLoading(false);
        };

        initializeAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ user, accessToken, isLoading, signup, login, logout, refreshAccessToken }}>
            {children}
        </AuthContext.Provider>
    );
}
