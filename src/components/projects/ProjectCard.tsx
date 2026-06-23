import { Pencil, Trash2 } from 'lucide-react'
import type { Project } from '../../lib/types'
import { StatusBadge, PriorityBadge } from '../ui/Badge'
import { formatDate } from '../../lib/utils'

interface Props {
  project: Project
  onEdit: (p: Project) => void
  onDelete: (p: Project) => void
}

export function ProjectCard({ project, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-gray-400 truncate">{project.clientName}</p>
          <p className="font-medium text-gray-900 truncate">{project.projectName}</p>
        </div>
        <div className="flex gap-1 shrink-0">
          <button onClick={() => onEdit(project)} className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer" aria-label="Edit project">
            <Pencil size={14} />
          </button>
          <button onClick={() => onDelete(project)} className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer" aria-label="Delete project">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <StatusBadge status={project.status} />
        <PriorityBadge priority={project.priority} />
      </div>
      <p className="text-xs text-gray-400">Due {formatDate(project.dueDate)}</p>
    </div>
  )
}
