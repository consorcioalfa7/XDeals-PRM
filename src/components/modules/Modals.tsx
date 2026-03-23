'use client';

// ==========================================
// XDeals Control - Modal Components
// ==========================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Loader2, AlertTriangle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import type { UserRole, Project, Commission, CreateUserForm, WithdrawalForm } from '@/types';

// Base Modal Wrapper
interface ModalWrapperProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function ModalWrapper({ open, onOpenChange, title, description, children, className }: ModalWrapperProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn("border-border bg-card max-w-md", className)}>
        <DialogHeader>
          <DialogTitle className="text-foreground">{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

// Create User Modal
interface CreateUserModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateUserForm) => void;
  isLoading?: boolean;
  availableRoles?: UserRole[];
}

export function CreateUserModal({ open, onOpenChange, onSubmit, isLoading, availableRoles }: CreateUserModalProps) {
  const [formData, setFormData] = useState<CreateUserForm>({
    nickname: '',
    contact: '',
    password: '',
    role: 'DIVULGADOR',
  });
  
  const roles = availableRoles || (['LIDER', 'DIVULGADOR', 'AFILIADO'] as UserRole[]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  return (
    <ModalWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Criar Utilizador"
      description="Preencha os dados para criar um novo utilizador."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nickname">Nickname</Label>
          <Input
            id="nickname"
            value={formData.nickname}
            onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
            placeholder="Ex: Trader2024"
            className="bg-muted border-border"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="contact">Contacto</Label>
          <Input
            id="contact"
            value={formData.contact}
            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            placeholder="Email ou telefone"
            className="bg-muted border-border"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="Senha inicial"
            className="bg-muted border-border"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="role">Função</Label>
          <Select
            value={formData.role}
            onValueChange={(value: UserRole) => setFormData({ ...formData, role: value })}
          >
            <SelectTrigger className="bg-muted border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {roles.map((role) => (
                <SelectItem key={role} value={role}>
                  {role === 'LIDER' ? 'Líder' : role === 'DIVULGADOR' ? 'Divulgador' : 'Afiliado'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Criar Utilizador
          </Button>
        </DialogFooter>
      </form>
    </ModalWrapper>
  );
}

// Create Project Modal
interface CreateProjectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: { name: string; flowId: string }) => void;
  isLoading?: boolean;
}

export function CreateProjectModal({ open, onOpenChange, onSubmit, isLoading }: CreateProjectModalProps) {
  const [formData, setFormData] = useState({ name: '', flowId: '' });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  return (
    <ModalWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Criar Projeto"
      description="Associe um novo projeto ao sistema."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="projectName">Nome do Projeto</Label>
          <Input
            id="projectName"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ex: DarkFinance Pro"
            className="bg-muted border-border"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="flowId">Flow ID (Nexus)</Label>
          <Input
            id="flowId"
            value={formData.flowId}
            onChange={(e) => setFormData({ ...formData, flowId: e.target.value })}
            placeholder="Ex: flow_dark_001"
            className="bg-muted border-border"
            required
          />
        </div>
        
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Criar Projeto
          </Button>
        </DialogFooter>
      </form>
    </ModalWrapper>
  );
}

// Commission Settings Modal
interface CommissionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commission: Commission | null;
  onSubmit: (data: Partial<Commission>) => void;
  isLoading?: boolean;
}

export function CommissionModal({ open, onOpenChange, commission, onSubmit, isLoading }: CommissionModalProps) {
  const [percentages, setPercentages] = useState({
    gerente: commission?.gerentePercent || 15,
    lider: commission?.liderPercent || 10,
    divulgador: commission?.divulgadorPercent || 5,
    afiliado: commission?.afiliadoPercent || 3,
  });
  
  const total = percentages.gerente + percentages.lider + percentages.divulgador + percentages.afiliado;
  const isValid = total <= 100;
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      onSubmit({
        gerentePercent: percentages.gerente,
        liderPercent: percentages.lider,
        divulgadorPercent: percentages.divulgador,
        afiliadoPercent: percentages.afiliado,
      });
    }
  };
  
  return (
    <ModalWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Configurar Comissões"
      description={`Projeto: ${commission?.projectName || 'Selecione um projeto'}`}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {!isValid && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Total das comissões excede 100% ({total}%)
            </AlertDescription>
          </Alert>
        )}
        
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Gerente</Label>
              <Badge variant="secondary">{percentages.gerente}%</Badge>
            </div>
            <Slider
              value={[percentages.gerente]}
              onValueChange={([value]) => setPercentages({ ...percentages, gerente: value })}
              max={50}
              step={1}
              className="w-full"
            />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Líder</Label>
              <Badge variant="secondary">{percentages.lider}%</Badge>
            </div>
            <Slider
              value={[percentages.lider]}
              onValueChange={([value]) => setPercentages({ ...percentages, lider: value })}
              max={30}
              step={1}
              className="w-full"
            />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Divulgador</Label>
              <Badge variant="secondary">{percentages.divulgador}%</Badge>
            </div>
            <Slider
              value={[percentages.divulgador]}
              onValueChange={([value]) => setPercentages({ ...percentages, divulgador: value })}
              max={20}
              step={1}
              className="w-full"
            />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Afiliado</Label>
              <Badge variant="secondary">{percentages.afiliado}%</Badge>
            </div>
            <Slider
              value={[percentages.afiliado]}
              onValueChange={([value]) => setPercentages({ ...percentages, afiliado: value })}
              max={15}
              step={1}
              className="w-full"
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <span className="text-sm font-medium">Total</span>
          <span className={cn("font-bold", isValid ? "text-primary" : "text-destructive")}>
            {total}%
          </span>
        </div>
        
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isLoading || !isValid}>
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Salvar
          </Button>
        </DialogFooter>
      </form>
    </ModalWrapper>
  );
}

