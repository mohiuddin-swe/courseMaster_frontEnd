import axios from "axios";
import { getToken, clearToken } from "../utils/auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
});

// Request interceptor - automatically add token
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const isAuthCall = error.config?.url?.startsWith("/auth/login") || error.config?.url?.startsWith("/auth/register");
    if (status === 401 && !isAuthCall) {
      // Token expired or invalid
      clearToken();
      if (window.location.pathname !== "/login") window.location.href = "/login";
    } else if (status === 403 && /banned/i.test(error.response?.data?.message || "")) {
      clearToken();
    }
    return Promise.reject(error);
  }
);

export default api;
