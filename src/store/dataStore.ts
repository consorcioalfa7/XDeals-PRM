// ==========================================
// XDeals Control - Data Store (Zustand)
// ==========================================

import { create } from 'zustand';
import type { 
  User, 
  Project, 
  Commission, 
  Withdrawal, 
  Transaction, 
  Team,
  AffiliateLink,
  Message,
  Notification,
  Balance,
  UserRole
} from '@/types';

interface DataState {
  // Data
  users: User[];
  projects: Project[];
  commissions: Commission[];
  withdrawals: Withdrawal[];
  transactions: Transaction[];
  teams: Team[];
  affiliateLinks: AffiliateLink[];
  messages: Message[];
  notifications: Notification[];
  balances: Balance[];
  
  // Loading states
  isLoading: boolean;
  
  // Actions - Users
  addUser: (user: User) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
  
  // Actions - Projects
  addProject: (project: Project) => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  
  // Actions - Commissions
  updateCommission: (projectId: string, data: Partial<Commission>) => void;
  
  // Actions - Withdrawals
  addWithdrawal: (withdrawal: Withdrawal) => void;
  updateWithdrawalStatus: (id: string, status: Withdrawal['status']) => void;
  
  // Actions - Transactions
  addTransaction: (transaction: Transaction) => void;
  
  // Actions - Links
  addAffiliateLink: (link: AffiliateLink) => void;
  
  // Actions - Messages
  addMessage: (message: Message) => void;
  markMessageAsRead: (id: string) => void;
  
  // Actions - Notifications
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (id: string) => void;
  
  // Actions - Balances
  updateBalance: (userId: string, data: Partial<Balance>) => void;
  releaseBalance: (userId: string, amount: number) => void;
}

