import { Pencil, Trash2 } from 'lucide-react'
import type { Project } from '../../lib/types'
import { StatusBadge, PriorityBadge } from '../ui/Badge'
import { formatDate } from '../../lib/utils'

interface Props {
  projects: Project[]
  onEdit: (p: Project) => void
  onDelete: (p: Project) => void
}

export function ProjectTable({ projects, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            <th className="px-4 py-3">Client</th>
            <th className="px-4 py-3">Project</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Priority</th>
            <th className="px-4 py-3">Due Date</th>
            <th className="px-4 py-3 sr-only">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {projects.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-medium text-gray-900 max-w-[160px] truncate">{p.clientName}</td>
              <td className="px-4 py-3 text-gray-700 max-w-[200px] truncate">{p.projectName}</td>
              <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
              <td className="px-4 py-3"><PriorityBadge priority={p.priority} /></td>
              <td className="px-4 py-3 text-gray-500">{formatDate(p.dueDate)}</td>
              <td className="px-4 py-3">
                <div className="flex gap-1 justify-end">
                  <button onClick={() => onEdit(p)} className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer" aria-label={`Edit ${p.projectName}`}>
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => onDelete(p)} className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer" aria-label={`Delete ${p.projectName}`}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
