'use client';

import { FilterType } from '@/types';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
}

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
}: FilterBarProps) {
  return (
    <div className="flex gap-1 mb-4">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
            filter === f.value
              ? 'bg-indigo-100 text-indigo-700'
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
          }`}
        >
          {f.label}
          {f.value === 'active' && activeCount > 0 && (
            <span className="ml-1 bg-indigo-500 text-white text-xs rounded-full px-1.5 py-0.5">
              {activeCount}
            </span>
          )}
          {f.value === 'completed' && completedCount > 0 && (
            <span className="ml-1 bg-gray-300 text-gray-600 text-xs rounded-full px-1.5 py-0.5">
              {completedCount}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
