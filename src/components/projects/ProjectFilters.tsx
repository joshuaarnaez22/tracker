import { Search, SlidersHorizontal } from 'lucide-react'
import { STATUSES, PRIORITIES } from '../../lib/types'
import { useProjectStore } from '../../store/useProjectStore'
import { Button } from '../ui/Button'
import { useCallback, useEffect, useRef, useState } from 'react'
import { debounce } from '../../lib/utils'

export function ProjectFilters() {
  const { filters, setFilter, resetFilters } = useProjectStore()
  const [searchInput, setSearchInput] = useState(filters.search)

  const debouncedSearch = useRef(
    debounce((val: string) => setFilter('search', val), 300)
  ).current

  useEffect(() => { setSearchInput(filters.search) }, [filters.search])

  const onSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value)
    debouncedSearch(e.target.value)
  }, [debouncedSearch])

  const hasActive = filters.search || filters.status || filters.priority || filters.sortBy

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-4">
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={searchInput}
          onChange={onSearch}
          placeholder="Search by client or project name…"
          aria-label="Search projects"
          className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      <div className="flex gap-2 flex-wrap">
        <select
          value={filters.status}
          onChange={(e) => setFilter('status', e.target.value as typeof filters.status)}
          aria-label="Filter by status"
          className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>

        <select
          value={filters.priority}
          onChange={(e) => setFilter('priority', e.target.value as typeof filters.priority)}
          aria-label="Filter by priority"
          className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        >
          <option value="">All Priorities</option>
          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>

        <div className="flex items-center gap-1">
          <SlidersHorizontal size={14} className="text-gray-400" />
          <select
            value={filters.sortBy}
            onChange={(e) => setFilter('sortBy', e.target.value as typeof filters.sortBy)}
            aria-label="Sort by"
            className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            <option value="">Sort by…</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
          </select>
          {filters.sortBy && (
            <button
              onClick={() => setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc')}
              className="text-sm px-2 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              aria-label={`Sort direction: ${filters.sortDir}`}
            >
              {filters.sortDir === 'asc' ? '↑' : '↓'}
            </button>
          )}
        </div>

        {hasActive && (
          <Button variant="ghost" size="sm" onClick={resetFilters}>Clear</Button>
        )}
      </div>
    </div>
  )
}
