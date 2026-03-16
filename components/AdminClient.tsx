'use client'

import { useState } from 'react'
import type { Submission } from '@/lib/submissions'
import { CheckCircle, XCircle, ExternalLink, Clock, User, Mail, Tag, ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'

interface AdminClientProps {
  initialSubmissions: Submission[]
}

type Tab = 'pending' | 'approved' | 'rejected' | 'all'

export default function AdminClient({ initialSubmissions }: AdminClientProps) {
  const [submissions, setSubmissions] = useState(initialSubmissions)
  const [activeTab, setActiveTab] = useState<Tab>('pending')
  const [loading, setLoading] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  async function updateStatus(id: string, status: 'approved' | 'rejected') {
    setLoading(id)
    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      if (res.ok) {
        setSubmissions((prev) =>
          prev.map((s) => (s.id === id ? { ...s, status } : s))
        )
        toast.success(status === 'approved' ? 'Perk approved!' : 'Perk rejected')
      } else {
        toast.error('Failed to update status')
      }
    } catch {
      toast.error('Network error')
    } finally {
      setLoading(null)
    }
  }

  const filtered = submissions.filter((s) =>
    activeTab === 'all' ? true : s.status === activeTab
  )

  const tabs: { key: Tab; label: string; count: number; color: string }[] = [
    { key: 'pending', label: 'Pending', count: submissions.filter((s) => s.status === 'pending').length, color: 'text-amber-600' },
    { key: 'approved', label: 'Approved', count: submissions.filter((s) => s.status === 'approved').length, color: 'text-emerald-600' },
    { key: 'rejected', label: 'Rejected', count: submissions.filter((s) => s.status === 'rejected').length, color: 'text-red-600' },
    { key: 'all', label: 'All', count: submissions.length, color: 'text-slate-600' },
  ]

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-slate-200 pb-0">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'px-4 py-2.5 text-sm font-semibold rounded-t-lg border-b-2 -mb-px transition-colors',
              activeTab === tab.key
                ? `border-blue-600 text-blue-600 bg-blue-50`
                : 'border-transparent text-slate-500 hover:text-slate-900'
            )}
          >
            {tab.label}
            <span className={cn(
              'ml-2 text-xs px-1.5 py-0.5 rounded-full font-bold',
              activeTab === tab.key ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
            )}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Submissions list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <div className="text-4xl mb-3">📭</div>
          <p className="text-lg font-medium">No submissions here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((sub) => (
            <div
              key={sub.id}
              className={cn(
                'bg-white rounded-2xl border shadow-sm transition-all',
                sub.status === 'pending' && 'border-amber-200',
                sub.status === 'approved' && 'border-emerald-200',
                sub.status === 'rejected' && 'border-red-100 opacity-70',
              )}
            >
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Status + name */}
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={cn(
                        'text-xs font-bold px-2 py-0.5 rounded-full capitalize',
                        sub.status === 'pending' && 'bg-amber-100 text-amber-700',
                        sub.status === 'approved' && 'bg-emerald-100 text-emerald-700',
                        sub.status === 'rejected' && 'bg-red-100 text-red-700',
                      )}>
                        {sub.status}
                      </span>
                      <h3 className="font-bold text-slate-900 text-sm">{sub.name}</h3>
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{sub.category}</span>
                      <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">{sub.discount}</span>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2">{sub.description}</p>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" />{sub.submitterName}</span>
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{sub.submitterEmail}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(sub.submittedAt).toLocaleString('en-CA')}</span>
                      {sub.requiresStudentEmail && (
                        <span className="flex items-center gap-1"><Tag className="w-3 h-3" />Student email required</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a
                      href={sub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      title="Open link"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => setExpanded(expanded === sub.id ? null : sub.id)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      title="Toggle details"
                    >
                      <ChevronDown className={cn('w-4 h-4 transition-transform', expanded === sub.id && 'rotate-180')} />
                    </button>
                    {sub.status === 'pending' && (
                      <>
                        <button
                          onClick={() => updateStatus(sub.id, 'rejected')}
                          disabled={loading === sub.id}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg transition-colors disabled:opacity-50"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                        <button
                          onClick={() => updateStatus(sub.id, 'approved')}
                          disabled={loading === sub.id}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors disabled:opacity-50"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          Approve
                        </button>
                      </>
                    )}
                    {sub.status === 'approved' && (
                      <button
                        onClick={() => updateStatus(sub.id, 'rejected')}
                        disabled={loading === sub.id}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg transition-colors disabled:opacity-50"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Revoke
                      </button>
                    )}
                    {sub.status === 'rejected' && (
                      <button
                        onClick={() => updateStatus(sub.id, 'approved')}
                        disabled={loading === sub.id}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors disabled:opacity-50"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        Approve
                      </button>
                    )}
                  </div>
                </div>

                {/* Expanded details */}
                {expanded === sub.id && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm text-slate-600">
                    <div>
                      <span className="font-semibold text-slate-900">Full description: </span>
                      {sub.description}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Link: </span>
                      <a href={sub.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                        {sub.link}
                      </a>
                    </div>
                    {sub.notes && (
                      <div>
                        <span className="font-semibold text-slate-900">Notes: </span>
                        {sub.notes}
                      </div>
                    )}
                    <div>
                      <span className="font-semibold text-slate-900">Submission ID: </span>
                      <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">{sub.id}</code>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
