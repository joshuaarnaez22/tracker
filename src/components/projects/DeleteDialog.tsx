import type { Project } from '../../lib/types'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'

interface Props {
  project: Project | null
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteDialog({ project, onConfirm, onCancel }: Props) {
  return (
    <Modal open={!!project} onClose={onCancel} title="Delete Project">
      <div className="flex flex-col gap-4">
        <p className="text-gray-600 text-sm">
          Are you sure you want to delete <strong className="text-gray-900">{project?.projectName}</strong>?
          This action cannot be undone.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>Delete</Button>
        </div>
      </div>
    </Modal>
  )
}
