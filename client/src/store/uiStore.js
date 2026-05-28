// UI Store — Zustand (theme, sidebar, modals)
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUIStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      sidebarOpen: true,
      sidebarCollapsed: false,
      matrixRainActive: true,
      soundEnabled: false,

      toggleTheme: () => set(state => ({
        theme: state.theme === 'dark' ? 'light' : 'dark',
      })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      toggleMatrixRain: () => set(state => ({ matrixRainActive: !state.matrixRainActive })),
      toggleSound: () => set(state => ({ soundEnabled: !state.soundEnabled })),
    }),
    {
      name: 'matrixconvert-ui',
      partialize: (state) => ({
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed,
        matrixRainActive: state.matrixRainActive,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
