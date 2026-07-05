import { Instagram, Youtube, Music2, Clock, Upload, CheckCircle, Edit3, Eye } from 'lucide-react';
import type { Creator, Deliverable, DeliverableStatus, Platform } from '../types';
import { calculateCreatorProgress, formatDeliverableType, formatDate } from '../mockData';
import { getInitials, getAvatarColor, getStatusConfig } from '../utils';
import { getUrgencyLevel } from '../mockData';

interface CreatorCardProps {
  creator: Creator;
  onViewSubmission: (deliverable: Deliverable, creator: Creator) => void;
}

const platformIcons: Record<Platform, typeof Instagram> = {
  instagram: Instagram,
  tiktok: Music2,
  youtube: Youtube,
};

const platformColors: Record<Platform, string> = {
  instagram: 'from-pink-500 via-purple-500 to-orange-400',
  tiktok: 'from-cyan-400 to-pink-500',
  youtube: 'from-red-600 to-red-500',
};

function DeliverableRow({
  deliverable,
  onViewSubmission,
}: {
  deliverable: Deliverable;
  onViewSubmission: () => void;
}) {
  const statusConfig = getStatusConfig(deliverable.status);
  const urgency = getUrgencyLevel(deliverable.dueDate, deliverable.status);

  const statusIcons: Record<DeliverableStatus, typeof Clock> = {
    pending: Clock,
    submitted: Upload,
    approved: CheckCircle,
    revision: Edit3,
  };

  const StatusIcon = statusIcons[deliverable.status];

  const urgencyBgColors = {
    overdue: 'border-l-urgent-overdue bg-urgent-overdue/5',
    soon: 'border-l-urgent-soon bg-urgent-soon/5',
    normal: 'border-l-border bg-surface-elevated/30',
  };

  const urgencyDotColors = {
    overdue: 'bg-urgent-overdue',
    soon: 'bg-urgent-soon',
    normal: 'bg-text-muted',
  };

  const isActionable = deliverable.status === 'submitted' || deliverable.status === 'revision';

  return (
    <div
      className={`group p-3 rounded-lg border-l-2 ${urgencyBgColors[urgency]} transition-all duration-200 hover:bg-surface-elevated`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-2 h-2 rounded-full ${urgencyDotColors[urgency]} ${urgency === 'overdue' ? 'animate-pulse' : ''}`}
          />
          <div className="min-w-0">
            <p className="text-text-primary font-medium truncate">
              {deliverable.quantity > 1 ? `${deliverable.quantity}x ` : ''}
              {formatDeliverableType(deliverable.type)}
            </p>
            <p className="text-text-muted text-sm flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              Due {formatDate(deliverable.dueDate)}
              {urgency === 'overdue' && (
                <span className="text-urgent-overdue font-medium ml-1">- Overdue</span>
              )}
              {urgency === 'soon' && (
                <span className="text-urgent-soon font-medium ml-1">- Soon</span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${statusConfig.bgColor} ${statusConfig.borderColor} ${deliverable.status === 'approved' ? 'shadow-glow-green animate-pulse-glow' : ''}`}
          >
            <StatusIcon
              className={`w-4 h-4 ${statusConfig.textColor} ${deliverable.status === 'approved' ? 'animate-scale-in' : ''}`}
            />
            <span className={`text-sm font-medium ${statusConfig.textColor}`}>
              {statusConfig.label}
            </span>
          </div>

          {isActionable && (
            <button
              onClick={onViewSubmission}
              className="p-2 rounded-lg bg-accent/10 text-accent hover:bg-accent/20 transition-all opacity-0 group-hover:opacity-100"
              title="View submission"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {deliverable.feedbackNotes && deliverable.status === 'revision' && (
        <div className="mt-3 p-2 bg-status-revision/10 rounded-lg border border-status-revision/20">
          <p className="text-xs text-text-muted mb-1">Feedback:</p>
          <p className="text-sm text-text-secondary italic">"{deliverable.feedbackNotes}"</p>
        </div>
      )}
    </div>
  );
}

export function CreatorCard({ creator, onViewSubmission }: CreatorCardProps) {
  const PlatformIcon = platformIcons[creator.platform];
  const progress = calculateCreatorProgress(creator);
  const initials = getInitials(creator.name);
  const avatarGradient = getAvatarColor(creator.name);

  return (
    <div className="bg-surface border border-border rounded-2xl p-5 animate-slide-up hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${avatarGradient} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
          >
            {initials}
          </div>
          <div>
            <h3 className="text-text-primary font-semibold text-lg">{creator.name}</h3>
            <p className="text-text-muted text-sm">{creator.handle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`w-9 h-9 rounded-lg bg-gradient-to-br ${platformColors[creator.platform]} flex items-center justify-center shadow-md`}
          >
            <PlatformIcon className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-text-muted text-xs font-medium">Progress</span>
          <span className="text-text-secondary text-sm font-semibold">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-surface-elevated rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progress >= 100 ? 'bg-gradient-to-r from-status-approved to-emerald-400' : 'bg-gradient-to-r from-accent to-purple-500'}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        {creator.deliverables.map((deliverable) => (
          <DeliverableRow
            key={deliverable.id}
            deliverable={deliverable}
            onViewSubmission={() => onViewSubmission(deliverable, creator)}
          />
        ))}
      </div>
    </div>
  );
}
