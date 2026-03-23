// ==========================================
// XDeals Control - React Query Hooks
// ==========================================

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { useDataStore } from '@/store';
import { useToast } from '@/hooks/use-toast';

// Query Keys
export const QUERY_KEYS = {
  projects: ['projects'] as const,
  users: ['users'] as const,
  balances: ['balances'] as const,
  withdrawals: ['withdrawals'] as const,
  commissions: ['commissions'] as const,
  teams: ['teams'] as const,
  links: ['links'] as const,
  notifications: ['notifications'] as const,
};

// ==========================================
// Projects Hooks
// ==========================================
export function useProjects() {
  const localProjects = useDataStore((state) => state.projects);
  
  const query = useQuery({
    queryKey: QUERY_KEYS.projects,
    queryFn: () => api.projects.getAll(),
    // Use local data as initial data
    initialData: localProjects,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
  
  // Return local data if API fails
  return {
    ...query,
    data: query.data || localProjects,
  };
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const addProject = useDataStore((state) => state.addProject);
  
  return useMutation({
    mutationFn: api.projects.create,
    onSuccess: (response, variables) => {
      if (response.success && response.data) {
        // Update local store
        addProject(response.data);
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.projects });
        toast({
          title: 'Projeto criado',
          description: `Projeto "${variables.name}" criado com sucesso.`,
        });
      }
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Erro ao criar projeto',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    },
  });
}

// ==========================================
// Users Hooks
// ==========================================
export function useUsers() {
  const localUsers = useDataStore((state) => state.users);
  
  const query = useQuery({
    queryKey: QUERY_KEYS.users,
    queryFn: () => api.users.getAll(),
    initialData: localUsers,
    staleTime: 5 * 60 * 1000,
  });
  
  return {
    ...query,
    data: query.data || localUsers,
  };
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const addUser = useDataStore((state) => state.addUser);
  
  return useMutation({
    mutationFn: api.users.create,
    onSuccess: (response, variables) => {
      if (response.success && response.data) {
        addUser(response.data);
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.users });
        toast({
          title: 'Usuário criado',
          description: `Usuário "${variables.nickname}" criado com sucesso.`,
        });
      }
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Erro ao criar usuário',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    },
  });
}

// ==========================================
// Finance Hooks
// ==========================================
export function useBalances() {
  const localBalances = useDataStore((state) => state.balances);
  
  const query = useQuery({
    queryKey: QUERY_KEYS.balances,
    queryFn: () => api.finance.getBalances(),
    initialData: localBalances,
    staleTime: 2 * 60 * 1000,
  });
  
  return {
    ...query,
    data: query.data || localBalances,
  };
}

export function useWithdrawals() {
  const localWithdrawals = useDataStore((state) => state.withdrawals);
  
  const query = useQuery({
    queryKey: QUERY_KEYS.withdrawals,
    queryFn: () => api.finance.getWithdrawals(),
    initialData: localWithdrawals,
    staleTime: 1 * 60 * 1000,
  });
  
  return {
    ...query,
    data: query.data || localWithdrawals,
  };
}

export function useRequestWithdrawal() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const addWithdrawal = useDataStore((state) => state.addWithdrawal);
  
  return useMutation({
    mutationFn: api.finance.withdraw,
    onSuccess: (response) => {
      if (response.success && response.data) {
        addWithdrawal(response.data);
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.withdrawals });
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.balances });
        toast({
          title: 'Saque solicitado',
          description: `Saque de R$ ${response.data.amount.toFixed(2)} solicitado com sucesso.`,
        });
      }
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Erro ao solicitar saque',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    },
  });
}

export function useApproveWithdrawal() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const updateWithdrawalStatus = useDataStore((state) => state.updateWithdrawalStatus);
  
  return useMutation({
    mutationFn: api.finance.approveWithdrawal,
    onSuccess: (response, id) => {
      if (response.success && response.data) {
        updateWithdrawalStatus(id, response.data.status);
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.withdrawals });
        toast({
          title: 'Saque aprovado',
          description: 'O saque foi aprovado com sucesso.',
        });
      }
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Erro ao aprovar saque',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    },
  });
}

