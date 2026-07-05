import { FileText, Clock, Upload, CheckCircle, Edit3 } from 'lucide-react';
import type { DeliverableStatus } from '../types';
import { calculateStats } from '../mockData';
import type { Campaign } from '../types';

interface StatsBarProps {
  campaign: Campaign;
  activeFilter: DeliverableStatus | 'all';
  onFilterChange: (status: DeliverableStatus | 'all') => void;
}

interface StatItem {
  key: DeliverableStatus | 'all';
  label: string;
  value: number;
  icon: typeof FileText;
  color: string;
  bgColor: string;
}

export function StatsBar({ campaign, activeFilter, onFilterChange }: StatsBarProps) {
  const stats = calculateStats(campaign);

  const statItems: StatItem[] = [
    {
      key: 'all',
      label: 'Total',
      value: stats.total,
      icon: FileText,
      color: 'text-text-primary',
      bgColor: 'bg-surface-elevated',
    },
    {
      key: 'pending',
      label: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'text-status-pending',
      bgColor: 'bg-status-pending/20',
    },
    {
      key: 'submitted',
      label: 'Submitted',
      value: stats.submitted,
      icon: Upload,
      color: 'text-status-submitted',
      bgColor: 'bg-status-submitted/20',
    },
    {
      key: 'approved',
      label: 'Approved',
      value: stats.approved,
      icon: CheckCircle,
      color: 'text-status-approved',
      bgColor: 'bg-status-approved/20',
    },
    {
      key: 'revision',
      label: 'Revisions',
      value: stats.revision,
      icon: Edit3,
      color: 'text-status-revision',
      bgColor: 'bg-status-revision/20',
    },
  ];

  return (
    <div className="flex flex-wrap gap-3 animate-slide-up">
      {statItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeFilter === item.key;

        return (
          <button
            key={item.key}
            onClick={() => onFilterChange(item.key)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${
              isActive
                ? `${item.bgColor} border-current shadow-lg scale-105`
                : 'bg-surface border-border hover:bg-surface-elevated hover:border-border-light'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                isActive ? item.bgColor : 'bg-background'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? item.color : 'text-text-muted'}`} />
            </div>
            <div className="text-left">
              <p className={`text-xl font-bold ${isActive ? item.color : 'text-text-primary'}`}>
                {item.value}
              </p>
              <p className={`text-xs ${isActive ? item.color : 'text-text-muted'}`}>{item.label}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
