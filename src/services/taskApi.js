import axios from 'axios';

// Create an Axios instance with a base URL
// In a real production app, this URL would be loaded from env variables (e.g., import.meta.env.VITE_API_URL)
const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api/tasks',
  headers: {
    'Content-Type': 'application/json'
  }
});

// API service methods that abstract away the HTTP calls from the components
export const getTasks = async () => {
  const response = await apiClient.get('/');
  return response.data;
};

export const createTask = async (name) => {
  const response = await apiClient.post('/', { name });
  return response.data;
};

export const toggleTaskStatus = async (id) => {
  const response = await apiClient.put(`/${id}`);
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await apiClient.delete(`/${id}`);
  return response.data;
};
