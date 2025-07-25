"use client";
import React, { useContext, createContext, useMemo, useRef } from "react"; // Add useRef
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { useAuth } from "./AuthContext";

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
  const { setAccessToken, logout, refreshAccessToken: authRefreshAccessToken } = useAuth() as any; 

  const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://52.52.40.129:8000/api";
  const axiosInstanceRef = useRef<AxiosInstance | null>(null);

  if (!axiosInstanceRef.current) {
    const instance = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Request interceptor: Always get the latest token from localStorage
    // This avoids stale closures if accessToken state updates after instance creation
    instance.interceptors.request.use(
      config => {
        const token = localStorage.getItem("access_token"); // Directly read from localStorage
        if (token) {
          config.headers = config.headers || {};
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    // Response interceptor: Handle 401 Unauthorized errors and retry with refreshed token
    instance.interceptors.response.use(
      response => response,
      async error => {
        const originalRequest = error.config;

        // Prevent infinite loop if the refresh token endpoint itself returns a 401
        // (e.g., if the refresh token is also invalid)
        if (originalRequest.url && originalRequest.url.includes('/token/refresh/')) {
            return Promise.reject(error);
        }

        // Check if the error is a 401 and it's not a request we've already tried to retry
        if (
          error.response &&
          error.response.status === 401 &&
          !originalRequest._retry
        ) {
          originalRequest._retry = true; // Mark the request as retried

          // Attempt to refresh the access token using the function from AuthContext
          const newAccess = await authRefreshAccessToken();
          
          if (newAccess) {
            // If a new access token was successfully obtained, update the original request's header
            originalRequest.headers = {
              ...originalRequest.headers,
              Authorization: `Bearer ${newAccess}`,
            };
            // Retry the original request with the new token
            return instance(originalRequest);
          } else {
            // If refresh failed (e.g., refresh token expired), log out the user
            logout && logout();
          }
        }
        // For any other error, or if retry failed, reject the promise
        return Promise.reject(error);
      }
    );

    axiosInstanceRef.current = instance; // Store the configured instance in the ref
  }

  // Use the stable Axios instance from the ref
  const api = axiosInstanceRef.current;

  // Memoize the API context value to prevent unnecessary re-renders of consumers
  const value: APIContextType = useMemo(() => ({
    api: api!, // Assert non-null as it's initialized above
    get: (url, config) => api!.get(url, config),
    post: (url, data, config) => api!.post(url, data, config),
    patch: (url, data, config) => api!.patch(url, data, config),
    put: (url, data, config) => api!.put(url, data, config),
    delete: (url, config) => api!.delete(url, config),
  }), [api]); // Dependency array includes 'api' ref's current value

  return <APIContext.Provider value={value}>{children}</APIContext.Provider>;
};

export function useAPI() {
  const ctx = useContext(APIContext);
  if (!ctx) throw new Error("useAPI must be used within an APIProvider");
  return ctx;
}



// "use client";
// import React, { useContext, createContext, useMemo } from "react";
// import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
// import { useAuth } from "./AuthContext";

// interface APIContextType {
//   api: AxiosInstance;
//   get: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
//   post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
//   patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
//   put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
//   delete: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
// }

// const APIContext = createContext<APIContextType | undefined>(undefined);

// export const APIProvider = ({ children }: { children: React.ReactNode }) => {
//   const { accessToken, setAccessToken, logout } = useAuth() as any; 
//   const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://52.52.40.129:8000/api";

//   const refreshAccessToken = async () => {
//     const refresh = localStorage.getItem("refresh_token");
//     if (!refresh) {
//       logout && logout();
//       return null;
//     }
//     try {
//       const response = await axios.post(`${baseURL}/token/refresh/`, { refresh });
//       const newAccess = response.data.access;
//       setAccessToken(newAccess);
//       localStorage.setItem("access_token", newAccess);
//       return newAccess;
//     } catch (err) {
//       logout && logout();
//       return null;
//     }
//   };

//   const api = useMemo(() => {
//     const instance = axios.create({
//       baseURL,
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     instance.interceptors.request.use(
//       config => {
//         const token = accessToken || localStorage.getItem("access_token");
//         if (token) {
//           config.headers = config.headers || {};
//           config.headers.Authorization = `Bearer ${token}`;
//         }
//         return config;
//       },
//       error => Promise.reject(error)
//     );

//     instance.interceptors.response.use(
//       response => response,
//       async error => {
//         const originalRequest = error.config;
//         if (
//           error.response &&
//           error.response.status === 401 &&
//           !originalRequest._retry
//         ) {
//           originalRequest._retry = true;
//           const newAccess = await refreshAccessToken();
//           if (newAccess) {
//             originalRequest.headers = {
//               ...originalRequest.headers,
//               Authorization: `Bearer ${newAccess}`,
//             };
//             return instance(originalRequest);
//           }
//         }
//         return Promise.reject(error);
//       }
//     );

//     return instance;
//   }, [baseURL, accessToken]);

//   const get = (url: string, config?: AxiosRequestConfig) => api.get(url, config);
//   const post = (url: string, data?: any, config?: AxiosRequestConfig) => api.post(url, data, config);
//   const patch = (url: string, data?: any, config?: AxiosRequestConfig) => api.patch(url, data, config);
//   const put = (url: string, data?: any, config?: AxiosRequestConfig) => api.put(url, data, config);
//   const del = (url: string, config?: AxiosRequestConfig) => api.delete(url, config);

//   const value: APIContextType = { api, get, post, patch, put, delete: del };

//   return <APIContext.Provider value={value}>{children}</APIContext.Provider>;
// };

// export function useAPI() {
//   const ctx = useContext(APIContext);
//   if (!ctx) throw new Error("useAPI must be used within an APIProvider");
//   return ctx;
// }