export function useReleaseBalance() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const releaseBalance = useDataStore((state) => state.releaseBalance);
  
  return useMutation({
    mutationFn: api.finance.release,
    onSuccess: (response, variables) => {
      if (response.success) {
        releaseBalance(variables.userId, variables.amount);
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.balances });
        toast({
          title: 'Saldo liberado',
          description: `R$ ${variables.amount.toFixed(2)} liberado com sucesso.`,
        });
      }
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Erro ao liberar saldo',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    },
  });
}

// ==========================================
// Commissions Hooks
// ==========================================
export function useCommissions() {
  const localCommissions = useDataStore((state) => state.commissions);
  
  const query = useQuery({
    queryKey: QUERY_KEYS.commissions,
    queryFn: () => api.commissions.getAll(),
    initialData: localCommissions,
    staleTime: 10 * 60 * 1000,
  });
  
  return {
    ...query,
    data: query.data || localCommissions,
  };
}

export function useUpdateCommission() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const updateCommission = useDataStore((state) => state.updateCommission);
  
  return useMutation({
    mutationFn: ({ projectId, data }: { projectId: string; data: Parameters<typeof api.commissions.update>[1] }) =>
      api.commissions.update(projectId, data),
    onSuccess: (response, variables) => {
      if (response.success && response.data) {
        updateCommission(variables.projectId, response.data);
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.commissions });
        toast({
          title: 'Comissão atualizada',
          description: 'As percentagens foram atualizadas com sucesso.',
        });
      }
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Erro ao atualizar comissão',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    },
  });
}

// ==========================================
// Teams Hooks
// ==========================================
export function useTeams() {
  const localTeams = useDataStore((state) => state.teams);
  
  const query = useQuery({
    queryKey: QUERY_KEYS.teams,
    queryFn: () => api.teams.getAll(),
    initialData: localTeams,
    staleTime: 5 * 60 * 1000,
  });
  
  return {
    ...query,
    data: query.data || localTeams,
  };
}

// ==========================================
// Links Hooks
// ==========================================
export function useAffiliateLinks(userId?: string) {
  const localLinks = useDataStore((state) => state.affiliateLinks);
  const userLinks = userId
    ? localLinks.filter((l) => l.userId === userId)
    : localLinks;
  
  const query = useQuery({
    queryKey: [...QUERY_KEYS.links, userId],
    queryFn: () => api.links.getAll(userId),
    initialData: userLinks,
    staleTime: 5 * 60 * 1000,
  });
  
  return {
    ...query,
    data: query.data || userLinks,
  };
}

export function useCreateLink() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const addAffiliateLink = useDataStore((state) => state.addAffiliateLink);
  
  return useMutation({
    mutationFn: api.links.create,
    onSuccess: (response) => {
      if (response.success && response.data) {
        addAffiliateLink(response.data);
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.links });
        toast({
          title: 'Link criado',
          description: 'Link de afiliado gerado com sucesso.',
        });
      }
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Erro ao criar link',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    },
  });
}

// ==========================================
// Notifications Hooks
// ==========================================
export function useNotifications(userId: string) {
  const localNotifications = useDataStore((state) => state.notifications);
  const userNotifications = localNotifications.filter((n) => n.userId === userId);
  
  const query = useQuery({
    queryKey: [...QUERY_KEYS.notifications, userId],
    queryFn: () => api.notifications.getAll(userId),
    initialData: userNotifications,
    staleTime: 1 * 60 * 1000,
  });
  
  return {
    ...query,
    data: query.data || userNotifications,
  };
}

export function useSendMessage() {
  const { toast } = useToast();
  const addMessage = useDataStore((state) => state.addMessage);
  
  return useMutation({
    mutationFn: api.notifications.send,
    onSuccess: (response) => {
      if (response.success && response.data) {
        addMessage(response.data);
        toast({
          title: 'Mensagem enviada',
          description: 'A mensagem foi enviada com sucesso.',
        });
      }
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Erro ao enviar mensagem',
        description: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    },
  });
}
