// ==========================================
// XDeals Control - API Service Layer
// ==========================================

import type {
  ApiResponse,
  Project,
  User,
  Withdrawal,
  Commission,
  Transaction,
  Balance,
  Message,
  Notification,
  AffiliateLink,
  Team,
} from '@/types';

// API Configuration
const API_BASE_URL = 'https://ops.dark.lat/api/v1';
const API_KEY = 'dk_ops_secret_2026';

// Generic fetch wrapper with error handling
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: errorData.message || `HTTP Error: ${response.status}`,
      };
    }

    const data = await response.json();
    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}

// ==========================================
// Auth API
// ==========================================
export const authApi = {
  login: async (nickname: string, password: string) =>
    apiRequest<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ nickname, password }),
    }),
};

// ==========================================
// Projects API
// ==========================================
export const projectsApi = {
  getAll: async () => apiRequest<Project[]>('/projects'),
  
  getById: async (id: string) => apiRequest<Project>(`/projects/${id}`),
  
  create: async (data: { name: string; flowId: string }) =>
    apiRequest<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  update: async (id: string, data: Partial<Project>) =>
    apiRequest<Project>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  delete: async (id: string) =>
    apiRequest<void>(`/projects/${id}`, {
      method: 'DELETE',
    }),
};

// ==========================================
// Users API
// ==========================================
export const usersApi = {
  getAll: async () => apiRequest<User[]>('/users'),
  
  getById: async (id: string) => apiRequest<User>(`/users/${id}`),
  
  create: async (data: {
    nickname: string;
    contact: string;
    password: string;
    role: string;
    leaderId?: string;
  }) =>
    apiRequest<User>('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  update: async (id: string, data: Partial<User>) =>
    apiRequest<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  delete: async (id: string) =>
    apiRequest<void>(`/users/${id}`, {
      method: 'DELETE',
    }),
};

// ==========================================
// Finance API
// ==========================================
export const financeApi = {
  getBalances: async () => apiRequest<Balance[]>('/finance/balances'),
  
  allocate: async (data: { userId: string; amount: number; description: string }) =>
    apiRequest<Transaction>('/finance/allocate', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  release: async (data: { userId: string; amount: number }) =>
    apiRequest<Transaction>('/finance/release', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  withdraw: async (data: {
    userId: string;
    amount: number;
    method: string;
    destination: string;
  }) =>
    apiRequest<Withdrawal>('/finance/withdraw', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  getWithdrawals: async () => apiRequest<Withdrawal[]>('/finance/withdrawals'),
  
  approveWithdrawal: async (id: string) =>
    apiRequest<Withdrawal>(`/finance/withdrawals/${id}/approve`, {
      method: 'POST',
    }),
  
  rejectWithdrawal: async (id: string, reason: string) =>
    apiRequest<Withdrawal>(`/finance/withdrawals/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    }),
};

// ==========================================
// Commissions API
// ==========================================
export const commissionsApi = {
  getAll: async () => apiRequest<Commission[]>('/commissions'),
  
  update: async (projectId: string, data: Partial<Commission>) =>
    apiRequest<Commission>(`/commissions/${projectId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ==========================================
// Teams API
// ==========================================
export const teamsApi = {
  getAll: async () => apiRequest<Team[]>('/teams'),
  
  getById: async (id: string) => apiRequest<Team>(`/teams/${id}`),
  
  getMembers: async (teamId: string) => apiRequest<User[]>(`/teams/${teamId}/members`),
};

// ==========================================
// Affiliate Links API
// ==========================================
export const linksApi = {
  getAll: async (userId?: string) =>
    apiRequest<AffiliateLink[]>(`/links${userId ? `?userId=${userId}` : ''}`),
  
  create: async (data: { userId: string; projectId: string }) =>
    apiRequest<AffiliateLink>('/links', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ==========================================
// Notifications API
// ==========================================
export const notificationsApi = {
  getAll: async (userId: string) =>
    apiRequest<Notification[]>(`/notifications?userId=${userId}`),
  
  send: async (data: {
    recipientType: 'GLOBAL' | 'TEAM' | 'INDIVIDUAL';
    recipientId?: string;
    subject: string;
    content: string;
  }) =>
    apiRequest<Message>('/notifications/send', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  markAsRead: async (id: string) =>
    apiRequest<void>(`/notifications/${id}/read`, {
      method: 'POST',
    }),
};

// Export all API modules
export const api = {
  auth: authApi,
  projects: projectsApi,
  users: usersApi,
  finance: financeApi,
  commissions: commissionsApi,
  teams: teamsApi,
  links: linksApi,
  notifications: notificationsApi,
};

export default api;
