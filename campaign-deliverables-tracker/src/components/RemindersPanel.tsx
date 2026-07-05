import { AlertCircle, Clock, CheckCircle2, ChevronRight, X } from 'lucide-react';
import type { Reminder } from '../types';
import { formatDate } from '../mockData';

interface RemindersPanelProps {
  reminders: Reminder[];
  isOpen: boolean;
  onClose: () => void;
}

function ReminderItem({ reminder }: { reminder: Reminder }) {
  const urgencyConfig = {
    overdue: {
      icon: AlertCircle,
      iconColor: 'text-urgent-overdue',
      bgColor: 'bg-urgent-overdue/10',
      borderColor: 'border-urgent-overdue/30',
    },
    soon: {
      icon: Clock,
      iconColor: 'text-urgent-soon',
      bgColor: 'bg-urgent-soon/10',
      borderColor: 'border-urgent-soon/30',
    },
    normal: {
      icon: CheckCircle2,
      iconColor: 'text-text-muted',
      bgColor: 'bg-surface-elevated',
      borderColor: 'border-border',
    },
  };

  const config = urgencyConfig[reminder.urgency];
  const Icon = config.icon;

  const statusPills: Record<string, string> = {
    pending: 'bg-status-pending/20 text-status-pending',
    submitted: 'bg-status-submitted/20 text-status-submitted',
    revision: 'bg-status-revision/20 text-status-revision',
    approved: 'bg-status-approved/20 text-status-approved',
  };

  return (
    <div
      className={`p-3 rounded-lg border ${config.borderColor} ${config.bgColor} transition-all hover:shadow-md`}
    >
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 ${config.iconColor}`}>
          <Icon className={`w-4 h-4 ${reminder.urgency === 'overdue' ? 'animate-pulse' : ''}`} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-text-primary font-medium text-sm truncate">{reminder.creatorName}</p>
          <p className="text-text-secondary text-sm capitalize">{reminder.deliverableType}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-text-muted text-xs">Due {formatDate(reminder.dueDate)}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusPills[reminder.status]}`}
            >
              {reminder.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RemindersPanel({ reminders, isOpen, onClose }: RemindersPanelProps) {
  const overdueItems = reminders.filter((r) => r.urgency === 'overdue');
  const soonItems = reminders.filter((r) => r.urgency === 'soon');
  const normalItems = reminders.filter((r) => r.urgency === 'normal');

  return (
    <>
      <div
        className={`fixed inset-0 bg-background/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <div
        className={`fixed right-0 top-0 h-screen w-80 bg-surface border-l border-border z-50 transform transition-transform duration-300 ease-out overflow-hidden flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-4 border-b border-border flex items-center justify-between bg-surface">
          <h2 className="text-text-primary font-semibold text-lg">Reminders</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surface-elevated text-text-muted hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {overdueItems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-urgent-overdue animate-pulse" />
                <h3 className="text-urgent-overdue font-semibold text-sm uppercase tracking-wider">
                  Overdue ({overdueItems.length})
                </h3>
              </div>
              <div className="space-y-2">
                {overdueItems.map((item) => (
                  <ReminderItem key={item.deliverableId} reminder={item} />
                ))}
              </div>
            </div>
          )}

          {soonItems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-urgent-soon" />
                <h3 className="text-urgent-soon font-semibold text-sm uppercase tracking-wider">
                  Due Soon ({soonItems.length})
                </h3>
              </div>
              <div className="space-y-2">
                {soonItems.map((item) => (
                  <ReminderItem key={item.deliverableId} reminder={item} />
                ))}
              </div>
            </div>
          )}

          {normalItems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-text-muted" />
                <h3 className="text-text-muted font-semibold text-sm uppercase tracking-wider">
                  Upcoming ({normalItems.length})
                </h3>
              </div>
              <div className="space-y-2">
                {normalItems.map((item) => (
                  <ReminderItem key={item.deliverableId} reminder={item} />
                ))}
              </div>
            </div>
          )}

          {reminders.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="w-16 h-16 text-status-approved mb-4" />
              <p className="text-text-primary font-medium">All caught up!</p>
              <p className="text-text-muted text-sm mt-1">No pending deliverables</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-border bg-surface">
          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-accent hover:bg-accent-hover text-white font-medium rounded-xl transition-all">
            <span>View All Deliverables</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}
