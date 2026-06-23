import { describe, it, expect } from 'vitest'
import { projectSchema } from './schema'

const valid = {
  clientName: 'Acme',
  projectName: 'Website',
  description: 'A project',
  status: 'Planning' as const,
  priority: 'High' as const,
  startDate: '2026-06-01',
  dueDate: '2026-07-01',
}

describe('projectSchema', () => {
  it('passes for a valid project', () => {
    expect(projectSchema.safeParse(valid).success).toBe(true)
  })

  it('passes when dueDate equals startDate', () => {
    expect(projectSchema.safeParse({ ...valid, dueDate: '2026-06-01' }).success).toBe(true)
  })

  it('fails when dueDate is before startDate', () => {
    const result = projectSchema.safeParse({ ...valid, dueDate: '2026-05-01' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.dueDate).toBeDefined()
    }
  })

  it('fails when clientName is empty', () => {
    const result = projectSchema.safeParse({ ...valid, clientName: '' })
    expect(result.success).toBe(false)
  })

  it('fails when projectName is empty', () => {
    const result = projectSchema.safeParse({ ...valid, projectName: '' })
    expect(result.success).toBe(false)
  })
})
