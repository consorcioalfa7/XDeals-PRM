'use client';

// ==========================================
// XDeals Control - Main Application Page
// ==========================================

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wallet, 
  Users, 
  TrendingUp, 
  Clock, 
  Plus, 
  ArrowRightLeft,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FolderKanban,
  Link2,
  BarChart3,
  Send,
  Settings,
  UserPlus,
  Eye,
} from 'lucide-react';
import { useAuthStore, useDataStore, useUIStore } from '@/store';
import { LoginPage } from '@/components/layout/LoginPage';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/modules/KPICard';
import { DataTable } from '@/components/modules/DataTable';
import { 
  ChartCard, 
  AreaChartComponent, 
  BarChartComponent, 
  PieChartComponent 
} from '@/components/modules/Charts';
import {
  CreateUserModal,
  CreateProjectModal,
  CommissionModal,
  WithdrawalModal,
  ConfirmModal,
  SendMessageModal,
} from '@/components/modules/Modals';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useHydration } from '@/hooks/useHydration';
import { cn } from '@/lib/utils';
import type { 
  UserRole, 
  User, 
  Project, 
  Commission, 
  Withdrawal, 
  Transaction,
  Balance,
  AffiliateLink,
  TeamMember,
} from '@/types';

// Format currency
const formatCurrency = (value: number) => 
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

// Format date
const formatDate = (date: Date) => 
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(date));

// Status Badge Component
interface StatusBadgeProps {
  status: string;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const variants: Record<string, string> = {
    ACTIVE: 'bg-primary/20 text-primary',
    PAUSED: 'bg-yellow-500/20 text-yellow-500',
    ARCHIVED: 'bg-muted text-muted-foreground',
    PENDING: 'bg-yellow-500/20 text-yellow-500',
    APPROVED: 'bg-primary/20 text-primary',
    REJECTED: 'bg-destructive/20 text-destructive',
    COMPLETED: 'bg-primary/20 text-primary',
    CANCELLED: 'bg-muted text-muted-foreground',
  };
  
  const labels: Record<string, string> = {
    ACTIVE: 'Ativo',
    PAUSED: 'Pausado',
    ARCHIVED: 'Arquivado',
    PENDING: 'Pendente',
    APPROVED: 'Aprovado',
    REJECTED: 'Rejeitado',
    COMPLETED: 'Concluído',
    CANCELLED: 'Cancelado',
  };
  
  return (
    <Badge className={cn('font-medium', variants[status] || 'bg-muted text-muted-foreground')}>
      {labels[status] || status}
    </Badge>
  );
}

