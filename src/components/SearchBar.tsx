import type { PlantCategory } from '../types/SeedLibrary'

export type SortOption = 'date-newest' | 'date-oldest' | 'name-asc' | 'name-desc' | 'progress'

interface SearchBarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  filterCategory: PlantCategory | 'all'
  onFilterChange: (category: PlantCategory | 'all') => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
}

export function SearchBar({
  searchQuery,
  onSearchChange,
  filterCategory,
  onFilterChange,
  sortBy,
  onSortChange,
}: SearchBarProps) {
  return (
    <div className="search-bar">
      <div className="search-bar__input-wrapper">
        <span className="search-bar__icon" aria-hidden="true">{'\u{1F50D}'}</span>
        <input
          type="text"
          className="search-bar__input"
          placeholder="Search seeds..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search seeds"
        />
        {searchQuery && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            {'\u2715'}
          </button>
        )}
      </div>

      <div className="search-bar__filters">
        <select
          className="search-bar__select"
          value={filterCategory}
          onChange={(e) => onFilterChange(e.target.value as PlantCategory | 'all')}
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          <option value="herb">{'\u{1F33F}'} Herbs</option>
          <option value="vegetable">{'\u{1F966}'} Vegetables</option>
          <option value="flower">{'\u{1F338}'} Flowers</option>
          <option value="other">{'\u{1F331}'} Other</option>
        </select>

        <select
          className="search-bar__select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          aria-label="Sort seeds"
        >
          <option value="date-newest">Newest First</option>
          <option value="date-oldest">Oldest First</option>
          <option value="name-asc">Name A-Z</option>
          <option value="name-desc">Name Z-A</option>
          <option value="progress">By Progress</option>
        </select>
      </div>
    </div>
  )
}
