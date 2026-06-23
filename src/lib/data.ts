import type { Project } from './types'

let forceError = false
export const toggleError = () => { forceError = !forceError }
export const getForceError = () => forceError

export async function loadProjects(): Promise<Project[]> {
  await new Promise((r) => setTimeout(r, 600))
  if (forceError) {
    forceError = false  // one-shot: retry succeeds
    throw new Error('Failed to load projects')
  }
  const res = await fetch('/test_data.json')
  if (!res.ok) throw new Error('Failed to load projects')
  return res.json() as Promise<Project[]>
}
