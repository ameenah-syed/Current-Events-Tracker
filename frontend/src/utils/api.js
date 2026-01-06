import axios from 'axios';

const API_URL = 'http://localhost:5001';

export const api = axios.create({
  baseURL: API_URL,
});

// Add token to all requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Signup
export const signup = (email, password) => {
  return api.post('/auth/signup', { email, password });
};

// Login
export const login = (email, password) => {
  return api.post('/auth/login', { email, password });
};

// Get user profile
export const getUserProfile = () => {
  return api.get('/user/profile');
};