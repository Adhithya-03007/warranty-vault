'use client';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Legend,
} from 'recharts';
import { CategoryBreakdown, ExpiryTimelineData, DashboardStats } from '@/lib/types';
import { Calendar, PieChart as PieIcon, Layers } from 'lucide-react';

interface AnalyticsChartsProps {
  timelineData: ExpiryTimelineData[];
  categoryData: CategoryBreakdown[];
  stats: DashboardStats;
}

const CATEGORY_COLORS = [
  '#06b6d4', // Cyan
  '#3b82f6', // Blue
  '#10b981', // Emerald
  '#8b5cf6', // Purple
  '#f59e0b', // Amber
  '#ec4899', // Pink
  '#64748b', // Slate
];

const STATUS_COLORS = {
  active: '#10b981',
  expiring_soon: '#f59e0b',
  expired: '#ef4444',
};

export default function AnalyticsCharts({
  timelineData,
  categoryData,
  stats,
}: AnalyticsChartsProps) {
  const statusPieData = [
    { name: 'Active Coverage', value: stats.activeCount, color: STATUS_COLORS.active },
    { name: 'Expiring Soon (<30d)', value: stats.expiringCount, color: STATUS_COLORS.expiring_soon },
    { name: 'Expired', value: stats.expiredCount, color: STATUS_COLORS.expired },
  ].filter((item) => item.value > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Chart 1: Expiry Timeline Bar Chart (8 Cols) */}
      <div className="lg:col-span-8 glass-panel rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Upcoming Expiry Timeline</h3>
              <p className="text-xs text-slate-400">Monthly schedule of warranties expiring ahead</p>
            </div>
          </div>
          <span className="text-xs font-mono text-cyan-400 px-2.5 py-1 rounded bg-slate-900 border border-slate-800">
            Next 6 Months
          </span>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0b1220',
                  borderColor: '#1e293b',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  color: '#f8fafc',
                }}
                formatter={(value: any, name: any) => [
                  name === 'count' ? `${value} items` : `$${Number(value).toFixed(2)}`,
                  name === 'count' ? 'Expiring Warranties' : 'Expiring Asset Value',
                ]}
              />
              <Bar dataKey="count" fill="#06b6d4" radius={[6, 6, 0, 0]} name="count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Status Breakdown Pie Chart (4 Cols) */}
      <div className="lg:col-span-4 glass-panel rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <PieIcon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Status Breakdown</h3>
            <p className="text-xs text-slate-400">Warranty status distribution</p>
          </div>
        </div>

        <div className="h-[220px] w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusPieData.length > 0 ? statusPieData : [{ name: 'No Warranties', value: 1, color: '#334155' }]}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {(statusPieData.length > 0 ? statusPieData : [{ color: '#334155' }]).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="#090d16" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0b1220',
                  borderColor: '#1e293b',
                  borderRadius: '10px',
                  color: '#f8fafc',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Status Legend */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-800/80 text-center text-xs">
          <div>
            <span className="block text-[10px] text-slate-500 uppercase font-bold">Active</span>
            <span className="font-bold text-emerald-400">{stats.activeCount}</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 uppercase font-bold font-mono">Expiring</span>
            <span className="font-bold text-amber-400">{stats.expiringCount}</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 uppercase font-bold">Expired</span>
            <span className="font-bold text-red-400">{stats.expiredCount}</span>
          </div>
        </div>
      </div>

      {/* Chart 3: Category Value Breakdown (Full Width 12 Cols) */}
      <div className="lg:col-span-12 glass-panel rounded-2xl p-6 border border-slate-800/80">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Value Distribution by Category</h3>
              <p className="text-xs text-slate-400">Financial allocation across your protected item categories</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {categoryData.map((cat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between"
            >
              <div>
                <span className="text-xs text-slate-400 font-medium block truncate max-w-[120px]">
                  {cat.category}
                </span>
                <span className="text-lg font-extrabold text-white mt-0.5 block">
                  ${cat.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {cat.count} {cat.count === 1 ? 'item' : 'items'}
                </span>
              </div>
              <div
                className="w-3 h-10 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[idx % CATEGORY_COLORS.length] }}
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
