import { useState, useMemo, useCallback } from 'react';
import type { Creator, Deliverable, DeliverableStatus, Platform, SortField, SortDirection } from './types';
import { mockCampaign, generateReminders } from './mockData';
import { Sidebar } from './components/Sidebar';
import { CampaignHeader } from './components/CampaignHeader';
import { StatsBar } from './components/StatsBar';
import { FilterBar } from './components/FilterBar';
import { CreatorCard } from './components/CreatorCard';
import { RemindersPanel } from './components/RemindersPanel';
import { SubmissionModal } from './components/SubmissionModal';
import { Bell, Sparkles } from 'lucide-react';

function App() {
  const [activeNavItem, setActiveNavItem] = useState('dashboard');
  const [campaign, setCampaign] = useState(mockCampaign);
  const [statusFilter, setStatusFilter] = useState<DeliverableStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<Platform | 'all'>('all');
  const [sortField, setSortField] = useState<SortField>('dueDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [remindersPanelOpen, setRemindersPanelOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<{
    deliverable: Deliverable;
    creator: Creator;
  } | null>(null);

  const handleSortChange = useCallback((field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  }, [sortField]);

  const handleStatusChange = useCallback(
    (creatorId: string, deliverableId: string, newStatus: DeliverableStatus, feedback?: string) => {
      setCampaign((prev) => ({
        ...prev,
        creators: prev.creators.map((creator) => {
          if (creator.id !== creatorId) return creator;
          return {
            ...creator,
            deliverables: creator.deliverables.map((d) => {
              if (d.id !== deliverableId) return d;
              return {
                ...d,
                status: newStatus,
                ...(feedback && { feedbackNotes: feedback }),
              };
            }),
          };
        }),
      }));
    },
    []
  );

  const reminders = useMemo(() => generateReminders(campaign), [campaign]);

  const filteredAndSortedCreators = useMemo(() => {
    let creators = [...campaign.creators];

    if (platformFilter !== 'all') {
      creators = creators.filter((c) => c.platform === platformFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      creators = creators.filter((c) => {
        const nameMatch = c.name.toLowerCase().includes(query);
        const handleMatch = c.handle.toLowerCase().includes(query);
        const deliverableMatch = c.deliverables.some((d) =>
          d.type.toLowerCase().includes(query)
        );
        return nameMatch || handleMatch || deliverableMatch;
      });
    }

    creators = creators.map((creator) => {
      let deliverables = [...creator.deliverables];

      if (statusFilter !== 'all') {
        deliverables = deliverables.filter((d) => d.status === statusFilter);
      }

      if (sortField === 'dueDate') {
        deliverables.sort((a, b) => {
          const diff = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          return sortDirection === 'asc' ? diff : -diff;
        });
      } else if (sortField === 'status') {
        const statusOrder: DeliverableStatus[] = ['pending', 'submitted', 'revision', 'approved'];
        deliverables.sort((a, b) => {
          const diff = statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);
          return sortDirection === 'asc' ? diff : -diff;
        });
      }

      return { ...creator, deliverables };
    });

    if (sortField === 'creatorName') {
      creators.sort((a, b) => {
        const diff = a.name.localeCompare(b.name);
        return sortDirection === 'asc' ? diff : -diff;
      });
    }

    return creators.filter((c) => c.deliverables.length > 0);
  }, [campaign.creators, platformFilter, searchQuery, statusFilter, sortField, sortDirection]);

  const overdueCount = reminders.filter((r) => r.urgency === 'overdue').length;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar activeItem={activeNavItem} onItemClick={setActiveNavItem} />

      <main className="ml-64 min-h-screen">
        <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-text-primary">Campaign Dashboard</h1>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full border border-accent/20">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-sm text-accent font-medium">live</span>
              </div>
            </div>

            <button
              onClick={() => setRemindersPanelOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 bg-surface hover:bg-surface-elevated border border-border rounded-xl transition-all group"
            >
              <Bell className="w-5 h-5 text-text-secondary group-hover:text-text-primary transition-colors" />
              <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                Reminders
              </span>
              {reminders.length > 0 && (
                <span
                  className={`ml-1 min-w-[20px] h-5 flex items-center justify-center text-xs font-bold rounded-full ${
                    overdueCount > 0
                      ? 'bg-urgent-overdue text-white'
                      : 'bg-accent text-white'
                  }`}
                >
                  {reminders.length}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <CampaignHeader campaign={campaign} />

          <StatsBar
            campaign={campaign}
            activeFilter={statusFilter}
            onFilterChange={setStatusFilter}
          />

          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            platform={platformFilter}
            onPlatformChange={setPlatformFilter}
            sortField={sortField}
            sortDirection={sortDirection}
            onSortChange={handleSortChange}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredAndSortedCreators.map((creator) => (
              <CreatorCard
                key={creator.id}
                creator={creator}
                onViewSubmission={(deliverable, creatorObj) =>
                  setSelectedSubmission({ deliverable, creator: creatorObj })
                }
              />
            ))}

            {filteredAndSortedCreators.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-surface-elevated flex items-center justify-center mb-4">
                  <Bell className="w-8 h-8 text-text-muted" />
                </div>
                <p className="text-text-primary font-medium text-lg">No deliverables found</p>
                <p className="text-text-muted mt-1">
                  Try adjusting your filters or search query
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <RemindersPanel
        reminders={reminders}
        isOpen={remindersPanelOpen}
        onClose={() => setRemindersPanelOpen(false)}
      />

      {selectedSubmission && (
        <SubmissionModal
          deliverable={selectedSubmission.deliverable}
          creator={selectedSubmission.creator}
          isOpen={!!selectedSubmission}
          onClose={() => setSelectedSubmission(null)}
          onStatusChange={(status, feedback) => {
            handleStatusChange(
              selectedSubmission.creator.id,
              selectedSubmission.deliverable.id,
              status,
              feedback
            );
          }}
        />
      )}
    </div>
  );
}

export default App;
