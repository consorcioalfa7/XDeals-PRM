'use client';

// ==========================================
// XDeals Control - Dashboard Layout
// ==========================================

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore, useUIStore } from '@/store';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { cn } from '@/lib/utils';
import { useHydration } from '@/hooks/useHydration';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isAuthenticated, user } = useAuthStore();
  const { sidebarCollapsed } = useUIStore();
  const router = useRouter();
  const mounted = useHydration();
  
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
  
  if (!isAuthenticated || !user) {
    return null;
  }
  
  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      
      {/* Sidebar */}
      <Sidebar />
      
      {/* Topbar */}
      <Topbar />
      
      {/* Main Content */}
      <motion.main
        initial={false}
        animate={{ marginLeft: sidebarCollapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={cn(
          "min-h-screen pt-16 transition-all duration-300",
          "bg-background"
        )}
      >
        <div className="p-6">
          {children}
        </div>
      </motion.main>
    </div>
  );
}
