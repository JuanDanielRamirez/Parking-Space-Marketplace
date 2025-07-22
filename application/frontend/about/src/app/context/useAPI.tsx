"use client";
import React, { useContext, createContext, useMemo } from "react";
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { useAuth } from "./AuthContext";

// API Context type
interface APIContextType {
  api: AxiosInstance;
  get: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
}

// context
const APIContext = createContext<APIContextType | undefined>(undefined);

export const APIProvider = ({ children }: { children: React.ReactNode }) => {
  const { accessToken } = useAuth();
  const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

  // Axios instance 
  const api = useMemo(() => {
    const instance = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // token on every request
    instance.interceptors.request.use(
      config => {
        if (accessToken) {
          config.headers = config.headers || {};
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    return instance;
  }, [baseURL, accessToken]);

  // CRUD shortcuts
  const get = (url: string, config?: AxiosRequestConfig) => api.get(url, config);
  const post = (url: string, data?: any, config?: AxiosRequestConfig) => api.post(url, data, config);
  const patch = (url: string, data?: any, config?: AxiosRequestConfig) => api.patch(url, data, config);
  const put = (url: string, data?: any, config?: AxiosRequestConfig) => api.put(url, data, config);
  const del = (url: string, config?: AxiosRequestConfig) => api.delete(url, config);

  const value: APIContextType = { api, get, post, patch, put, delete: del };

  return <APIContext.Provider value={value}>{children}</APIContext.Provider>;
};

// Custom hook for API context
export function useAPI() {
  const ctx = useContext(APIContext);
  if (!ctx) throw new Error("useAPI must be used within an APIProvider");
  return ctx;
}
