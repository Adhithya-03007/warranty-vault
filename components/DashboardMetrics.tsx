import { ShieldCheck, Clock, AlertTriangle, DollarSign, Layers } from 'lucide-react';
import { DashboardStats } from '@/lib/types';

interface DashboardMetricsProps {
  stats: DashboardStats;
}

export default function DashboardMetrics({ stats }: DashboardMetricsProps) {
  const cards = [
    {
      title: 'Total Warranties',
      value: stats.totalWarranties,
      subtext: 'Tracked in Vault',
      icon: Layers,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-500/20',
    },
    {
      title: 'Active Coverage',
      value: stats.activeCount,
      subtext: 'Fully protected',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'Expiring Soon',
      value: stats.expiringCount,
      subtext: 'Expires within 30 days',
      icon: Clock,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
      highlight: stats.expiringCount > 0,
    },
    {
      title: 'Expired Warranties',
      value: stats.expiredCount,
      subtext: 'Passed expiry date',
      icon: AlertTriangle,
      color: 'text-red-400',
      bg: 'bg-red-500/10 border-red-500/20',
    },
    {
      title: 'Protected Asset Value',
      value: `$${stats.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtext: 'Total value of items',
      icon: DollarSign,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className={`glass-panel rounded-2xl p-5 border transition-all hover:border-slate-700 ${
              card.highlight ? 'border-amber-500/40 shadow-lg shadow-amber-500/10' : 'border-slate-800/80'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`p-2 rounded-xl border ${card.bg}`}>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
            </div>

            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {card.value}
            </div>

            <div className="text-[11px] text-slate-400 mt-1 font-medium">
              {card.subtext}
            </div>
          </div>
        );
      })}
    </div>
  );
}
