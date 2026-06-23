import { describe, it, expect, beforeEach } from 'vitest'
import { useProjectStore } from './useProjectStore'

const sample = {
  id: 1,
  clientName: 'Acme',
  projectName: 'Website',
  description: 'A project',
  status: 'Planning' as const,
  priority: 'High' as const,
  startDate: '2026-06-01',
  dueDate: '2026-07-01',
}

beforeEach(() => {
  useProjectStore.setState({ projects: [], nextId: 1, hydrated: false })
})

describe('useProjectStore', () => {
  it('setProjects loads data', () => {
    useProjectStore.getState().setProjects([sample])
    expect(useProjectStore.getState().projects).toHaveLength(1)
  })

  it('addProject appends and increments id', () => {
    const { addProject } = useProjectStore.getState()
    const { id: _id, ...data } = sample
    void _id // drop id; addProject assigns its own
    addProject(data)
    addProject(data)
    const { projects, nextId } = useProjectStore.getState()
    expect(projects).toHaveLength(2)
    expect(nextId).toBe(3)
  })

  it('updateProject mutates the correct record', () => {
    useProjectStore.getState().setProjects([sample])
    useProjectStore.getState().updateProject(1, { ...sample, projectName: 'Updated' })
    expect(useProjectStore.getState().projects[0].projectName).toBe('Updated')
  })

  it('deleteProject removes the record', () => {
    useProjectStore.getState().setProjects([sample])
    useProjectStore.getState().deleteProject(1)
    expect(useProjectStore.getState().projects).toHaveLength(0)
  })
})