// ==========================================
// GERENTE DASHBOARD
// ==========================================
function GerenteDashboard() {
  const { user } = useAuthStore();
  const { 
    projects, 
    users, 
    commissions, 
    withdrawals, 
    transactions, 
    balances,
    addProject,
    addUser,
    updateWithdrawalStatus,
    addTransaction,
    addNotification,
  } = useDataStore();
  const { toast } = useToast();
  
  // Modal states
  const [createUserOpen, setCreateUserOpen] = useState(false);
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  const [commissionModalOpen, setCommissionModalOpen] = useState(false);
  const [selectedCommission, setSelectedCommission] = useState<Commission | null>(null);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{ type: string; id: string } | null>(null);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  
  // Calculate KPIs
  const totalVolume = projects.reduce((sum, p) => sum + p.totalVolume, 0);
  const totalConversions = projects.reduce((sum, p) => sum + p.totalConversions, 0);
  const pendingWithdrawals = withdrawals.filter(w => w.status === 'PENDING');
  const totalPending = pendingWithdrawals.reduce((sum, w) => sum + w.amount, 0);
  const totalBalance = balances.reduce((sum, b) => sum + b.available + b.blocked, 0);
  
  // Chart data
  const volumeChartData = [
    { name: 'Jan', volume: 180000, conversions: 650 },
    { name: 'Fev', volume: 220000, conversions: 780 },
    { name: 'Mar', volume: 195000, conversions: 690 },
    { name: 'Abr', volume: 280000, conversions: 920 },
    { name: 'Mai', volume: 310000, conversions: 1050 },
    { name: 'Jun', volume: 290000, conversions: 980 },
  ];
  
  const projectPieData = projects.map(p => ({
    name: p.name,
    value: p.totalVolume,
  }));
  
  const userDistributionData = [
    { name: 'Líderes', value: users.filter(u => u.role === 'LIDER').length, color: '#3B82F6' },
    { name: 'Divulgadores', value: users.filter(u => u.role === 'DIVULGADOR').length, color: '#8B5CF6' },
    { name: 'Afiliados', value: users.filter(u => u.role === 'AFILIADO').length, color: '#F59E0B' },
  ];
  
  // Handlers
  const handleCreateUser = (data: { nickname: string; contact: string; password: string; role: UserRole }) => {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
      balance: 0,
      blockedBalance: 0,
    };
    addUser(newUser);
    setCreateUserOpen(false);
    toast({ title: 'Utilizador criado', description: `${data.nickname} foi criado com sucesso.` });
  };
  
  const handleCreateProject = (data: { name: string; flowId: string }) => {
    addProject({
      name: data.name,
      flowId: data.flowId,
      status: 'ACTIVE',
    });
    setCreateProjectOpen(false);
    toast({ title: 'Projeto criado', description: `${data.name} foi criado com sucesso.` });
  };
  
  const handleUpdateCommission = (data: Partial<Commission>) => {
    if (selectedCommission) {
      // Update logic here
      setCommissionModalOpen(false);
      toast({ title: 'Comissão atualizada', description: 'As percentagens foram atualizadas.' });
    }
  };
  
  const handleWithdrawalAction = (type: 'approve' | 'reject', id: string) => {
    setConfirmAction({ type, id });
    setConfirmModalOpen(true);
  };
  
  const confirmWithdrawalAction = () => {
    if (confirmAction) {
      const newStatus = confirmAction.type === 'approve' ? 'APPROVED' : 'REJECTED';
      updateWithdrawalStatus(confirmAction.id, newStatus);
      setConfirmModalOpen(false);
      toast({ 
        title: confirmAction.type === 'approve' ? 'Saque aprovado' : 'Saque rejeitado',
        description: `O saque foi ${confirmAction.type === 'approve' ? 'aprovado' : 'rejeitado'} com sucesso.`
      });
    }
  };
  
  // Tables
  const projectColumns = [
    { key: 'name', header: 'Projeto', sortable: true },
    { key: 'flowId', header: 'Flow ID', sortable: true },
    { 
      key: 'status', 
      header: 'Status',
      render: (value: unknown) => <StatusBadge status={value as string} />
    },
    { 
      key: 'totalVolume', 
      header: 'Volume',
      render: (value: unknown) => formatCurrency(value as number)
    },
    { key: 'totalConversions', header: 'Conversões', render: (value: unknown) => (value as number).toLocaleString() },
    { 
      key: 'actions', 
      header: '',
      render: (_: unknown, row: Record<string, unknown>) => (
        <Button 
          size="sm" 
          variant="ghost" 
          className="text-primary hover:text-primary"
          onClick={() => {
            const commission = commissions.find(c => c.projectId === row.id);
            if (commission) {
              setSelectedCommission(commission);
              setCommissionModalOpen(true);
            }
          }}
        >
          <Settings className="w-4 h-4 mr-1" />
          Comissão
        </Button>
      )
    },
  ];
  
  const withdrawalColumns = [
    { key: 'userName', header: 'Utilizador', sortable: true },
    { 
      key: 'amount', 
      header: 'Valor',
      render: (value: unknown) => <span className="font-medium">{formatCurrency(value as number)}</span>
    },
    { key: 'method', header: 'Método' },
    { 
      key: 'status', 
      header: 'Status',
      render: (value: unknown) => <StatusBadge status={value as string} />
    },
    { 
      key: 'createdAt', 
      header: 'Data',
      render: (value: unknown) => formatDate(value as Date)
    },
    { 
      key: 'actions', 
      header: '',
      render: (_: unknown, row: Record<string, unknown>) => 
        row.status === 'PENDING' ? (
          <div className="flex gap-2">
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-primary hover:text-primary"
              onClick={() => handleWithdrawalAction('approve', row.id as string)}
            >
              <CheckCircle2 className="w-4 h-4" />
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-destructive hover:text-destructive"
              onClick={() => handleWithdrawalAction('reject', row.id as string)}
            >
              <XCircle className="w-4 h-4" />
            </Button>
          </div>
        ) : null
    },
  ];
  
  const userColumns = [
    { key: 'nickname', header: 'Nickname', sortable: true },
    { key: 'contact', header: 'Contacto' },
    { 
      key: 'role', 
      header: 'Função',
      render: (value: unknown) => {
        const labels: Record<string, string> = {
          GERENTE: 'Gerente',
          LIDER: 'Líder',
          DIVULGADOR: 'Divulgador',
          AFILIADO: 'Afiliado',
        };
        return <Badge variant="secondary">{labels[value as string] || value}</Badge>;
      }
    },
    { 
      key: 'balance', 
      header: 'Saldo',
      render: (value: unknown) => formatCurrency(value as number)
    },
    { 
      key: 'blockedBalance', 
      header: 'Bloqueado',
      render: (value: unknown) => <span className="text-yellow-500">{formatCurrency(value as number)}</span>
    },
  ];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard Gerente</h1>
          <p className="text-muted-foreground">Visão geral do sistema XDeals Control</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-border" onClick={() => setMessageModalOpen(true)}>
            <Send className="w-4 h-4 mr-2" />
            Enviar Mensagem
          </Button>
          <Button variant="outline" className="border-border" onClick={() => setCreateProjectOpen(true)}>
            <FolderKanban className="w-4 h-4 mr-2" />
            Novo Projeto
          </Button>
          <Button className="bg-primary hover:bg-primary/90" onClick={() => setCreateUserOpen(true)}>
            <UserPlus className="w-4 h-4 mr-2" />
            Novo Utilizador
          </Button>
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Volume Total"
          value={totalVolume}
          prefix="R$"
          change={12.5}
          changeLabel="vs mês anterior"
          icon={TrendingUp}
          trend="up"
        />
        <KPICard
          title="Total Conversões"
          value={totalConversions}
          change={8.2}
          changeLabel="vs mês anterior"
          icon={ArrowRightLeft}
          trend="up"
        />
        <KPICard
          title="Saques Pendentes"
          value={totalPending}
          prefix="R$"
          subtitle={`${pendingWithdrawals.length} solicitações`}
          icon={Clock}
        />
        <KPICard
          title="Total Utilizadores"
          value={users.length}
          change={3}
          changeLabel="novos este mês"
          icon={Users}
          trend="up"
        />
      </div>
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartCard 
          title="Volume Mensal" 
          description="Evolução do volume e conversões"
          className="lg:col-span-2"
        >
          <AreaChartComponent
            data={volumeChartData}
            dataKeys={[
              { key: 'volume', name: 'Volume', color: '#10B981' },
              { key: 'conversions', name: 'Conversões', color: '#3B82F6' },
            ]}
            formatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`}
          />
        </ChartCard>
        
        <ChartCard title="Distribuição de Utilizadores">
          <PieChartComponent
            data={userDistributionData}
            height={220}
            showLegend={false}
          />
          <div className="flex justify-center gap-4 mt-4">
            {userDistributionData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-muted-foreground">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
      
      {/* Main Content Tabs */}
      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList className="bg-muted border-border">
          <TabsTrigger value="projects">Projetos</TabsTrigger>
          <TabsTrigger value="users">Utilizadores</TabsTrigger>
          <TabsTrigger value="withdrawals">Saques Pendentes</TabsTrigger>
          <TabsTrigger value="finance">Financeiro</TabsTrigger>
        </TabsList>
        
        <TabsContent value="projects">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Projetos Activos</CardTitle>
              <CardDescription>Gestão de projetos e suas configurações</CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                data={projects as unknown as Record<string, unknown>[]} 
                columns={projectColumns}
                pageSize={5}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="users">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Utilizadores do Sistema</CardTitle>
              <CardDescription>Todos os utilizadores registados</CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                data={users as unknown as Record<string, unknown>[]} 
                columns={userColumns}
                pageSize={10}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="withdrawals">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Solicitações de Saque</CardTitle>
              <CardDescription>Aprove ou rejeite as solicitações de saque</CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                data={withdrawals as unknown as Record<string, unknown>[]} 
                columns={withdrawalColumns}
                pageSize={10}
                emptyMessage="Nenhum saque pendente"
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="finance">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Saldos por Utilizador</CardTitle>
                <CardDescription>Resumo financeiro de cada utilizador</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <div className="space-y-4">
                    {balances.map((balance) => (
                      <div 
                        key={balance.userId}
                        className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div>
                          <p className="font-medium text-foreground">{balance.userName}</p>
                          <p className="text-sm text-muted-foreground">{balance.userRole}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-foreground">{formatCurrency(balance.available)}</p>
                          <p className="text-sm text-yellow-500">Bloqueado: {formatCurrency(balance.blocked)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
            
            <ChartCard title="Volume por Projeto">
              <BarChartComponent
                data={projectPieData.map(p => ({ name: p.name.substring(0, 15), value: p.value }))}
                dataKeys={[{ key: 'value', name: 'Volume' }]}
                layout="vertical"
                height={300}
                formatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`}
              />
            </ChartCard>
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Modals */}
      <CreateUserModal
        open={createUserOpen}
        onOpenChange={setCreateUserOpen}
        onSubmit={handleCreateUser}
      />
      
      <CreateProjectModal
        open={createProjectOpen}
        onOpenChange={setCreateProjectOpen}
        onSubmit={handleCreateProject}
      />
      
      <CommissionModal
        open={commissionModalOpen}
        onOpenChange={setCommissionModalOpen}
        commission={selectedCommission}
        onSubmit={handleUpdateCommission}
      />
      
      <ConfirmModal
        open={confirmModalOpen}
        onOpenChange={setConfirmModalOpen}
        title={confirmAction?.type === 'approve' ? 'Aprovar Saque' : 'Rejeitar Saque'}
        description={
          confirmAction?.type === 'approve'
            ? 'Tem certeza que deseja aprovar este saque?'
            : 'Tem certeza que deseja rejeitar este saque?'
        }
        confirmText={confirmAction?.type === 'approve' ? 'Aprovar' : 'Rejeitar'}
        variant={confirmAction?.type === 'approve' ? 'default' : 'destructive'}
        onConfirm={confirmWithdrawalAction}
      />
      
      <SendMessageModal
        open={messageModalOpen}
        onOpenChange={setMessageModalOpen}
        onSubmit={(data) => {
          setMessageModalOpen(false);
          toast({ title: 'Mensagem enviada', description: 'A mensagem foi enviada com sucesso.' });
        }}
        recipients={users.map(u => ({ id: u.id, name: u.nickname }))}
      />
    </div>
  );
}

