'use client'

import { ExternalLink, Clock, User } from 'lucide-react'
import type { Submission } from '@/lib/submissions'

interface CommunityCardProps {
  submission: Submission
}

const CATEGORY_COLORS: Record<string, string> = {
  'Dev Tools': 'bg-violet-100 text-violet-700',
  'Cloud & Hosting': 'bg-sky-100 text-sky-700',
  'AI Tools': 'bg-pink-100 text-pink-700',
  'Design': 'bg-rose-100 text-rose-700',
  'Learning': 'bg-amber-100 text-amber-700',
  'Productivity': 'bg-teal-100 text-teal-700',
  'Software': 'bg-indigo-100 text-indigo-700',
  'Lifestyle': 'bg-orange-100 text-orange-700',
  'Finance': 'bg-green-100 text-green-700',
}

export default function CommunityCard({ submission }: CommunityCardProps) {
  const categoryColor = CATEGORY_COLORS[submission.category] ?? 'bg-slate-100 text-slate-700'
  const date = new Date(submission.submittedAt).toLocaleDateString('en-CA', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col h-full">
      <div className="p-5 flex flex-col gap-3 h-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-slate-900 text-sm">{submission.name}</h3>
            <span className={`mt-1 inline-block text-xs font-medium px-2 py-0.5 rounded-full ${categoryColor}`}>
              {submission.category}
            </span>
          </div>
          <span className="text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
            {submission.discount}
          </span>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed flex-1">{submission.description}</p>

        {submission.notes && (
          <p className="text-xs text-slate-400 italic">{submission.notes}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {submission.submitterName}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {date}
            </span>
          </div>
          <a
            href={submission.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg transition-colors"
          >
            View
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  )
}
