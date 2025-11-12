import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data: {
    username: string;
    email: string;
    password: string;
    fullName?: string;
    phone?: string;
  }) => api.post('/auth/register', data),

  login: (data: { username: string; password: string }) =>
    api.post('/auth/login', data),

  getMe: () => api.get('/auth/me'),
};

// Profile API
export const profileAPI = {
  update: (data: { fullName?: string; phone?: string; email?: string }) =>
    api.put('/profile/update', data),

  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return api.post('/profile/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  getTransactions: (params?: {
    status?: string;
    limit?: number;
    offset?: number;
  }) => api.get('/profile/transactions', { params }),
};

// Transaction API
export const transactionAPI = {
  create: (data: {
    gameId: number;
    gameName: string;
    amount: string;
    price: number;
    userGameId: string;
    paymentMethod: string;
  }) => api.post('/transactions/create', data),

  getDetail: (transactionId: number) =>
    api.get(`/transactions/${transactionId}`),

  updateStatus: (transactionId: number, status: string) =>
    api.put(`/transactions/${transactionId}/status`, { status }),

  canReview: (transactionId: number) =>
    api.get(`/transactions/${transactionId}/can-review`),
};

// Review API
export const reviewAPI = {
  getByGame: (gameId: number, params?: { limit?: number; offset?: number }) =>
    api.get(`/reviews/game/${gameId}`, { params }),

  create: (data: {
    gameId: number;
    transactionId: number;
    rating: number;
    comment: string;
  }) => api.post('/reviews/create', data),

  update: (reviewId: number, data: { rating: number; comment: string }) =>
    api.put(`/reviews/${reviewId}`, data),

  delete: (reviewId: number) => api.delete(`/reviews/${reviewId}`),

  markHelpful: (reviewId: number) =>
    api.post(`/reviews/${reviewId}/helpful`),
};

// Payment API (Midtrans)
export const paymentAPI = {
  createToken: (transactionId: number) =>
    api.post('/payment/create-token', { transactionId }),

  checkStatus: (orderId: string) =>
    api.get(`/payment/status/${orderId}`),
};

export default api;
