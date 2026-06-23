import type { Status, Priority } from '../../lib/types'

const statusColors: Record<Status, string> = {
  'Planning': 'bg-blue-100 text-blue-700',
  'In Progress': 'bg-amber-100 text-amber-700',
  'On Hold': 'bg-gray-100 text-gray-600',
  'Completed': 'bg-green-100 text-green-700',
}

const priorityColors: Record<Priority, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-orange-100 text-orange-700',
  Low: 'bg-sky-100 text-sky-700',
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[status]}`}>
      {status}
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColors[priority]}`}>
      {priority}
    </span>
  )
}
