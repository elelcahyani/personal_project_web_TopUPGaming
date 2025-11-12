import { create } from 'zustand';
import { User } from '../types';
import { authAPI } from '../services/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (data: {
    username: string;
    email: string;
    password: string;
    fullName?: string;
    phone?: string;
  }) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (username: string, password: string) => {
    try {
      set({ isLoading: true });
      const response = await authAPI.login({ username, password });
      const { token, user } = response.data.data;

      // Save to localStorage
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user_data', JSON.stringify(user));

      set({
        user: {
          id: user.id.toString(),
          username: user.username,
          email: user.email,
          avatar: user.avatar,
          balance: user.balance,
          loyaltyPoints: user.loyaltyPoints,
          createdAt: new Date().toISOString(),
        },
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || 'Login gagal');
    }
  },

  register: async (data) => {
    try {
      set({ isLoading: true });
      const response = await authAPI.register(data);
      const { token, user } = response.data.data;

      // Save to localStorage
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user_data', JSON.stringify(user));

      set({
        user: {
          id: user.id.toString(),
          username: user.username,
          email: user.email,
          avatar: 'default-avatar.png',
          balance: 0,
          loyaltyPoints: 0,
          createdAt: new Date().toISOString(),
        },
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || 'Registrasi gagal');
    }
  },

  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    set({ user: null, isAuthenticated: false });
  },

  updateUser: (userData) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...userData } : null,
    })),

  loadUser: async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) return;

    try {
      const response = await authAPI.getMe();
      const user = response.data.data;

      set({
        user: {
          id: user.id.toString(),
          username: user.username,
          email: user.email,
          avatar: user.avatar,
          balance: user.balance,
          loyaltyPoints: user.loyaltyPoints,
          createdAt: user.createdAt,
        },
        isAuthenticated: true,
      });
    } catch (error) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      set({ user: null, isAuthenticated: false });
    }
  },
}));