// Generate IDs
const generateId = () => `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Initial Mock Data
const INITIAL_USERS: User[] = [
  {
    id: 'usr_001',
    nickname: 'Ghost',
    contact: 'ghost@xdeals.com',
    role: 'GERENTE' as UserRole,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date(),
    balance: 50000,
    blockedBalance: 10000,
  },
  {
    id: 'usr_002',
    nickname: 'Patrao2k',
    contact: 'patrao@xdeals.com',
    role: 'LIDER' as UserRole,
    teamId: 'team_001',
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date(),
    balance: 15000,
    blockedBalance: 3000,
  },
  {
    id: 'usr_003',
    nickname: 'Newyork123',
    contact: 'newyork@xdeals.com',
    role: 'DIVULGADOR' as UserRole,
    teamId: 'team_001',
    leaderId: 'usr_002',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date(),
    balance: 8000,
    blockedBalance: 1500,
  },
  {
    id: 'usr_004',
    nickname: 'Buenosaires',
    contact: 'buenos@xdeals.com',
    role: 'AFILIADO' as UserRole,
    teamId: 'team_001',
    leaderId: 'usr_002',
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date(),
    balance: 2500,
    blockedBalance: 500,
  },
  {
    id: 'usr_005',
    nickname: 'MiamiVibes',
    contact: 'miami@xdeals.com',
    role: 'DIVULGADOR' as UserRole,
    teamId: 'team_001',
    leaderId: 'usr_002',
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date(),
    balance: 5500,
    blockedBalance: 800,
  },
  {
    id: 'usr_006',
    nickname: 'LA_Finest',
    contact: 'la@xdeals.com',
    role: 'AFILIADO' as UserRole,
    teamId: 'team_001',
    leaderId: 'usr_002',
    createdAt: new Date('2024-04-15'),
    updatedAt: new Date(),
    balance: 1800,
    blockedBalance: 300,
  },
];

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj_001',
    name: 'DarkFinance Pro',
    flowId: 'flow_dark_001',
    status: 'ACTIVE',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date(),
    totalVolume: 1250000,
    totalConversions: 4500,
  },
  {
    id: 'proj_002',
    name: 'CryptoVault',
    flowId: 'flow_crypto_002',
    status: 'ACTIVE',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date(),
    totalVolume: 890000,
    totalConversions: 3200,
  },
  {
    id: 'proj_003',
    name: 'PaymentHub',
    flowId: 'flow_pay_003',
    status: 'ACTIVE',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date(),
    totalVolume: 650000,
    totalConversions: 2100,
  },
  {
    id: 'proj_004',
    name: 'InvestPortal',
    flowId: 'flow_inv_004',
    status: 'PAUSED',
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date(),
    totalVolume: 320000,
    totalConversions: 980,
  },
];

const INITIAL_COMMISSIONS: Commission[] = [
  {
    id: 'comm_001',
    projectId: 'proj_001',
    projectName: 'DarkFinance Pro',
    gerentePercent: 15,
    liderPercent: 10,
    divulgadorPercent: 5,
    afiliadoPercent: 3,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date(),
  },
  {
    id: 'comm_002',
    projectId: 'proj_002',
    projectName: 'CryptoVault',
    gerentePercent: 12,
    liderPercent: 8,
    divulgadorPercent: 4,
    afiliadoPercent: 2,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date(),
  },
  {
    id: 'comm_003',
    projectId: 'proj_003',
    projectName: 'PaymentHub',
    gerentePercent: 10,
    liderPercent: 7,
    divulgadorPercent: 5,
    afiliadoPercent: 3,
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date(),
  },
  {
    id: 'comm_004',
    projectId: 'proj_004',
    projectName: 'InvestPortal',
    gerentePercent: 18,
    liderPercent: 12,
    divulgadorPercent: 6,
    afiliadoPercent: 4,
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date(),
  },
];

const INITIAL_WITHDRAWALS: Withdrawal[] = [
  {
    id: 'wd_001',
    userId: 'usr_002',
    userName: 'Patrao2k',
    amount: 5000,
    method: 'PIX',
    destination: 'patrao@pix.com',
    status: 'PENDING',
    createdAt: new Date('2024-05-01'),
  },
  {
    id: 'wd_002',
    userId: 'usr_003',
    userName: 'Newyork123',
    amount: 2000,
    method: 'DARKPIX',
    destination: 'dark_addr_12345',
    status: 'PENDING',
    createdAt: new Date('2024-05-02'),
  },
  {
    id: 'wd_003',
    userId: 'usr_004',
    userName: 'Buenosaires',
    amount: 800,
    method: 'PIX',
    destination: 'buenos@pix.com',
    status: 'APPROVED',
    createdAt: new Date('2024-04-28'),
    processedAt: new Date('2024-04-29'),
  },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_001',
    userId: 'usr_003',
    type: 'CREDIT',
    amount: 1500,
    description: 'Comissão - DarkFinance Pro',
    projectId: 'proj_001',
    status: 'COMPLETED',
    createdAt: new Date('2024-05-01'),
  },
  {
    id: 'tx_002',
    userId: 'usr_004',
    type: 'CREDIT',
    amount: 800,
    description: 'Comissão - CryptoVault',
    projectId: 'proj_002',
    status: 'COMPLETED',
    createdAt: new Date('2024-05-01'),
  },
  {
    id: 'tx_003',
    userId: 'usr_002',
    type: 'RELEASE',
    amount: 3000,
    description: 'Liberação de saldo bloqueado',
    status: 'COMPLETED',
    createdAt: new Date('2024-04-30'),
  },
  {
    id: 'tx_004',
    userId: 'usr_005',
    type: 'CREDIT',
    amount: 1200,
    description: 'Comissão - PaymentHub',
    projectId: 'proj_003',
    status: 'COMPLETED',
    createdAt: new Date('2024-05-02'),
  },
  {
    id: 'tx_005',
    userId: 'usr_006',
    type: 'CREDIT',
    amount: 450,
    description: 'Comissão - DarkFinance Pro',
    projectId: 'proj_001',
    status: 'COMPLETED',
    createdAt: new Date('2024-05-02'),
  },
];

const INITIAL_TEAMS: Team[] = [
  {
    id: 'team_001',
    name: 'Equipe Patrao2k',
    leaderId: 'usr_002',
    leaderName: 'Patrao2k',
    totalVolume: 450000,
    totalCommissions: 35000,
    createdAt: new Date('2024-02-15'),
    members: [
      { id: 'usr_003', nickname: 'Newyork123', role: 'DIVULGADOR', volume: 180000, conversions: 650, balance: 8000 },
      { id: 'usr_005', nickname: 'MiamiVibes', role: 'DIVULGADOR', volume: 120000, conversions: 420, balance: 5500 },
      { id: 'usr_004', nickname: 'Buenosaires', role: 'AFILIADO', volume: 85000, conversions: 300, balance: 2500 },
      { id: 'usr_006', nickname: 'LA_Finest', role: 'AFILIADO', volume: 65000, conversions: 220, balance: 1800 },
    ],
  },
];

const INITIAL_BALANCES: Balance[] = [
  { userId: 'usr_001', userName: 'Ghost', userRole: 'GERENTE', available: 50000, blocked: 10000, pendingWithdrawal: 0, totalEarned: 150000 },
  { userId: 'usr_002', userName: 'Patrao2k', userRole: 'LIDER', available: 15000, blocked: 3000, pendingWithdrawal: 5000, totalEarned: 45000 },
  { userId: 'usr_003', userName: 'Newyork123', userRole: 'DIVULGADOR', available: 8000, blocked: 1500, pendingWithdrawal: 2000, totalEarned: 25000 },
  { userId: 'usr_004', userName: 'Buenosaires', userRole: 'AFILIADO', available: 2500, blocked: 500, pendingWithdrawal: 0, totalEarned: 8000 },
  { userId: 'usr_005', userName: 'MiamiVibes', userRole: 'DIVULGADOR', available: 5500, blocked: 800, pendingWithdrawal: 0, totalEarned: 18000 },
  { userId: 'usr_006', userName: 'LA_Finest', userRole: 'AFILIADO', available: 1800, blocked: 300, pendingWithdrawal: 0, totalEarned: 5500 },
];

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif_001',
    userId: 'usr_001',
    type: 'INFO',
    title: 'Novo saque solicitado',
    message: 'Patrao2k solicitou um saque de R$ 5.000,00',
    read: false,
    createdAt: new Date('2024-05-01'),
  },
  {
    id: 'notif_002',
    userId: 'usr_001',
    type: 'SUCCESS',
    title: 'Meta atingida',
    message: 'Equipe Patrao2k atingiu a meta mensal!',
    read: false,
    createdAt: new Date('2024-04-30'),
  },
  {
    id: 'notif_003',
    userId: 'usr_001',
    type: 'WARNING',
    title: 'Projeto pausado',
    message: 'InvestPortal foi pausado automaticamente',
    read: false,
    createdAt: new Date('2024-04-29'),
  },
];

const INITIAL_AFFILIATE_LINKS: AffiliateLink[] = [
  {
    id: 'link_001',
    userId: 'usr_003',
    projectId: 'proj_001',
    projectName: 'DarkFinance Pro',
    code: 'NYC_DF_001',
    url: 'https://dark.finance/r/NYC_DF_001',
    clicks: 1250,
    conversions: 85,
    createdAt: new Date('2024-03-05'),
  },
  {
    id: 'link_002',
    userId: 'usr_003',
    projectId: 'proj_002',
    projectName: 'CryptoVault',
    code: 'NYC_CV_001',
    url: 'https://cryptovault.io/r/NYC_CV_001',
    clicks: 890,
    conversions: 52,
    createdAt: new Date('2024-03-10'),
  },
  {
    id: 'link_003',
    userId: 'usr_004',
    projectId: 'proj_001',
    projectName: 'DarkFinance Pro',
    code: 'BA_DF_001',
    url: 'https://dark.finance/r/BA_DF_001',
    clicks: 450,
    conversions: 28,
    createdAt: new Date('2024-03-15'),
  },
  {
    id: 'link_004',
    userId: 'usr_005',
    projectId: 'proj_003',
    projectName: 'PaymentHub',
    code: 'MIA_PH_001',
    url: 'https://paymenthub.com/r/MIA_PH_001',
    clicks: 620,
    conversions: 38,
    createdAt: new Date('2024-04-02'),
  },
];

export const useDataStore = create<DataState>((set) => ({
  users: INITIAL_USERS,
  projects: INITIAL_PROJECTS,
  commissions: INITIAL_COMMISSIONS,
  withdrawals: INITIAL_WITHDRAWALS,
  transactions: INITIAL_TRANSACTIONS,
  teams: INITIAL_TEAMS,
  affiliateLinks: INITIAL_AFFILIATE_LINKS,
  messages: [],
  notifications: INITIAL_NOTIFICATIONS,
  balances: INITIAL_BALANCES,
  isLoading: false,

  // User Actions
  addUser: (user) =>
    set((state) => ({
      users: [...state.users, { ...user, id: generateId() }],
    })),
  
  updateUser: (id, data) =>
    set((state) => ({
      users: state.users.map((u) =>
        u.id === id ? { ...u, ...data, updatedAt: new Date() } : u
      ),
    })),
  
  deleteUser: (id) =>
    set((state) => ({
      users: state.users.filter((u) => u.id !== id),
    })),

  // Project Actions
  addProject: (project) =>
    set((state) => ({
      projects: [
        ...state.projects,
        {
          ...project,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
          totalVolume: 0,
          totalConversions: 0,
        },
      ],
    })),
  
  updateProject: (id, data) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, ...data, updatedAt: new Date() } : p
      ),
    })),

  // Commission Actions
  updateCommission: (projectId, data) =>
    set((state) => ({
      commissions: state.commissions.map((c) =>
        c.projectId === projectId ? { ...c, ...data, updatedAt: new Date() } : c
      ),
    })),

  // Withdrawal Actions
  addWithdrawal: (withdrawal) =>
    set((state) => ({
      withdrawals: [
        { ...withdrawal, id: generateId(), createdAt: new Date() },
        ...state.withdrawals,
      ],
    })),
  
  updateWithdrawalStatus: (id, status) =>
    set((state) => ({
      withdrawals: state.withdrawals.map((w) =>
        w.id === id
          ? { ...w, status, processedAt: status !== 'PENDING' ? new Date() : w.processedAt }
          : w
      ),
    })),

  // Transaction Actions
  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [
        { ...transaction, id: generateId(), createdAt: new Date() },
        ...state.transactions,
      ],
    })),

  // Link Actions
  addAffiliateLink: (link) =>
    set((state) => ({
      affiliateLinks: [
        { ...link, id: generateId(), createdAt: new Date() },
        ...state.affiliateLinks,
      ],
    })),

  // Message Actions
  addMessage: (message) =>
    set((state) => ({
      messages: [
        { ...message, id: generateId(), createdAt: new Date(), read: false },
        ...state.messages,
      ],
    })),
  
  markMessageAsRead: (id) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, read: true } : m
      ),
    })),

  // Notification Actions
  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        { ...notification, id: generateId(), createdAt: new Date(), read: false },
        ...state.notifications,
      ],
    })),
  
  markNotificationAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  // Balance Actions
  updateBalance: (userId, data) =>
    set((state) => ({
      balances: state.balances.map((b) =>
        b.userId === userId ? { ...b, ...data } : b
      ),
    })),
  
  releaseBalance: (userId, amount) =>
    set((state) => ({
      balances: state.balances.map((b) =>
        b.userId === userId
          ? { ...b, blocked: Math.max(0, b.blocked - amount), available: b.available + amount }
          : b
      ),
    })),
}));
