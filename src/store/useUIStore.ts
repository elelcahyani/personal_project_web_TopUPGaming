import { create } from 'zustand';

interface UIState {
  theme: 'light' | 'dark';
  viewMode: 'grid' | 'list';
  sidebarOpen: boolean;
  toggleTheme: () => void;
  setViewMode: (mode: 'grid' | 'list') => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  theme: 'light',
  viewMode: 'grid',
  sidebarOpen: false,
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),
  setViewMode: (mode) => set({ viewMode: mode }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
