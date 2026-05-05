import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api", // Base URL for API requests
});

// Request Interceptor: Run before the request is sent
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Add auth token
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor: Run after a response is received
api.interceptors.response.use(
  (response) => response, // Directly return successful response
  (error) => {
    if (error.response?.status === 401) {
      // Logic for 401 Unauthorized, e.g., redirect to login
    }
    return Promise.reject(error);
  },
);

export default api;
