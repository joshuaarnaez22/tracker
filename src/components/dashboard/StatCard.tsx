interface Props {
  label: string
  count: number
  color: string
}

export function StatCard({ label, count, color }: Props) {
  return (
    <div className={`rounded-xl border p-4 ${color}`}>
      <p className="text-2xl font-bold">{count}</p>
      <p className="text-sm mt-0.5 opacity-80">{label}</p>
    </div>
  )
}
