import Navbar from '@/components/Navbar'
import AdminClient from '@/components/AdminClient'
import { getSubmissions } from '@/lib/submissions'
import { Shield } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Admin — Student Perks Canada',
}

export default function AdminPage() {
  const submissions = getSubmissions()
  const pending = submissions.filter((s) => s.status === 'pending')
  const approved = submissions.filter((s) => s.status === 'approved')
  const rejected = submissions.filter((s) => s.status === 'rejected')

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Submissions Admin</h1>
            <p className="text-sm text-slate-500">Review and manage community submissions</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-amber-700">{pending.length}</div>
            <div className="text-sm text-amber-600 font-medium mt-1">Pending</div>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-emerald-700">{approved.length}</div>
            <div className="text-sm text-emerald-600 font-medium mt-1">Approved</div>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-red-700">{rejected.length}</div>
            <div className="text-sm text-red-600 font-medium mt-1">Rejected</div>
          </div>
        </div>

        <AdminClient initialSubmissions={submissions} />
      </main>
    </div>
  )
}
