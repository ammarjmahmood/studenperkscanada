import { Gift, Tag, Users, CheckCircle } from 'lucide-react'

interface StatsBarProps {
  totalPerks: number
  freePerks: number
  categories: number
  communityCount: number
}

export default function StatsBar({ totalPerks, freePerks, categories, communityCount }: StatsBarProps) {
  const stats = [
    { icon: <Gift className="w-4 h-4 text-blue-500" />, value: `${totalPerks}+`, label: 'Perks Listed' },
    { icon: <CheckCircle className="w-4 h-4 text-emerald-500" />, value: `${freePerks}+`, label: 'Completely Free' },
    { icon: <Tag className="w-4 h-4 text-orange-500" />, value: `${categories}`, label: 'Categories' },
    { icon: <Users className="w-4 h-4 text-purple-500" />, value: `${communityCount}+`, label: 'Community Submissions' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((s) => (
        <div key={s.label} className="bg-white rounded-2xl border border-slate-100 p-4 text-center shadow-sm">
          <div className="flex justify-center mb-1">{s.icon}</div>
          <div className="text-2xl font-bold text-slate-900">{s.value}</div>
          <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
        </div>
      ))}
    </div>
  )
}
