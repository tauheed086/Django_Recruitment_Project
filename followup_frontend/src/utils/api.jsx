import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/'; // Replace with your API base URL

let accessToken = null;

// Store the token in localStorage (or sessionStorage if preferred)
export const setAccessToken = (token) => {
  localStorage.setItem("access_token", token);  // Store in localStorage
};

// Get the token from localStorage for subsequent requests
const getAccessToken = () => {
  return localStorage.getItem("access_token");  // Retrieve the token
};

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();  // Retrieve token from localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;