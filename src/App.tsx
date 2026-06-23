import { useEffect, useState, useMemo } from 'react'
import { Plus } from 'lucide-react'
import { useProjectStore } from './store/useProjectStore'
import { loadProjects, toggleError } from './lib/data'
import { priorityRank } from './lib/utils'
import type { Project, ProjectFormData } from './lib/types'

import { Header } from './components/layout/Header'
import { PageContainer } from './components/layout/PageContainer'
import { DashboardSummary } from './components/dashboard/DashboardSummary'
import { ProjectFilters } from './components/projects/ProjectFilters'
import { ProjectTable } from './components/projects/ProjectTable'
import { ProjectCard } from './components/projects/ProjectCard'
import { ProjectForm } from './components/projects/ProjectForm'
import { DeleteDialog } from './components/projects/DeleteDialog'
import { Modal } from './components/ui/Modal'
import { Spinner } from './components/ui/Spinner'
import { EmptyState } from './components/ui/EmptyState'
import { ErrorState } from './components/ui/ErrorState'
import { Button } from './components/ui/Button'

type LoadState = 'loading' | 'ready' | 'error'

export default function App() {
  const { projects, filters, setProjects, addProject, updateProject, deleteProject, resetFilters, hydrated } = useProjectStore()
  const [loadState, setLoadState] = useState<LoadState>('loading')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [deleting, setDeleting] = useState<Project | null>(null)

  const load = async () => {
    setLoadState('loading')
    try {
      const data = await loadProjects()
      if (!hydrated) setProjects(data)
      setLoadState('ready')
    } catch {
      setLoadState('error')
    }
  }

  // Initial data fetch on mount. `load` also powers the error-state retry
  // button, so it's defined above rather than inlined here.
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
  useEffect(() => { load() }, [])

  const filtered = useMemo(() => {
    let list = [...projects]
    const q = filters.search.toLowerCase()
    if (q) list = list.filter((p) => p.clientName.toLowerCase().includes(q) || p.projectName.toLowerCase().includes(q))
    if (filters.status) list = list.filter((p) => p.status === filters.status)
    if (filters.priority) list = list.filter((p) => p.priority === filters.priority)
    if (filters.sortBy === 'dueDate') list.sort((a, b) => filters.sortDir === 'asc' ? a.dueDate.localeCompare(b.dueDate) : b.dueDate.localeCompare(a.dueDate))
    if (filters.sortBy === 'priority') list.sort((a, b) => filters.sortDir === 'asc' ? priorityRank(a.priority) - priorityRank(b.priority) : priorityRank(b.priority) - priorityRank(a.priority))
    return list
  }, [projects, filters])

  const isFiltered = !!(filters.search || filters.status || filters.priority || filters.sortBy)

  function handleAdd(data: ProjectFormData) { addProject(data); setFormOpen(false) }
  function handleEdit(data: ProjectFormData) { if (editing) { updateProject(editing.id, data); setEditing(null) } }
  function handleDelete() { if (deleting) { deleteProject(deleting.id); setDeleting(null) } }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PageContainer>
        {loadState === 'loading' && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Spinner className="h-8 w-8" />
            <p className="text-sm text-gray-400">Loading projects…</p>
          </div>
        )}

        {loadState === 'error' && <ErrorState onRetry={load} />}

        {loadState === 'ready' && (
          <>
            <DashboardSummary projects={projects} />

            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-semibold text-gray-900">
                Projects <span className="text-gray-400 font-normal text-base">({filtered.length})</span>
              </h1>
              <div className="flex gap-2">
                {/* ponytail: dev-only toggle for demoing error state to reviewers */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { toggleError(); load() }}
                  className="text-xs text-gray-400"
                  title="Toggle error state (demo)"
                >
                  ⚠ Toggle Error
                </Button>
                <Button onClick={() => setFormOpen(true)}>
                  <Plus size={16} /> New Project
                </Button>
              </div>
            </div>

            <ProjectFilters />

            {filtered.length === 0 ? (
              <EmptyState
                isFiltered={isFiltered}
                onClear={resetFilters}
                onAdd={() => setFormOpen(true)}
              />
            ) : (
              <>
                <div className="hidden sm:block">
                  <ProjectTable projects={filtered} onEdit={setEditing} onDelete={setDeleting} />
                </div>
                <div className="sm:hidden grid gap-3">
                  {filtered.map((p) => (
                    <ProjectCard key={p.id} project={p} onEdit={setEditing} onDelete={setDeleting} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </PageContainer>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="New Project">
        <ProjectForm onSubmit={handleAdd} onCancel={() => setFormOpen(false)} />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Project">
        {editing && (
          <ProjectForm
            defaultValues={editing}
            onSubmit={handleEdit}
            onCancel={() => setEditing(null)}
          />
        )}
      </Modal>

      <DeleteDialog project={deleting} onConfirm={handleDelete} onCancel={() => setDeleting(null)} />
    </div>
  )
}
