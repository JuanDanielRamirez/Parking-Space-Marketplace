"use client";
import React, { useContext, createContext, useMemo } from "react";
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { useAuth } from "./AuthContext";

// API Context 
interface APIContextType {
  api: AxiosInstance;
  get: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
}

const APIContext = createContext<APIContextType | undefined>(undefined);

export const APIProvider = ({ children }: { children: React.ReactNode }) => {
  const { accessToken, refreshToken, setAccessToken, logout } = useAuth(); 
  const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

  const api = useMemo(() => {
    const instance = axios.create({
      baseURL,
      headers: { "Content-Type": "application/json" },
    });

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

    instance.interceptors.response.use(
      res => res, 
      async error => {
        const originalRequest = error.config;
        if (
          error.response?.status === 401 &&
          error.response?.data?.code === "token_not_valid" &&
          refreshToken &&
          !originalRequest._retry
        ) {
          originalRequest._retry = true;
          try {
            const refreshRes = await axios.post(
              `${baseURL}/token/refresh/`,
              { refresh: refreshToken },
              { headers: { "Content-Type": "application/json" } }
            );
            const newAccess = refreshRes.data.access;
            setAccessToken(newAccess); 

            originalRequest.headers.Authorization = `Bearer ${newAccess}`;
            return instance(originalRequest);
          } catch (refreshErr) {
            logout && logout();
            return Promise.reject(refreshErr);
          }
        }
        return Promise.reject(error);
      }
    );

    return instance;
  }, [baseURL, accessToken, refreshToken, setAccessToken, logout]);

  // CRUD
  const get = (url: string, config?: AxiosRequestConfig) => api.get(url, config);
  const post = (url: string, data?: any, config?: AxiosRequestConfig) => api.post(url, data, config);
  const patch = (url: string, data?: any, config?: AxiosRequestConfig) => api.patch(url, data, config);
  const put = (url: string, data?: any, config?: AxiosRequestConfig) => api.put(url, data, config);
  const del = (url: string, config?: AxiosRequestConfig) => api.delete(url, config);

  const value: APIContextType = { api, get, post, patch, put, delete: del };

  return <APIContext.Provider value={value}>{children}</APIContext.Provider>;
};

