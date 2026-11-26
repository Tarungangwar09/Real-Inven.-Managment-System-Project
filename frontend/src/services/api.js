import axios from 'axios';

// Create Axios Instance
const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Catch 401 Unauthorized
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid
    }
    return Promise.reject(error);
  }
);

// API Endpoints Services
export const authService = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (userData) => API.post('/auth/register', userData),
};

export const dashboardService = {
  getSummary: () => API.get('/dashboard'),
};

export const productService = {
  getAll: (page = 0, size = 50) => API.get(`/products?page=${page}&size=${size}`),
  getById: (id) => API.get(`/products/${id}`),
  search: (keyword) => API.get(`/products/search?keyword=${encodeURIComponent(keyword)}`),
  getByCategory: (catId) => API.get(`/products/category/${catId}`),
  create: (data) => API.post('/products', data),
  update: (id, data) => API.put(`/products/${id}`, data),
  delete: (id) => API.delete(`/products/${id}`),
};

export const categoryService = {
  getAll: () => API.get('/categories'),
  create: (data) => API.post('/categories', data),
  update: (id, data) => API.put(`/categories/${id}`, data),
  delete: (id) => API.delete(`/categories/${id}`),
};

export const warehouseService = {
  getAll: () => API.get('/warehouses'),
  getById: (id) => API.get(`/warehouses/${id}`),
  create: (data) => API.post('/warehouses', data),
  update: (id, data) => API.put(`/warehouses/${id}`, data),
  delete: (id) => API.delete(`/warehouses/${id}`),
};

export const inventoryService = {
  getAll: () => API.get('/inventory'),
  getLowStock: () => API.get('/inventory/low-stock'),
  getByWarehouse: (whId) => API.get(`/inventory/warehouse/${whId}`),
};

export const stockService = {
  stockIn: (data) => API.post('/stock/in', data),
  stockOut: (data) => API.post('/stock/out', data),
  stockTransfer: (data) => API.post('/stock/transfer', data),
  getTransactions: (productId, warehouseId) => {
    let url = '/stock/transactions';
    const params = [];
    if (productId) params.push(`productId=${productId}`);
    if (warehouseId) params.push(`warehouseId=${warehouseId}`);
    if (params.length > 0) url += `?${params.join('&')}`;
    return API.get(url);
  },
};

export default API;
