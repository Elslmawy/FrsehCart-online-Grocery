import axios from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://ecommerce.routemisr.com/api/v1";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

// Automatically attach header 'token' when present in localStorage
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("freshcart_token");
      if (token) {
        config.headers.token = token;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
