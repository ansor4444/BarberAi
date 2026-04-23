import axios from "axios";

const API_BASE_URL = "http://localhost:7777/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add request interceptor to include auth token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