// ==========================================
// LIDER DASHBOARD
// ==========================================
function LiderDashboard() {
  const { user } = useAuthStore();
  const { users, teams, projects, commissions, affiliateLinks, balances, addWithdrawal, addTransaction } = useDataStore();
  const { toast } = useToast();
  
  const [createUserOpen, setCreateUserOpen] = useState(false);
  const [withdrawalOpen, setWithdrawalOpen] = useState(false);
  
  // Get team data
  const myTeam = teams.find(t => t.leaderId === user?.id);
  const teamMembers = users.filter(u => u.leaderId === user?.id);
  const myBalance = balances.find(b => b.userId === user?.id);
  
  // Calculate KPIs
  const teamVolume = teamMembers.reduce((sum, m) => sum + (m.balance || 0), 0);
  const myCommission = myBalance?.available || 0;
  
  // Chart data
  const teamPerformanceData = [
    { name: 'Jan', equipe: 45000, meta: 40000 },
    { name: 'Fev', equipe: 52000, meta: 45000 },
    { name: 'Mar', equipe: 48000, meta: 45000 },
    { name: 'Abr', equipe: 61000, meta: 50000 },
    { name: 'Mai', equipe: 68000, meta: 55000 },
    { name: 'Jun', equipe: 72000, meta: 60000 },
  ];
  
  const handleCreateUser = (data: { nickname: string; contact: string; password: string; role: UserRole }) => {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      ...data,
      role: data.role === 'LIDER' ? 'DIVULGADOR' : data.role,
      leaderId: user?.id,
      teamId: myTeam?.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      balance: 0,
      blockedBalance: 0,
    };
    // Add user logic
    setCreateUserOpen(false);
    toast({ title: 'Membro criado', description: `${data.nickname} foi adicionado à equipa.` });
  };
  
  const handleWithdrawal = (data: { amount: number; method: string; destination: string }) => {
    addWithdrawal({
      userId: user?.id || '',
      userName: user?.nickname || '',
      amount: data.amount,
      method: data.method as 'PIX' | 'DARKPIX' | 'CRYPTO',
      destination: data.destination,
      status: 'PENDING',
    });
    setWithdrawalOpen(false);
    toast({ title: 'Saque solicitado', description: `Saque de ${formatCurrency(data.amount)} solicitado.` });
  };
  
  const teamColumns = [
    { key: 'nickname', header: 'Nickname', sortable: true },
    { 
      key: 'role', 
      header: 'Função',
      render: (value: unknown) => {
        const labels: Record<string, string> = { DIVULGADOR: 'Divulgador', AFILIADO: 'Afiliado' };
        return <Badge variant="secondary">{labels[value as string] || value}</Badge>;
      }
    },
    { 
      key: 'balance', 
      header: 'Saldo',
      render: (value: unknown) => formatCurrency(value as number)
    },
    { 
      key: 'blockedBalance', 
      header: 'Bloqueado',
      render: (value: unknown) => <span className="text-yellow-500">{formatCurrency(value as number)}</span>
    },
  ];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard Líder</h1>
          <p className="text-muted-foreground">Gestão da equipa {myTeam?.name || ''}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-border" onClick={() => setWithdrawalOpen(true)}>
            <Wallet className="w-4 h-4 mr-2" />
            Solicitar Saque
          </Button>
          <Button className="bg-primary hover:bg-primary/90" onClick={() => setCreateUserOpen(true)}>
            <UserPlus className="w-4 h-4 mr-2" />
            Adicionar Membro
          </Button>
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Meu Saldo"
          value={myBalance?.available || 0}
          prefix="R$"
          icon={Wallet}
        />
        <KPICard
          title="Saldo Bloqueado"
          value={myBalance?.blocked || 0}
          prefix="R$"
          icon={Clock}
        />
        <KPICard
          title="Membros da Equipa"
          value={teamMembers.length}
          icon={Users}
        />
        <KPICard
          title="Total Ganho"
          value={myBalance?.totalEarned || 0}
          prefix="R$"
          icon={TrendingUp}
          trend="up"
        />
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard 
          title="Performance da Equipa" 
          description="Volume gerado vs meta"
        >
          <AreaChartComponent
            data={teamPerformanceData}
            dataKeys={[
              { key: 'equipe', name: 'Equipe', color: '#10B981' },
              { key: 'meta', name: 'Meta', color: '#6B7280' },
            ]}
            formatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`}
          />
        </ChartCard>
        
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Comissões Recebidas</CardTitle>
            <CardDescription>Percentagens por projeto</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[250px]">
              <div className="space-y-4">
                {commissions.map((comm) => (
                  <div key={comm.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">{comm.projectName}</span>
                    <Badge className="bg-primary/20 text-primary">{comm.liderPercent}%</Badge>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
      
      {/* Team Table */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Minha Equipa</CardTitle>
          <CardDescription>Membros sob sua gestão</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={teamMembers as unknown as Record<string, unknown>[]} 
            columns={teamColumns}
            pageSize={10}
            emptyMessage="Nenhum membro na equipa"
          />
        </CardContent>
      </Card>
      
      {/* Modals */}
      <CreateUserModal
        open={createUserOpen}
        onOpenChange={setCreateUserOpen}
        onSubmit={handleCreateUser}
        availableRoles={['DIVULGADOR', 'AFILIADO']}
      />
      
      <WithdrawalModal
        open={withdrawalOpen}
        onOpenChange={setWithdrawalOpen}
        onSubmit={handleWithdrawal}
        availableBalance={myBalance?.available || 0}
      />
    </div>
  );
}

// ==========================================
// DIVULGADOR / AFILIADO DASHBOARD
// ==========================================
function DivulgadorAfiliadoDashboard() {
  const { user } = useAuthStore();
  const { projects, affiliateLinks, balances, transactions, addWithdrawal, addAffiliateLink } = useDataStore();
  const { toast } = useToast();
  
  const [withdrawalOpen, setWithdrawalOpen] = useState(false);
  const [createLinkOpen, setCreateLinkOpen] = useState(false);
  
  // User data
  const myLinks = affiliateLinks.filter(l => l.userId === user?.id);
  const myBalance = balances.find(b => b.userId === user?.id);
  const myTransactions = transactions.filter(t => t.userId === user?.id).slice(0, 10);
  
  // Calculate totals
  const totalClicks = myLinks.reduce((sum, l) => sum + l.clicks, 0);
  const totalConversions = myLinks.reduce((sum, l) => sum + l.conversions, 0);
  const conversionRate = totalClicks > 0 ? ((totalConversions / totalClicks) * 100).toFixed(2) : '0';
  
  // Performance chart data
  const performanceData = [
    { name: 'Semana 1', cliques: 450, conversoes: 28 },
    { name: 'Semana 2', cliques: 520, conversoes: 35 },
    { name: 'Semana 3', cliques: 680, conversoes: 42 },
    { name: 'Semana 4', cliques: 750, conversoes: 51 },
  ];
  
  const handleWithdrawal = (data: { amount: number; method: string; destination: string }) => {
    addWithdrawal({
      userId: user?.id || '',
      userName: user?.nickname || '',
      amount: data.amount,
      method: data.method as 'PIX' | 'DARKPIX' | 'CRYPTO',
      destination: data.destination,
      status: 'PENDING',
    });
    setWithdrawalOpen(false);
    toast({ title: 'Saque solicitado', description: `Saque de ${formatCurrency(data.amount)} solicitado.` });
  };
  
  const handleCreateLink = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      const code = `${user?.nickname.substring(0, 3).toUpperCase()}_${project.name.substring(0, 2).toUpperCase()}_${Date.now().toString(36)}`;
      addAffiliateLink({
        userId: user?.id || '',
        projectId: project.id,
        projectName: project.name,
        code,
        url: `https://${project.name.toLowerCase().replace(/\s/g, '')}.io/r/${code}`,
        clicks: 0,
        conversions: 0,
      });
      toast({ title: 'Link criado', description: 'Seu link de afiliado foi gerado.' });
    }
    setCreateLinkOpen(false);
  };
  
  const linkColumns = [
    { key: 'projectName', header: 'Projeto', sortable: true },
    { key: 'code', header: 'Código', render: (value: unknown) => <code className="text-primary text-sm">{value as string}</code> },
    { key: 'clicks', header: 'Cliques', sortable: true },
    { key: 'conversions', header: 'Conversões', sortable: true },
    { 
      key: 'url', 
      header: 'Link',
      render: (value: unknown) => (
        <Button 
          size="sm" 
          variant="ghost" 
          className="text-primary"
          onClick={() => {
            navigator.clipboard.writeText(value as string);
            toast({ title: 'Link copiado' });
          }}
        >
          Copiar
        </Button>
      )
    },
  ];
  
  const transactionColumns = [
    { 
      key: 'createdAt', 
      header: 'Data',
      render: (value: unknown) => formatDate(value as Date)
    },
    { key: 'description', header: 'Descrição' },
    { 
      key: 'type', 
      header: 'Tipo',
      render: (value: unknown) => {
        const colors: Record<string, string> = {
          CREDIT: 'text-primary',
          DEBIT: 'text-destructive',
          RELEASE: 'text-primary',
          WITHDRAWAL: 'text-yellow-500',
        };
        const labels: Record<string, string> = {
          CREDIT: 'Crédito',
          DEBIT: 'Débito',
          RELEASE: 'Liberação',
          WITHDRAWAL: 'Saque',
        };
        return <span className={colors[value as string]}>{labels[value as string]}</span>;
      }
    },
    { 
      key: 'amount', 
      header: 'Valor',
      render: (value: unknown) => <span className="font-medium">{formatCurrency(value as number)}</span>
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (value: unknown) => <StatusBadge status={value as string} />
    },
  ];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Dashboard {user?.role === 'DIVULGADOR' ? 'Divulgador' : 'Afiliado'}
          </h1>
          <p className="text-muted-foreground">Bem-vindo, {user?.nickname}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-border" onClick={() => setWithdrawalOpen(true)}>
            <Wallet className="w-4 h-4 mr-2" />
            Solicitar Saque
          </Button>
          <Button className="bg-primary hover:bg-primary/90" onClick={() => setCreateLinkOpen(true)}>
            <Link2 className="w-4 h-4 mr-2" />
            Gerar Link
          </Button>
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Saldo Disponível"
          value={myBalance?.available || 0}
          prefix="R$"
          icon={Wallet}
        />
        <KPICard
          title="Saldo Bloqueado"
          value={myBalance?.blocked || 0}
          prefix="R$"
          icon={Clock}
        />
        <KPICard
          title="Total Cliques"
          value={totalClicks}
          icon={BarChart3}
          change={15}
          trend="up"
        />
        <KPICard
          title="Taxa de Conversão"
          value={conversionRate}
          suffix="%"
          icon={TrendingUp}
        />
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Performance Semanal">
          <BarChartComponent
            data={performanceData}
            dataKeys={[
              { key: 'cliques', name: 'Cliques', color: '#3B82F6' },
              { key: 'conversoes', name: 'Conversões', color: '#10B981' },
            ]}
            formatter={(v) => v.toString()}
          />
        </ChartCard>
        
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Links Activos</CardTitle>
            <CardDescription>Seus links de afiliado</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[200px]">
              <div className="space-y-3">
                {myLinks.length > 0 ? myLinks.map((link) => (
                  <div key={link.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium text-foreground">{link.projectName}</p>
                      <code className="text-xs text-primary">{link.code}</code>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">{link.clicks} cliques</p>
                      <p className="text-sm text-primary">{link.conversions} conversões</p>
                    </div>
                  </div>
                )) : (
                  <div className="text-center text-muted-foreground py-8">
                    Nenhum link activo. Clique em "Gerar Link" para criar.
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
      
      {/* Tabs */}
      <Tabs defaultValue="links" className="space-y-4">
        <TabsList className="bg-muted border-border">
          <TabsTrigger value="links">Meus Links</TabsTrigger>
          <TabsTrigger value="transactions">Transações</TabsTrigger>
        </TabsList>
        
        <TabsContent value="links">
          <Card className="border-border bg-card">
            <CardContent className="pt-6">
              <DataTable 
                data={myLinks as unknown as Record<string, unknown>[]} 
                columns={linkColumns}
                pageSize={10}
                emptyMessage="Nenhum link criado"
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="transactions">
          <Card className="border-border bg-card">
            <CardContent className="pt-6">
              <DataTable 
                data={myTransactions as unknown as Record<string, unknown>[]} 
                columns={transactionColumns}
                pageSize={10}
                emptyMessage="Nenhuma transação"
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Create Link Modal (simplified) */}
      <WithdrawalModal
        open={withdrawalOpen}
        onOpenChange={setWithdrawalOpen}
        onSubmit={handleWithdrawal}
        availableBalance={myBalance?.available || 0}
      />
      
      {/* Simple project selector modal */}
      <motion.div>
        {createLinkOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <Card className="border-border bg-card w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>Selecionar Projeto</CardTitle>
                <CardDescription>Escolha um projeto para gerar o link</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-2">
                    {projects.filter(p => p.status === 'ACTIVE').map((project) => (
                      <Button
                        key={project.id}
                        variant="ghost"
                        className="w-full justify-start text-left hover:bg-muted"
                        onClick={() => handleCreateLink(project.id)}
                      >
                        <div>
                          <p className="font-medium">{project.name}</p>
                          <p className="text-xs text-muted-foreground">{project.totalConversions} conversões</p>
                        </div>
                      </Button>
                    ))}
                  </div>
                </ScrollArea>
                <Separator className="my-4" />
                <Button variant="ghost" className="w-full" onClick={() => setCreateLinkOpen(false)}>
                  Cancelar
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// ==========================================
// MAIN APPLICATION
// ==========================================
export default function XDealsControlApp() {
  const { isAuthenticated, user } = useAuthStore();
  const { setTheme } = useUIStore();
  const mounted = useHydration();
  
  // Set theme once hydrated
  useEffect(() => {
    if (mounted) {
      setTheme('dark');
    }
  }, [mounted, setTheme]);
  
  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/20" />
          <div className="w-32 h-4 bg-muted rounded" />
        </div>
      </div>
    );
  }
  
  // Not authenticated - show login
  if (!isAuthenticated || !user) {
    return <LoginPage />;
  }
  
  // Render dashboard based on role
  const renderDashboard = () => {
    switch (user.role) {
      case 'GERENTE':
        return <GerenteDashboard />;
      case 'LIDER':
        return <LiderDashboard />;
      case 'DIVULGADOR':
      case 'AFILIADO':
        return <DivulgadorAfiliadoDashboard />;
      default:
        return <LoginPage />;
    }
  };
  
  return (
    <DashboardLayout>
      {renderDashboard()}
    </DashboardLayout>
  );
}
