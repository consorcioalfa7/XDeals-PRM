'use client';

// ==========================================
// XDeals Control - Sidebar Component
// ==========================================

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  Percent,
  Wallet,
  MessageSquare,
  Link2,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Shield,
  UserCog,
  Users2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore, useUIStore } from '@/store';
import { useHydration } from '@/hooks/useHydration';
import type { UserRole, NavItem } from '@/types';

// Navigation items by role
const NAV_ITEMS: Record<UserRole, NavItem[]> = {
  GERENTE: [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', href: '/' },
    { id: 'projects', label: 'Projetos', icon: 'FolderKanban', href: '/projects' },
    { id: 'users', label: 'Utilizadores', icon: 'Users', href: '/users' },
    { id: 'commissions', label: 'Comissões', icon: 'Percent', href: '/commissions' },
    { id: 'finance', label: 'Financeiro', icon: 'Wallet', href: '/finance' },
    { id: 'communication', label: 'Comunicação', icon: 'MessageSquare', href: '/communication' },
  ],
  LIDER: [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', href: '/' },
    { id: 'team', label: 'Minha Equipa', icon: 'Users2', href: '/team' },
    { id: 'commissions', label: 'Comissões', icon: 'Percent', href: '/commissions' },
    { id: 'finance', label: 'Financeiro', icon: 'Wallet', href: '/finance' },
    { id: 'communication', label: 'Comunicação', icon: 'MessageSquare', href: '/communication' },
  ],
  DIVULGADOR: [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', href: '/' },
    { id: 'links', label: 'Meus Links', icon: 'Link2', href: '/links' },
    { id: 'performance', label: 'Performance', icon: 'BarChart3', href: '/performance' },
    { id: 'finance', label: 'Financeiro', icon: 'Wallet', href: '/finance' },
  ],
  AFILIADO: [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', href: '/' },
    { id: 'links', label: 'Meus Links', icon: 'Link2', href: '/links' },
    { id: 'performance', label: 'Performance', icon: 'BarChart3', href: '/performance' },
    { id: 'finance', label: 'Financeiro', icon: 'Wallet', href: '/finance' },
  ],
};

// Icon mapping
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  FolderKanban,
  Users,
  Percent,
  Wallet,
  MessageSquare,
  Link2,
  BarChart3,
  Settings,
  Users2,
};

const ROLE_LABELS: Record<UserRole, string> = {
  GERENTE: 'Gerente',
  LIDER: 'Líder',
  DIVULGADOR: 'Divulgador',
  AFILIADO: 'Afiliado',
};

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const mounted = useHydration();
  
  if (!mounted || !user) return null;
  
  const navItems = NAV_ITEMS[user.role] || [];
  
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };
  
  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      className="fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border z-40 flex flex-col"
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
        <AnimatePresence mode="wait">
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">X</span>
              </div>
              <span className="font-semibold text-sidebar-foreground">XDeals</span>
            </motion.div>
          )}
        </AnimatePresence>
        
        {sidebarCollapsed && (
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center mx-auto">
            <span className="text-primary-foreground font-bold">X</span>
          </div>
        )}
      </div>
      
      {/* User Info */}
      <div className="p-4 border-b border-sidebar-border">
        <div className={cn(
          "flex items-center gap-3",
          sidebarCollapsed && "justify-center"
        )}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center flex-shrink-0">
            <span className="text-primary-foreground font-semibold text-sm">
              {user.nickname.charAt(0).toUpperCase()}
            </span>
          </div>
          
          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="overflow-hidden"
              >
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {user.nickname}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  {ROLE_LABELS[user.role]}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = ICON_MAP[item.icon] || LayoutDashboard;
            const active = isActive(item.href);
            
            return (
              <li key={item.id}>
                <Link href={item.href}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors relative",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      sidebarCollapsed && "justify-center"
                    )}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    
                    <AnimatePresence mode="wait">
                      {!sidebarCollapsed && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="text-sm font-medium whitespace-nowrap"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    
                    {active && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                        initial={false}
                      />
                    )}
                  </motion.div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Footer Actions */}
      <div className="p-2 border-t border-sidebar-border space-y-1">
        <button
          onClick={toggleSidebar}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors",
            sidebarCollapsed && "justify-center"
          )}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm">Colapsar</span>
            </>
          )}
        </button>
        
        <button
          onClick={logout}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-destructive hover:bg-destructive/10 transition-colors",
            sidebarCollapsed && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5" />
          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm"
              >
                Terminar Sessão
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