// Withdrawal Modal
interface WithdrawalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: WithdrawalForm) => void;
  availableBalance: number;
  isLoading?: boolean;
}

export function WithdrawalModal({ open, onOpenChange, onSubmit, availableBalance, isLoading }: WithdrawalModalProps) {
  const [formData, setFormData] = useState<WithdrawalForm>({
    amount: 0,
    method: 'PIX',
    destination: '',
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.amount > 0 && formData.amount <= availableBalance) {
      onSubmit(formData);
    }
  };
  
  return (
    <ModalWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Solicitar Saque"
      description={`Saldo disponível: R$ ${availableBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="amount">Valor</Label>
          <Input
            id="amount"
            type="number"
            value={formData.amount || ''}
            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
            placeholder="0.00"
            className="bg-muted border-border"
            min={0}
            max={availableBalance}
            step={0.01}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="method">Método</Label>
          <Select
            value={formData.method}
            onValueChange={(value: 'PIX' | 'DARKPIX' | 'CRYPTO') => setFormData({ ...formData, method: value })}
          >
            <SelectTrigger className="bg-muted border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PIX">PIX</SelectItem>
              <SelectItem value="DARKPIX">DarkPIX</SelectItem>
              <SelectItem value="CRYPTO">Crypto</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="destination">Destino</Label>
          <Input
            id="destination"
            value={formData.destination}
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            placeholder={formData.method === 'PIX' ? 'Chave PIX' : formData.method === 'DARKPIX' ? 'Dark Address' : 'Wallet Address'}
            className="bg-muted border-border"
            required
          />
        </div>
        
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            type="submit"
            className="bg-primary hover:bg-primary/90"
            disabled={isLoading || formData.amount <= 0 || formData.amount > availableBalance}
          >
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Solicitar Saque
          </Button>
        </DialogFooter>
      </form>
    </ModalWrapper>
  );
}

// Confirm Action Modal
interface ConfirmModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'destructive';
  onConfirm: () => void;
  isLoading?: boolean;
}

export function ConfirmModal({
  open,
  onOpenChange,
  title,
  description,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  variant = 'default',
  onConfirm,
  isLoading,
}: ConfirmModalProps) {
  return (
    <ModalWrapper open={open} onOpenChange={onOpenChange} title={title}>
      <div className="py-4">
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <DialogFooter>
        <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
          {cancelText}
        </Button>
        <Button
          type="button"
          variant={variant === 'destructive' ? 'destructive' : 'default'}
          className={variant === 'default' ? 'bg-primary hover:bg-primary/90' : ''}
          onClick={onConfirm}
          disabled={isLoading}
        >
          {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
          {confirmText}
        </Button>
      </DialogFooter>
    </ModalWrapper>
  );
}

// Send Message Modal
interface SendMessageModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: { recipientType: string; recipientId?: string; subject: string; content: string }) => void;
  recipients?: { id: string; name: string }[];
  isLoading?: boolean;
}

export function SendMessageModal({ open, onOpenChange, onSubmit, recipients, isLoading }: SendMessageModalProps) {
  const [formData, setFormData] = useState({
    recipientType: 'GLOBAL',
    recipientId: '',
    subject: '',
    content: '',
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  return (
    <ModalWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Enviar Mensagem"
      description="Envie mensagens para utilizadores ou equipas."
      className="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label>Destinatário</Label>
          <Select
            value={formData.recipientType}
            onValueChange={(value) => setFormData({ ...formData, recipientType: value })}
          >
            <SelectTrigger className="bg-muted border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="GLOBAL">Todos (Global)</SelectItem>
              <SelectItem value="TEAM">Equipa</SelectItem>
              <SelectItem value="INDIVIDUAL">Individual</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        {formData.recipientType !== 'GLOBAL' && recipients && (
          <div className="space-y-2">
            <Label>Selecionar</Label>
            <Select
              value={formData.recipientId}
              onValueChange={(value) => setFormData({ ...formData, recipientId: value })}
            >
              <SelectTrigger className="bg-muted border-border">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                {recipients.map((r) => (
                  <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        
        <div className="space-y-2">
          <Label htmlFor="subject">Assunto</Label>
          <Input
            id="subject"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            placeholder="Assunto da mensagem"
            className="bg-muted border-border"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="content">Mensagem</Label>
          <Textarea
            id="content"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="Digite sua mensagem..."
            className="bg-muted border-border min-h-[120px]"
            required
          />
        </div>
        
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Enviar
          </Button>
        </DialogFooter>
      </form>
    </ModalWrapper>
  );
}
