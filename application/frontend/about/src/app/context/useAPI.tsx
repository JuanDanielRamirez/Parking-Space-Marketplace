'use client';
import { createContext, useContext, useMemo } from "react";
import { useAuth } from "./AuthContext"; 
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

export interface APIContextType {
  api: AxiosInstance;
  get: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
}

const APIContext = createContext<APIContextType | null>(null);

export const useAPI = () => {
  const context = useContext(APIContext);
  if (!context) {
    throw new Error("useAPI must be used within an APIProvider");
  }
  return context;
};

export const APIProvider = ({ children }: { children: React.ReactNode }) => {
  const { accessToken, refreshAccessToken, setAccessToken } = useAuth();
  const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

  const api = useMemo(() => {
    const instance = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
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
      response => response,
      async error => {
        const originalRequest = error.config;
        if (
          error.response &&
          error.response.status === 401 &&
          !originalRequest._retry
        ) {
          originalRequest._retry = true;
          // try to refresh
          const newAccess = await refreshAccessToken();
          if (newAccess) {
            setAccessToken(newAccess);
            originalRequest.headers["Authorization"] = `Bearer ${newAccess}`;
            return instance(originalRequest);
          }
        }
        return Promise.reject(error);
      }
    );

    return instance;
  }, [baseURL, accessToken, refreshAccessToken, setAccessToken]);

  // CRUD 
  const get = (url: string, config?: AxiosRequestConfig) => api.get(url, config);
  const post = (url: string, data?: any, config?: AxiosRequestConfig) => api.post(url, data, config);
  const patch = (url: string, data?: any, config?: AxiosRequestConfig) => api.patch(url, data, config);
  const put = (url: string, data?: any, config?: AxiosRequestConfig) => api.put(url, data, config);
  const del = (url: string, config?: AxiosRequestConfig) => api.delete(url, config);

  const value: APIContextType = { api, get, post, patch, put, delete: del };

  return <APIContext.Provider value={value}>{children}</APIContext.Provider>;
};

