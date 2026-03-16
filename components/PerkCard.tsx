'use client'

import { ExternalLink, CheckCircle, Star, Mail } from 'lucide-react'
import { Perk, DISCOUNT_COLORS } from '@/data/perks'
import { cn } from '@/lib/utils'

interface PerkCardProps {
  perk: Perk
  featured?: boolean
}

export default function PerkCard({ perk, featured = false }: PerkCardProps) {
  const discountColorClass = DISCOUNT_COLORS[perk.discountType]

  return (
    <div
      className={cn(
        'group relative bg-white rounded-2xl border transition-all duration-200 flex flex-col h-full card-hover',
        featured
          ? 'border-blue-200 shadow-md shadow-blue-50 ring-1 ring-blue-100'
          : 'border-slate-200 shadow-sm hover:border-slate-300'
      )}
    >
      {/* Featured badge */}
      {featured && (
        <div className="absolute -top-3 left-4 flex items-center gap-1 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          <Star className="w-3 h-3 fill-current" />
          Featured
        </div>
      )}

      <div className="p-5 flex flex-col h-full gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden flex-shrink-0">
              <img
                src={perk.logo}
                alt={perk.name}
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  const el = e.currentTarget
                  el.style.display = 'none'
                  el.parentElement!.innerHTML = `<span class="text-lg font-bold text-slate-400">${perk.name[0]}</span>`
                }}
              />
            </div>
            {/* Name + verified */}
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-semibold text-slate-900 text-sm leading-tight">{perk.name}</h3>
                {perk.verified && (
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                )}
              </div>
              <span className="text-xs text-slate-500 capitalize">{perk.category}</span>
            </div>
          </div>

          {/* Discount badge */}
          <span
            className={cn(
              'text-xs font-bold px-2.5 py-1 rounded-full border whitespace-nowrap flex-shrink-0',
              discountColorClass
            )}
          >
            {perk.discount}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-600 leading-relaxed flex-1">{perk.description}</p>

        {/* Notes */}
        {perk.notes && (
          <p className="text-xs text-slate-400 italic">{perk.notes}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-50">
          {/* Requires student email badge */}
          {perk.requiresStudentEmail && (
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Mail className="w-3 h-3" />
              Student email required
            </span>
          )}
          {!perk.requiresStudentEmail && (
            <span className="text-xs text-slate-400">No school email needed</span>
          )}

          {/* CTA */}
          <a
            href={perk.link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors',
              featured
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            )}
          >
            Get Deal
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  )
}
