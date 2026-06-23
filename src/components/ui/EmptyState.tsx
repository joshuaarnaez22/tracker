import { FolderOpen } from 'lucide-react'
import { Button } from './Button'

interface Props {
  isFiltered?: boolean
  onClear?: () => void
  onAdd?: () => void
}

export function EmptyState({ isFiltered, onClear, onAdd }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <FolderOpen size={48} className="text-gray-300 mb-4" />
      {isFiltered ? (
        <>
          <p className="text-gray-500 font-medium">No projects match your filters</p>
          <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={onClear}>Clear filters</Button>
        </>
      ) : (
        <>
          <p className="text-gray-500 font-medium">No projects yet</p>
          <p className="text-gray-400 text-sm mt-1">Get started by creating your first project</p>
          <Button size="sm" className="mt-4" onClick={onAdd}>Create your first project</Button>
        </>
      )}
    </div>
  )
}
