'use client';

// ==========================================
// XDeals Control - Chart Components
// ==========================================

import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';

// Color palette
const COLORS = {
  primary: '#10B981',
  secondary: '#3B82F6',
  tertiary: '#F59E0B',
  quaternary: '#EF4444',
  quinary: '#8B5CF6',
  muted: '#6B7280',
};

const CHART_COLORS = [COLORS.primary, COLORS.secondary, COLORS.tertiary, COLORS.quaternary, COLORS.quinary];

interface ChartCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export function ChartCard({ title, description, children, className, action }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className={cn("border-border bg-card", className)}>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle className="text-base font-semibold">{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {action}
        </CardHeader>
        <CardContent className="pt-4">{children}</CardContent>
      </Card>
    </motion.div>
  );
}

// Custom Tooltip
interface CustomTooltipProps {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
  formatter?: (value: number) => string;
}

function CustomTooltip({ active, payload, label, formatter }: CustomTooltipProps) {
  if (!active || !payload) return null;
  
  return (
    <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
      <p className="text-sm font-medium text-foreground mb-2">{label}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-muted-foreground">{entry.name}:</span>
          <span className="font-medium text-foreground">
            {formatter ? formatter(entry.value) : entry.value.toLocaleString('pt-BR')}
          </span>
        </div>
      ))}
    </div>
  );
}

// Area Chart
interface AreaChartData {
  name: string;
  [key: string]: string | number;
}

interface AreaChartProps {
  data: AreaChartData[];
  dataKeys: { key: string; color?: string; name: string }[];
  height?: number;
  showGrid?: boolean;
  formatter?: (value: number) => string;
}

export function AreaChartComponent({
  data,
  dataKeys,
  height = 300,
  showGrid = true,
  formatter,
}: AreaChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          {dataKeys.map((dk, index) => (
            <linearGradient key={dk.key} id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={dk.color || CHART_COLORS[index % CHART_COLORS.length]} stopOpacity={0.3} />
              <stop offset="95%" stopColor={dk.color || CHART_COLORS[index % CHART_COLORS.length]} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />}
        <XAxis
          dataKey="name"
          stroke={COLORS.muted}
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke={COLORS.muted}
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={formatter}
        />
        <Tooltip content={<CustomTooltip formatter={formatter} />} />
        {dataKeys.map((dk, index) => (
          <Area
            key={dk.key}
            type="monotone"
            dataKey={dk.key}
            name={dk.name}
            stroke={dk.color || CHART_COLORS[index % CHART_COLORS.length]}
            fill={`url(#gradient-${index})`}
            strokeWidth={2}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

// Bar Chart
interface BarChartData {
  name: string;
  [key: string]: string | number;
}

interface BarChartProps {
  data: BarChartData[];
  dataKeys: { key: string; color?: string; name: string }[];
  height?: number;
  showGrid?: boolean;
  formatter?: (value: number) => string;
  layout?: 'vertical' | 'horizontal';
}

export function BarChartComponent({
  data,
  dataKeys,
  height = 300,
  showGrid = true,
  formatter,
  layout = 'horizontal',
}: BarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout={layout} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />}
        {layout === 'horizontal' ? (
          <>
            <XAxis dataKey="name" stroke={COLORS.muted} fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke={COLORS.muted} fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatter} />
          </>
        ) : (
          <>
            <XAxis type="number" stroke={COLORS.muted} fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatter} />
            <YAxis type="category" dataKey="name" stroke={COLORS.muted} fontSize={12} tickLine={false} axisLine={false} width={100} />
          </>
        )}
        <Tooltip content={<CustomTooltip formatter={formatter} />} />
        {dataKeys.map((dk, index) => (
          <Bar
            key={dk.key}
            dataKey={dk.key}
            name={dk.name}
            fill={dk.color || CHART_COLORS[index % CHART_COLORS.length]}
            radius={[4, 4, 0, 0]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

// Pie Chart
interface PieChartData {
  name: string;
  value: number;
  color?: string;
}

interface PieChartProps {
  data: PieChartData[];
  height?: number;
  showLegend?: boolean;
  formatter?: (value: number) => string;
}

export function PieChartComponent({
  data,
  height = 300,
  showLegend = true,
  formatter,
}: PieChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.color || CHART_COLORS[index % CHART_COLORS.length]}
              stroke="transparent"
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip formatter={formatter} />} />
        {showLegend && (
          <Legend
            verticalAlign="middle"
            align="right"
            layout="vertical"
            formatter={(value) => <span className="text-sm text-muted-foreground">{value}</span>}
          />
        )}
      </PieChart>
    </ResponsiveContainer>
  );
}

// Line Chart
interface LineChartData {
  name: string;
  [key: string]: string | number;
}

interface LineChartProps {
  data: LineChartData[];
  dataKeys: { key: string; color?: string; name: string }[];
  height?: number;
  showGrid?: boolean;
  formatter?: (value: number) => string;
}

export function LineChartComponent({
  data,
  dataKeys,
  height = 300,
  showGrid = true,
  formatter,
}: LineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />}
        <XAxis dataKey="name" stroke={COLORS.muted} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={COLORS.muted} fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatter} />
        <Tooltip content={<CustomTooltip formatter={formatter} />} />
        {dataKeys.map((dk, index) => (
          <Line
            key={dk.key}
            type="monotone"
            dataKey={dk.key}
            name={dk.name}
            stroke={dk.color || CHART_COLORS[index % CHART_COLORS.length]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

// Export colors for external use
export { COLORS, CHART_COLORS };
