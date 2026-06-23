import { AlertCircle } from 'lucide-react'
import { Button } from './Button'

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <AlertCircle size={48} className="text-red-400 mb-4" />
      <p className="text-gray-700 font-medium">Failed to load projects</p>
      <p className="text-gray-400 text-sm mt-1">Something went wrong while fetching your data</p>
      <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry}>Try again</Button>
    </div>
  )
}
