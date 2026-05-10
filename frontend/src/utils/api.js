import axios from 'axios';

// Set up base URL for Axios
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // adjust this if backend port changes
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;
