import { Calendar, Building2 } from 'lucide-react';
import type { Campaign } from '../types';
import { calculateStats } from '../mockData';
import { formatFullDate } from '../mockData';

interface CampaignHeaderProps {
  campaign: Campaign;
}

export function CampaignHeader({ campaign }: CampaignHeaderProps) {
  const stats = calculateStats(campaign);
  const progressPercentage = stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0;

  const startDate = new Date(campaign.startDate);
  const endDate = new Date(campaign.endDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.ceil((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const daysRemaining = Math.max(0, totalDays - Math.max(0, daysPassed));

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-purple-600 flex items-center justify-center shadow-glow">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary">{campaign.name}</h2>
              <p className="text-text-secondary">Brand: {campaign.brand}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-text-secondary">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">
              {formatFullDate(campaign.startDate)} - {formatFullDate(campaign.endDate)}
            </span>
            <span className="ml-2 px-2 py-0.5 bg-surface-elevated rounded-md text-xs text-text-muted">
              {daysRemaining} days remaining
            </span>
          </div>
        </div>

        <div className="lg:w-80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary text-sm font-medium">Overall Progress</span>
            <span className="text-accent font-bold text-lg">{progressPercentage}%</span>
          </div>
          <div className="w-full h-3 bg-surface-elevated rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-purple-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-text-muted text-xs mt-2">
            {stats.approved} of {stats.total} deliverables approved
          </p>
        </div>
      </div>
    </div>
  );
}
