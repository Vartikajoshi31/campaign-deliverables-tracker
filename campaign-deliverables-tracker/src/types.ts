export type Platform = 'instagram' | 'tiktok' | 'youtube';

export type DeliverableType =
  | 'feed_post'
  | 'story'
  | 'reel'
  | 'integration'
  | 'short'
  | 'tiktok'
  | 'duet'
  | 'carousel'
  | 'story_set'
  | 'dedicated_video'
  | 'community_post';

export type DeliverableStatus = 'pending' | 'submitted' | 'approved' | 'revision';

export type UrgencyLevel = 'overdue' | 'soon' | 'normal';

export interface Deliverable {
  id: string;
  type: DeliverableType;
  quantity: number;
  status: DeliverableStatus;
  dueDate: string;
  submissionPreview?: string;
  submissionNotes?: string;
  submittedAt?: string;
  feedbackNotes?: string;
  platform: Platform;
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  platform: Platform;
  avatarUrl?: string;
  deliverables: Deliverable[];
}

export interface Campaign {
  id: string;
  name: string;
  brand: string;
  startDate: string;
  endDate: string;
  creators: Creator[];
}

export interface FilterState {
  status: DeliverableStatus | 'all';
  creator: string;
  platform: Platform | 'all';
  dueDateRange: {
    start: string;
    end: string;
  };
  searchQuery: string;
}

export type SortField = 'dueDate' | 'creatorName' | 'status';
export type SortDirection = 'asc' | 'desc';

export interface SortState {
  field: SortField;
  direction: SortDirection;
}

export interface Reminder {
  deliverableId: string;
  creatorId: string;
  creatorName: string;
  deliverableType: string;
  dueDate: string;
  urgency: UrgencyLevel;
  status: DeliverableStatus;
}
