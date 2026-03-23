// ==========================================
// XDeals Control - UI Store (Zustand)
// ==========================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  // Sidebar
  sidebarCollapsed: boolean;
  sidebarOpen: boolean; // For mobile
  
  // Theme
  theme: 'dark' | 'light';
  
  // Modals
  activeModal: string | null;
  modalData: Record<string, unknown> | null;
  
  // Notifications
  unreadNotifications: number;
  
  // Actions
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  openModal: (modalId: string, data?: Record<string, unknown>) => void;
  closeModal: () => void;
  setUnreadNotifications: (count: number) => void;
  decrementNotifications: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      sidebarOpen: false,
      theme: 'dark',
      activeModal: null,
      modalData: null,
      unreadNotifications: 3,

      toggleSidebar: () => 
        set((state) => ({ 
          sidebarCollapsed: !state.sidebarCollapsed 
        })),
      
      setSidebarCollapsed: (collapsed) => 
        set({ sidebarCollapsed: collapsed }),
      
      setSidebarOpen: (open) => 
        set({ sidebarOpen: open }),
      
      setTheme: (theme) => 
        set({ theme }),
      
      openModal: (modalId, data = null) => 
        set({ activeModal: modalId, modalData: data }),
      
      closeModal: () => 
        set({ activeModal: null, modalData: null }),
      
      setUnreadNotifications: (count) => 
        set({ unreadNotifications: count }),
      
      decrementNotifications: () => 
        set((state) => ({ 
          unreadNotifications: Math.max(0, state.unreadNotifications - 1) 
        })),
    }),
    {
      name: 'xdeals-ui',
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
      }),
    }
  )
);
