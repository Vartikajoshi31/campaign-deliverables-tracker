import type { Campaign, Deliverable, Creator, Reminder } from './types';

const createDate = (daysOffset: number): string => {
  const date = new Date(2025, 5, 15); // June 15, 2025 as base
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

const createDeliverable = (
  id: string,
  type: Deliverable['type'],
  status: Deliverable['status'],
  dueDateOffset: number,
  platform: Deliverable['platform'],
  quantity: number = 1,
  extras?: Partial<Deliverable>
): Deliverable => ({
  id,
  type,
  quantity,
  status,
  dueDate: createDate(dueDateOffset),
  platform,
  ...(status === 'submitted' && {
    submissionPreview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    submissionNotes: 'Here is my draft for review. Looking forward to your feedback!',
    submittedAt: new Date(2025, 5, 20).toISOString(),
  }),
  ...(status === 'revision' && {
    submissionPreview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    submittedAt: new Date(2025, 5, 18).toISOString(),
    feedbackNotes: 'Please adjust the lighting and include more product close-ups. Also, add the hashtag #SummerGlow2025 in the caption.',
  }),
  ...(status === 'approved' && {
    submissionPreview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    submittedAt: new Date(2025, 5, 15).toISOString(),
  }),
  ...extras,
});

export const mockCampaign: Campaign = {
  id: 'camp-001',
  name: 'Summer Glow 2025',
  brand: 'LumiSkin',
  startDate: '2025-06-01',
  endDate: '2025-07-31',
  creators: [
    {
      id: 'creator-1',
      name: 'Sophia Martinez',
      handle: '@sophiabloom',
      platform: 'instagram',
      deliverables: [
        createDeliverable('del-1-1', 'feed_post', 'approved', -5, 'instagram'),
        createDeliverable('del-1-2', 'story', 'submitted', 2, 'instagram', 3),
        createDeliverable('del-1-3', 'reel', 'pending', 8, 'instagram'),
      ],
    },
    {
      id: 'creator-2',
      name: 'Marco Rodriguez',
      handle: '@marcotv',
      platform: 'youtube',
      deliverables: [
        createDeliverable('del-2-1', 'integration', 'revision', -3, 'youtube'),
        createDeliverable('del-2-2', 'short', 'submitted', 5, 'youtube'),
      ],
    },
    {
      id: 'creator-3',
      name: 'Zoe Chen',
      handle: '@zoevibes',
      platform: 'tiktok',
      deliverables: [
        createDeliverable('del-3-1', 'tiktok', 'approved', -8, 'tiktok'),
        createDeliverable('del-3-2', 'tiktok', 'pending', -2, 'tiktok'),
        createDeliverable('del-3-3', 'duet', 'pending', 10, 'tiktok'),
      ],
    },
    {
      id: 'creator-4',
      name: 'Liam Thompson',
      handle: '@liamcreates',
      platform: 'instagram',
      deliverables: [
        createDeliverable('del-4-1', 'carousel', 'submitted', 1, 'instagram'),
        createDeliverable('del-4-2', 'story_set', 'revision', -1, 'instagram'),
      ],
    },
    {
      id: 'creator-5',
      name: 'Nina Patel',
      handle: '@ninavlogs',
      platform: 'youtube',
      deliverables: [
        createDeliverable('del-5-1', 'dedicated_video', 'approved', -10, 'youtube'),
        createDeliverable('del-5-2', 'community_post', 'pending', 12, 'youtube'),
      ],
    },
  ],
};

export const getUrgencyLevel = (dueDate: string, status: Deliverable['status']): Reminder['urgency'] => {
  if (status === 'approved') return 'normal';

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 'overdue';
  if (diffDays <= 3) return 'soon';
  return 'normal';
};

export const generateReminders = (campaign: Campaign): Reminder[] => {
  const reminders: Reminder[] = [];

  campaign.creators.forEach((creator) => {
    creator.deliverables.forEach((deliverable) => {
      if (deliverable.status !== 'approved') {
        reminders.push({
          deliverableId: deliverable.id,
          creatorId: creator.id,
          creatorName: creator.name,
          deliverableType: deliverable.type.replace(/_/g, ' '),
          dueDate: deliverable.dueDate,
          urgency: getUrgencyLevel(deliverable.dueDate, deliverable.status),
          status: deliverable.status,
        });
      }
    });
  });

  return reminders.sort((a, b) => {
    const urgencyOrder = { overdue: 0, soon: 1, normal: 2 };
    const urgencyDiff = urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
    if (urgencyDiff !== 0) return urgencyDiff;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });
};

export const calculateStats = (campaign: Campaign) => {
  let total = 0;
  let pending = 0;
  let submitted = 0;
  let approved = 0;
  let revision = 0;

  campaign.creators.forEach((creator) => {
    creator.deliverables.forEach((deliverable) => {
      total += deliverable.quantity;
      switch (deliverable.status) {
        case 'pending':
          pending += deliverable.quantity;
          break;
        case 'submitted':
          submitted += deliverable.quantity;
          break;
        case 'approved':
          approved += deliverable.quantity;
          break;
        case 'revision':
          revision += deliverable.quantity;
          break;
      }
    });
  });

  return { total, pending, submitted, approved, revision };
};

export const calculateCreatorProgress = (creator: Creator): number => {
  const stats = { total: 0, approved: 0 };
  creator.deliverables.forEach((d) => {
    stats.total += d.quantity;
    if (d.status === 'approved') stats.approved += d.quantity;
  });
  return stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0;
};

export const formatDeliverableType = (type: Deliverable['type']): string => {
  const typeMap: Record<string, string> = {
    feed_post: 'Feed Post',
    story: 'Story',
    reel: 'Reel',
    integration: 'Integration',
    short: 'Short',
    tiktok: 'TikTok',
    duet: 'Duet',
    carousel: 'Carousel',
    story_set: 'Story Set',
    dedicated_video: 'Dedicated Video',
    community_post: 'Community Post',
  };
  return typeMap[type] || type;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const formatFullDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};
