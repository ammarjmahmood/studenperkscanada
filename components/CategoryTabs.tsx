'use client'

import { CATEGORIES, type Category } from '@/data/perks'
import { cn } from '@/lib/utils'
import {
  LayoutGrid,
  Code2,
  Cloud,
  Bot,
  Palette,
  BookOpen,
  Zap,
  Monitor,
  ShoppingBag,
  Wallet,
} from 'lucide-react'

const ICONS: Record<Category, React.ReactNode> = {
  All: <LayoutGrid className="w-3.5 h-3.5" />,
  'Dev Tools': <Code2 className="w-3.5 h-3.5" />,
  'Cloud & Hosting': <Cloud className="w-3.5 h-3.5" />,
  'AI Tools': <Bot className="w-3.5 h-3.5" />,
  Design: <Palette className="w-3.5 h-3.5" />,
  Learning: <BookOpen className="w-3.5 h-3.5" />,
  Productivity: <Zap className="w-3.5 h-3.5" />,
  Software: <Monitor className="w-3.5 h-3.5" />,
  Lifestyle: <ShoppingBag className="w-3.5 h-3.5" />,
  Finance: <Wallet className="w-3.5 h-3.5" />,
}

interface CategoryTabsProps {
  active: Category
  onChange: (cat: Category) => void
  counts: Record<string, number>
}

export default function CategoryTabs({ active, onChange, counts }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={cn(
            'flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0',
            active === cat
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-200'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
          )}
        >
          {ICONS[cat]}
          {cat}
          {counts[cat] !== undefined && (
            <span
              className={cn(
                'text-xs px-1.5 py-0.5 rounded-full font-semibold',
                active === cat ? 'bg-blue-500 text-blue-100' : 'bg-slate-100 text-slate-500'
              )}
            >
              {counts[cat]}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
