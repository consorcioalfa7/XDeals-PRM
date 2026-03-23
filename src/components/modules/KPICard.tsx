'use client';

// ==========================================
// XDeals Control - KPI Card Component
// ==========================================

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: number;
  changeLabel?: string;
  icon?: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
  prefix?: string;
  suffix?: string;
}

export function KPICard({
  title,
  value,
  subtitle,
  change,
  changeLabel,
  icon: Icon,
  trend,
  className,
  prefix,
  suffix,
}: KPICardProps) {
  // Auto-detect trend if not provided
  const detectedTrend = trend || (change !== undefined ? (change > 0 ? 'up' : change < 0 ? 'down' : 'neutral') : undefined);
  
  const trendColors = {
    up: 'text-primary',
    down: 'text-destructive',
    neutral: 'text-muted-foreground',
  };
  
  const TrendIcon = detectedTrend === 'up' ? TrendingUp : detectedTrend === 'down' ? TrendingDown : Minus;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={cn(
        "border-border bg-card hover:border-primary/50 transition-colors relative overflow-hidden group",
        className
      )}>
        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <CardContent className="p-6 relative">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <div className="flex items-baseline gap-1">
                {prefix && <span className="text-lg text-muted-foreground">{prefix}</span>}
                <span className="text-2xl font-bold text-foreground">
                  {typeof value === 'number' ? value.toLocaleString('pt-BR') : value}
                </span>
                {suffix && <span className="text-lg text-muted-foreground">{suffix}</span>}
              </div>
              {subtitle && (
                <p className="text-xs text-muted-foreground">{subtitle}</p>
              )}
            </div>
            
            {Icon && (
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Icon className="w-5 h-5" />
              </div>
            )}
          </div>
          
          {detectedTrend && change !== undefined && (
            <div className="mt-4 flex items-center gap-2">
              <div className={cn("flex items-center gap-1", trendColors[detectedTrend])}>
                <TrendIcon className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {change > 0 ? '+' : ''}{change}%
                </span>
              </div>
              {changeLabel && (
                <span className="text-xs text-muted-foreground">{changeLabel}</span>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
