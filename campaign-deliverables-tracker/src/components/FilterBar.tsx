import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import type { Platform, SortField, SortDirection } from '../types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  platform: Platform | 'all';
  onPlatformChange: (platform: Platform | 'all') => void;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
}

const sortOptions: { field: SortField; label: string }[] = [
  { field: 'dueDate', label: 'Due Date' },
  { field: 'creatorName', label: 'Creator' },
  { field: 'status', label: 'Status' },
];

const platformOptions: { value: Platform | 'all'; label: string }[] = [
  { value: 'all', label: 'All Platforms' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'youtube', label: 'YouTube' },
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  platform,
  onPlatformChange,
  sortField,
  sortDirection,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 animate-slide-up">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="Search creators or deliverables..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-background border border-border rounded-lg pl-10 pr-10 py-2.5 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-text-muted" />
            <select
              value={platform}
              onChange={(e) => onPlatformChange(e.target.value as Platform | 'all')}
              className="bg-background border border-border rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-accent transition-all cursor-pointer"
            >
              {platformOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-text-muted" />
            <div className="flex bg-background border border-border rounded-lg overflow-hidden">
              {sortOptions.map((opt) => (
                <button
                  key={opt.field}
                  onClick={() => onSortChange(opt.field)}
                  className={`px-3 py-2 text-sm transition-all ${
                    sortField === opt.field
                      ? 'bg-accent text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
                  }`}
                >
                  {opt.label}
                  {sortField === opt.field && (
                    <span className="ml-1 text-xs opacity-70">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
