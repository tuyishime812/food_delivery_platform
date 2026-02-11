import axios from 'axios';

// Create an axios instance with base configuration
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token might be expired, redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication API calls
export const authAPI = {
  login: (email, password) => apiClient.post('/api/auth/login', { email, password }),
  register: (userData) => apiClient.post('/api/auth/register', userData),
  logout: () => apiClient.post('/api/auth/logout'),
  getMe: () => apiClient.get('/api/auth/me'),
  updateProfile: (userData) => apiClient.put('/api/auth/me', userData),
};

// Restaurant API calls
export const restaurantAPI = {
  getAll: (params = {}) => apiClient.get('/api/restaurants', { params }),
  getById: (id) => apiClient.get(`/api/restaurants/${id}`),
  create: (data) => apiClient.post('/api/restaurants', data),
  update: (id, data) => apiClient.put(`/api/restaurants/${id}`, data),
  delete: (id) => apiClient.delete(`/api/restaurants/${id}`),
};

// Menu API calls
export const menuAPI = {
  getCategories: (restaurantId) => apiClient.get(`/api/menus/categories/${restaurantId}`),
  getCategoryById: (categoryId) => apiClient.get(`/api/menus/categories/${categoryId}`),
  createCategory: (data) => apiClient.post('/api/menus/categories/', data),
  updateCategory: (id, data) => apiClient.put(`/api/menus/categories/${id}`, data),
  deleteCategory: (id) => apiClient.delete(`/api/menus/categories/${id}`),
  
  getItems: (categoryId) => apiClient.get(`/api/menus/items/${categoryId}`),
  getItemsByRestaurant: (restaurantId) => apiClient.get(`/api/menus/items/restaurant/${restaurantId}`),
  createItem: (data) => apiClient.post('/api/menus/items/', data),
  updateItem: (id, data) => apiClient.put(`/api/menus/items/${id}`, data),
  deleteItem: (id) => apiClient.delete(`/api/menus/items/${id}`),
};

// Order API calls
export const orderAPI = {
  getAll: (userId = null) => {
    const params = userId ? { user_id: userId } : {};
    return apiClient.get('/api/orders', { params });
  },
  getById: (id) => apiClient.get(`/api/orders/${id}`),
  create: (data) => apiClient.post('/api/orders/', data),
  update: (id, data) => apiClient.put(`/api/orders/${id}`, data),
  delete: (id) => apiClient.delete(`/api/orders/${id}`),
  getOrderItems: (orderId) => apiClient.get(`/api/orders/${orderId}/items`),
};

// User API calls
export const userAPI = {
  getById: (id) => apiClient.get(`/api/users/${id}`),
  update: (id, data) => apiClient.put(`/api/users/${id}`, data),
};

// Helper functions for Admin Dashboard
export const fetchOrders = async () => {
  try {
    const response = await orderAPI.getAll();
    return response.data;
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
};

export const updateOrderStatus = async (orderId, statusData) => {
  try {
    const response = await orderAPI.update(orderId, statusData);
    return response.data;
  } catch (error) {
    console.error('Error updating order status:', error);
    throw error;
  }
};

export const fetchUsers = async () => {
  try {
    // This would need a new endpoint in the backend to fetch all users
    // For now, we'll simulate with a generic API call
    const response = await apiClient.get('/api/users');
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

export const fetchRestaurants = async () => {
  try {
    const response = await restaurantAPI.getAll();
    return response.data;
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    throw error;
  }
};

export default apiClient;