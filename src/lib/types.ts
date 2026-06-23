export const STATUSES = ['Planning', 'In Progress', 'On Hold', 'Completed'] as const
export const PRIORITIES = ['High', 'Medium', 'Low'] as const

export type Status = (typeof STATUSES)[number]
export type Priority = (typeof PRIORITIES)[number]

export interface Project {
  id: number
  clientName: string
  projectName: string
  description: string
  status: Status
  priority: Priority
  startDate: string
  dueDate: string
}

export type ProjectFormData = Omit<Project, 'id'>

export interface FilterState {
  search: string
  status: Status | ''
  priority: Priority | ''
  sortBy: 'dueDate' | 'priority' | ''
  sortDir: 'asc' | 'desc'
}
