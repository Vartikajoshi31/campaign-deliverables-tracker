import type { DeliverableStatus, Platform } from './types';

export const getPlatformIcon = (platform: Platform): string => {
  switch (platform) {
    case 'instagram':
      return 'Instagram';
    case 'tiktok':
      return 'Music2';
    case 'youtube':
      return 'Youtube';
    default:
      return 'Globe';
  }
};

export const getPlatformColor = (platform: Platform): string => {
  switch (platform) {
    case 'instagram':
      return 'text-pink-400';
    case 'tiktok':
      return 'text-cyan-400';
    case 'youtube':
      return 'text-red-500';
    default:
      return 'text-gray-400';
  }
};

export const getStatusConfig = (status: DeliverableStatus) => {
  const config = {
    pending: {
      label: 'Pending',
      bgColor: 'bg-status-pending/20',
      textColor: 'text-status-pending',
      borderColor: 'border-status-pending/30',
      iconName: 'Clock',
    },
    submitted: {
      label: 'Submitted',
      bgColor: 'bg-status-submitted/20',
      textColor: 'text-status-submitted',
      borderColor: 'border-status-submitted/30',
      iconName: 'Upload',
    },
    approved: {
      label: 'Approved',
      bgColor: 'bg-status-approved/20',
      textColor: 'text-status-approved',
      borderColor: 'border-status-approved/30',
      iconName: 'CheckCircle',
    },
    revision: {
      label: 'Revisions Requested',
      bgColor: 'bg-status-revision/20',
      textColor: 'text-status-revision',
      borderColor: 'border-status-revision/30',
      iconName: 'Edit3',
    },
  };
  return config[status];
};

export const getUrgencyConfig = (urgency: 'overdue' | 'soon' | 'normal') => {
  const config = {
    overdue: {
      bgColor: 'bg-urgent-overdue/20',
      textColor: 'text-urgent-overdue',
      borderColor: 'border-urgent-overdue/30',
      label: 'Overdue',
      iconName: 'AlertCircle',
    },
    soon: {
      bgColor: 'bg-urgent-soon/20',
      textColor: 'text-urgent-soon',
      borderColor: 'border-urgent-soon/30',
      label: 'Due Soon',
      iconName: 'Clock',
    },
    normal: {
      bgColor: 'bg-urgent-normal/20',
      textColor: 'text-urgent-normal',
      borderColor: 'border-urgent-normal/30',
      label: 'On Track',
      iconName: 'CheckCircle2',
    },
  };
  return config[urgency];
};

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const getAvatarColor = (name: string): string => {
  const colors = [
    'from-purple-500 to-indigo-500',
    'from-pink-500 to-rose-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-emerald-500',
    'from-amber-500 to-orange-500',
    'from-red-500 to-pink-500',
    'from-teal-500 to-green-500',
    'from-indigo-500 to-purple-500',
  ];
  const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  return colors[index];
};
