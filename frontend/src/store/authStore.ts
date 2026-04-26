import { create } from 'zustand';
import { User } from '../types';
import { authService } from '../services/authService';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  initAuth: () => void;
  isOwner: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,

  initAuth: () => {
    const token = localStorage.getItem('si_token');
    const userStr = localStorage.getItem('si_user');
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        set({ user, token, isAuthenticated: true });
      } catch { }
    }
  },

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const data = await authService.login({ email, password });
      localStorage.setItem('si_token', data.token);
      localStorage.setItem('si_user', JSON.stringify(data.user));
      set({ user: data.user, token: data.token, isAuthenticated: true });
    } finally {
      set({ isLoading: false });
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true });
    try {
      const data = await authService.register({ name, email, password });
      localStorage.setItem('si_token', data.token);
      localStorage.setItem('si_user', JSON.stringify(data.user));
      set({ user: data.user, token: data.token, isAuthenticated: true });
    } finally {
      set({ isLoading: false });
    }
  },

  isOwner: () => {
    const user = get().user;
    return user?.role === 'owner';
  },

  logout: () => {
    localStorage.removeItem('si_token');
    localStorage.removeItem('si_user');
    set({ user: null, token: null, isAuthenticated: false });
  },

  setUser: (user) => {
    localStorage.setItem('si_user', JSON.stringify(user));
    set({ user });
  },
}));
