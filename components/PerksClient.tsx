'use client'

import { useState, useMemo } from 'react'
import { Perk, Category } from '@/data/perks'
import type { Submission } from '@/lib/submissions'
import PerkCard from '@/components/PerkCard'
import CommunityCard from '@/components/CommunityCard'
import SearchBar from '@/components/SearchBar'
import CategoryTabs from '@/components/CategoryTabs'
import { SlidersHorizontal, ArrowUpDown, Users } from 'lucide-react'

type SortOption = 'default' | 'name' | 'discount'

interface PerksClientProps {
  perks: Perk[]
  communitySubmissions: Submission[]
}

export default function PerksClient({ perks, communitySubmissions }: PerksClientProps) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [sort, setSort] = useState<SortOption>('default')
  const [freeOnly, setFreeOnly] = useState(false)
  const [showCommunity, setShowCommunity] = useState(true)

  // Category counts
  const counts = useMemo(() => {
    const map: Record<string, number> = { All: perks.length }
    perks.forEach((p) => {
      map[p.category] = (map[p.category] ?? 0) + 1
    })
    return map
  }, [perks])

  // Filtered & sorted perks
  const filtered = useMemo(() => {
    let result = perks.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())) ||
        p.category.toLowerCase().includes(search.toLowerCase())

      const matchesCategory = activeCategory === 'All' || p.category === activeCategory
      const matchesFree = !freeOnly || p.discountType === 'free'

      return matchesSearch && matchesCategory && matchesFree
    })

    if (sort === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === 'discount') {
      const order = { free: 0, credit: 1, percent: 2, fixed: 3 }
      result = [...result].sort((a, b) => order[a.discountType] - order[b.discountType])
    } else {
      // default: featured first
      result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [perks, search, activeCategory, freeOnly, sort])

  // Filtered community submissions
  const filteredCommunity = useMemo(() => {
    if (!showCommunity) return []
    return communitySubmissions.filter((s) => {
      const matchesSearch =
        !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = activeCategory === 'All' || s.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [communitySubmissions, search, activeCategory, showCommunity])

  const featuredPerks = filtered.filter((p) => p.featured)
  const regularPerks = filtered.filter((p) => !p.featured)

  return (
    <div className="space-y-8">
      {/* Search */}
      <SearchBar value={search} onChange={setSearch} />

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <CategoryTabs active={activeCategory} onChange={setActiveCategory} counts={counts} />

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Free only toggle */}
          <button
            onClick={() => setFreeOnly(!freeOnly)}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border transition-all ${
              freeOnly
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Free Only
          </button>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <option value="default">Featured first</option>
            <option value="name">A–Z</option>
            <option value="discount">Best deal first</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      {(search || activeCategory !== 'All' || freeOnly) && (
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-900">{filtered.length}</span> perk{filtered.length !== 1 ? 's' : ''}
          {search && (
            <span> for &ldquo;<span className="font-semibold text-slate-900">{search}</span>&rdquo;</span>
          )}
        </p>
      )}

      {/* Featured perks */}
      {featuredPerks.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            ⭐ Featured Perks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredPerks.map((perk) => (
              <PerkCard key={perk.id} perk={perk} featured />
            ))}
          </div>
        </div>
      )}

      {/* Regular perks */}
      {regularPerks.length > 0 && (
        <div>
          {featuredPerks.length > 0 && (
            <h2 className="text-lg font-bold text-slate-900 mb-4">All Perks</h2>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {regularPerks.map((perk) => (
              <PerkCard key={perk.id} perk={perk} />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {filtered.length === 0 && filteredCommunity.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No perks found</h3>
          <p className="text-slate-500 mb-6">Try a different search term or category, or submit a new perk!</p>
          <a
            href="/submit"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Submit a Perk
          </a>
        </div>
      )}

      {/* Community Submissions */}
      {communitySubmissions.length > 0 && (
        <div className="pt-4">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              Community Submissions
              <span className="text-sm font-normal text-slate-400 ml-1">
                ({filteredCommunity.length} showing)
              </span>
            </h2>
            <button
              onClick={() => setShowCommunity(!showCommunity)}
              className="text-xs text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1"
            >
              <ArrowUpDown className="w-3 h-3" />
              {showCommunity ? 'Hide' : 'Show'}
            </button>
          </div>

          {showCommunity && filteredCommunity.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCommunity.map((s) => (
                <CommunityCard key={s.id} submission={s} />
              ))}
            </div>
          )}

          {showCommunity && filteredCommunity.length === 0 && (
            <p className="text-sm text-slate-400 italic">No community submissions match your current filters.</p>
          )}
        </div>
      )}
    </div>
  )
}
