import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Project, ProjectFormData, FilterState } from '../lib/types'

interface ProjectStore {
  projects: Project[]
  nextId: number
  filters: FilterState
  hydrated: boolean

  setProjects: (projects: Project[]) => void
  addProject: (data: ProjectFormData) => void
  updateProject: (id: number, data: ProjectFormData) => void
  deleteProject: (id: number) => void
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  resetFilters: () => void
}

const defaultFilters: FilterState = {
  search: '',
  status: '',
  priority: '',
  sortBy: '',
  sortDir: 'asc',
}

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      projects: [],
      nextId: 13,
      filters: defaultFilters,
      hydrated: false,

      setProjects: (projects) =>
        set({ projects, nextId: Math.max(...projects.map((p) => p.id), 12) + 1, hydrated: true }),

      addProject: (data) => {
        const { nextId, projects } = get()
        set({ projects: [...projects, { ...data, id: nextId }], nextId: nextId + 1 })
      },

      updateProject: (id, data) =>
        set((s) => ({ projects: s.projects.map((p) => (p.id === id ? { ...data, id } : p)) })),

      deleteProject: (id) =>
        set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),

      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      resetFilters: () => set({ filters: defaultFilters }),
    }),
    { name: 'project-tracker' }
  )
)
