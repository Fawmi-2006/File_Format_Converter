// Auth Store — Zustand
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../api/client.js';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,

      initAuth: async () => {
        const { accessToken, refreshToken } = get();
        if (!accessToken && !refreshToken) return;

        try {
          const response = await api.get('/auth/me');
          set({ user: response.data.user, isAuthenticated: true });
        } catch {
          // Try refresh
          if (refreshToken) {
            try {
              const res = await api.post('/auth/refresh', { refreshToken });
              const { accessToken: newAccess, refreshToken: newRefresh } = res.data;
              set({ accessToken: newAccess, refreshToken: newRefresh, isAuthenticated: true });
              const meRes = await api.get('/auth/me');
              set({ user: meRes.data.user });
            } catch {
              set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
            }
          } else {
            set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
          }
        }
      },

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const res = await api.post('/auth/login', { email, password });
          const { user, accessToken, refreshToken } = res.data;
          set({ user, accessToken, refreshToken, isAuthenticated: true, isLoading: false });
          return { success: true };
        } catch (err) {
          set({ isLoading: false });
          return { success: false, error: err.response?.data?.error || 'Login failed' };
        }
      },

      register: async (username, email, password) => {
        set({ isLoading: true });
        try {
          const res = await api.post('/auth/register', { username, email, password });
          const { user, accessToken, refreshToken } = res.data;
          set({ user, accessToken, refreshToken, isAuthenticated: true, isLoading: false });
          return { success: true };
        } catch (err) {
          set({ isLoading: false });
          return { success: false, error: err.response?.data?.error || 'Registration failed' };
        }
      },

      logout: async () => {
        const { refreshToken } = get();
        try {
          await api.post('/auth/logout', { refreshToken });
        } catch {}
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
      },

      updateUser: (updates) => {
        set(state => ({ user: { ...state.user, ...updates } }));
      },
    }),
    {
      name: 'matrixconvert-auth',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
