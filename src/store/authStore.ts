// ==========================================
// XDeals Control - Auth Store (Zustand)
// ==========================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser, UserRole } from '@/types';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (nickname: string, password: string) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
}

// Mock credentials - In production, this would come from the API
const MOCK_USERS: Record<string, { password: string; user: AuthUser }> = {
  'Ghost': {
    password: 'Nex11235813213455*.*',
    user: {
      id: 'usr_001',
      nickname: 'Ghost',
      role: 'GERENTE' as UserRole,
    },
  },
  'Patrao2k': {
    password: '2kPatrao*',
    user: {
      id: 'usr_002',
      nickname: 'Patrao2k',
      role: 'LIDER' as UserRole,
      teamId: 'team_001',
    },
  },
  'Newyork123': {
    password: 'Gus5462*',
    user: {
      id: 'usr_003',
      nickname: 'Newyork123',
      role: 'DIVULGADOR' as UserRole,
      teamId: 'team_001',
      leaderId: 'usr_002',
    },
  },
  'Buenosaires': {
    password: 'Gus5462*',
    user: {
      id: 'usr_004',
      nickname: 'Buenosaires',
      role: 'AFILIADO' as UserRole,
      teamId: 'team_001',
      leaderId: 'usr_002',
    },
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (nickname: string, password: string) => {
        set({ isLoading: true, error: null });
        
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 800));
        
        const mockUser = MOCK_USERS[nickname];
        
        if (!mockUser) {
          set({ 
            isLoading: false, 
            error: 'Usuário não encontrado' 
          });
          return false;
        }
        
        if (mockUser.password !== password) {
          set({ 
            isLoading: false, 
            error: 'Senha incorreta' 
          });
          return false;
        }
        
        set({ 
          user: mockUser.user, 
          isAuthenticated: true, 
          isLoading: false,
          error: null,
        });
        
        return true;
      },

      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false, 
          error: null 
        });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'xdeals-auth',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);
