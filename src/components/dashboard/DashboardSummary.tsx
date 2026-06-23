import type { Project } from '../../lib/types'
import { STATUSES } from '../../lib/types'
import { StatCard } from './StatCard'

const colors: Record<string, string> = {
  'Planning': 'border-blue-200 bg-blue-50 text-blue-700',
  'In Progress': 'border-amber-200 bg-amber-50 text-amber-700',
  'On Hold': 'border-gray-200 bg-gray-50 text-gray-600',
  'Completed': 'border-green-200 bg-green-50 text-green-700',
}

export function DashboardSummary({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {STATUSES.map((s) => (
        <StatCard
          key={s}
          label={s}
          count={projects.filter((p) => p.status === s).length}
          color={colors[s]}
        />
      ))}
    </div>
  )
}
