// ==========================================
// XDeals Control - Type Definitions
// ==========================================

// User Roles
export type UserRole = 'GERENTE' | 'LIDER' | 'DIVULGADOR' | 'AFILIADO';

// User Interface
export interface User {
  id: string;
  nickname: string;
  contact?: string;
  role: UserRole;
  teamId?: string;
  leaderId?: string;
  createdAt: Date;
  updatedAt: Date;
  balance: number;
  blockedBalance: number;
}

// Auth State
export interface AuthUser {
  id: string;
  nickname: string;
  role: UserRole;
  teamId?: string;
  leaderId?: string;
}

// Project Interface
export interface Project {
  id: string;
  name: string;
  flowId: string;
  status: 'ACTIVE' | 'PAUSED' | 'ARCHIVED';
  createdAt: Date;
  updatedAt: Date;
  totalVolume: number;
  totalConversions: number;
}

// Commission Structure
export interface Commission {
  id: string;
  projectId: string;
  projectName: string;
  gerentePercent: number;
  liderPercent: number;
  divulgadorPercent: number;
  afiliadoPercent: number;
  createdAt: Date;
  updatedAt: Date;
}

// Financial Records
export interface Balance {
  userId: string;
  userName: string;
  userRole: UserRole;
  available: number;
  blocked: number;
  pendingWithdrawal: number;
  totalEarned: number;
}

export interface Withdrawal {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: 'PIX' | 'DARKPIX' | 'CRYPTO';
  destination: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
  createdAt: Date;
  processedAt?: Date;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'CREDIT' | 'DEBIT' | 'RELEASE' | 'WITHDRAWAL';
  amount: number;
  description: string;
  projectId?: string;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  createdAt: Date;
}

// Team Structure
export interface Team {
  id: string;
  name: string;
  leaderId: string;
  leaderName: string;
  members: TeamMember[];
  totalVolume: number;
  totalCommissions: number;
  createdAt: Date;
}

export interface TeamMember {
  id: string;
  nickname: string;
  role: UserRole;
  volume: number;
  conversions: number;
  balance: number;
}

// Performance Metrics
export interface PerformanceMetrics {
  totalVolume: number;
  totalConversions: number;
  conversionRate: number;
  totalCommissions: number;
  period: string;
  change: number;
}

export interface DashboardStats {
  totalUsers: number;
  activeProjects: number;
  totalVolume: number;
  pendingWithdrawals: number;
  recentTransactions: Transaction[];
  performanceData: PerformanceMetrics[];
}

// Communication
export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  recipientType: 'GLOBAL' | 'TEAM' | 'INDIVIDUAL';
  recipientId?: string;
  subject: string;
  content: string;
  read: boolean;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

// Affiliate Link
export interface AffiliateLink {
  id: string;
  userId: string;
  projectId: string;
  projectName: string;
  code: string;
  url: string;
  clicks: number;
  conversions: number;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Form Types
export interface CreateProjectForm {
  name: string;
  flowId: string;
}

export interface CreateUserForm {
  nickname: string;
  contact: string;
  password: string;
  role: UserRole;
  leaderId?: string;
}

export interface UpdateCommissionForm {
  projectId: string;
  gerentePercent: number;
  liderPercent: number;
  divulgadorPercent: number;
  afiliadoPercent: number;
}

export interface WithdrawalForm {
  amount: number;
  method: 'PIX' | 'DARKPIX' | 'CRYPTO';
  destination: string;
}

export interface SendMessageForm {
  recipientType: 'GLOBAL' | 'TEAM' | 'INDIVIDUAL';
  recipientId?: string;
  subject: string;
  content: string;
}

// Chart Data Types
export interface ChartDataPoint {
  name: string;
  value: number;
  change?: number;
}

export interface VolumeChartData {
  date: string;
  volume: number;
  conversions: number;
}

// Table Types
export interface TableColumn<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  render?: (value: unknown, row: T) => React.ReactNode;
}

export interface TablePagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// Sidebar Navigation
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
  children?: NavItem[];
}

// Role Permissions
export interface RolePermissions {
  canViewAllUsers: boolean;
  canCreateUsers: boolean;
  canEditUsers: boolean;
  canDeleteUsers: boolean;
  canViewAllProjects: boolean;
  canCreateProjects: boolean;
  canEditProjects: boolean;
  canViewAllFinance: boolean;
  canApproveWithdrawals: boolean;
  canManageCommissions: boolean;
  canSendGlobalMessages: boolean;
  canViewTeamOnly: boolean;
  canManageTeam: boolean;
  canGenerateLinks: boolean;
  canRequestWithdrawal: boolean;
}

export const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  GERENTE: {
    canViewAllUsers: true,
    canCreateUsers: true,
    canEditUsers: true,
    canDeleteUsers: true,
    canViewAllProjects: true,
    canCreateProjects: true,
    canEditProjects: true,
    canViewAllFinance: true,
    canApproveWithdrawals: true,
    canManageCommissions: true,
    canSendGlobalMessages: true,
    canViewTeamOnly: false,
    canManageTeam: true,
    canGenerateLinks: false,
    canRequestWithdrawal: false,
  },
  LIDER: {
    canViewAllUsers: false,
    canCreateUsers: false,
    canEditUsers: false,
    canDeleteUsers: false,
    canViewAllProjects: true,
    canCreateProjects: false,
    canEditProjects: false,
    canViewAllFinance: false,
    canApproveWithdrawals: false,
    canManageCommissions: false,
    canSendGlobalMessages: false,
    canViewTeamOnly: true,
    canManageTeam: true,
    canGenerateLinks: false,
    canRequestWithdrawal: true,
  },
  DIVULGADOR: {
    canViewAllUsers: false,
    canCreateUsers: false,
    canEditUsers: false,
    canDeleteUsers: false,
    canViewAllProjects: true,
    canCreateProjects: false,
    canEditProjects: false,
    canViewAllFinance: false,
    canApproveWithdrawals: false,
    canManageCommissions: false,
    canSendGlobalMessages: false,
    canViewTeamOnly: false,
    canManageTeam: false,
    canGenerateLinks: true,
    canRequestWithdrawal: true,
  },
  AFILIADO: {
    canViewAllUsers: false,
    canCreateUsers: false,
    canEditUsers: false,
    canDeleteUsers: false,
    canViewAllProjects: true,
    canCreateProjects: false,
    canEditProjects: false,
    canViewAllFinance: false,
    canApproveWithdrawals: false,
    canManageCommissions: false,
    canSendGlobalMessages: false,
    canViewTeamOnly: false,
    canManageTeam: false,
    canGenerateLinks: true,
    canRequestWithdrawal: true,
  },
};
