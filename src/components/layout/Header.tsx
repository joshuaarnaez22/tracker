import { LayoutDashboard } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center gap-2.5">
        <LayoutDashboard size={22} className="text-indigo-600" />
        <span className="text-lg font-semibold text-gray-900">Client Project Tracker</span>
      </div>
    </header>
  )
}
