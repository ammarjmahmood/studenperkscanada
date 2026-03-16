import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SubmitForm from '@/components/SubmitForm'
import { CATEGORIES } from '@/data/perks'
import { CheckCircle, Users, Zap, Shield } from 'lucide-react'

export const metadata = {
  title: 'Submit a Perk — Student Perks Canada',
  description: 'Know a student deal we\'re missing? Submit it and help thousands of Canadian students save money.',
}

export default function SubmitPage() {
  const categories = CATEGORIES.filter((c) => c !== 'All')

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-slate-50">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-14">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-5">
              <Users className="w-3.5 h-3.5" />
              Community-driven
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Submit a Student Perk</h1>
            <p className="text-blue-100 text-lg max-w-xl mx-auto">
              Know a deal that&apos;s not listed? Share it with thousands of Canadian students. All submissions are reviewed before going live.
            </p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4">Why submit?</h3>
              <ul className="space-y-3">
                {[
                  { icon: <Users className="w-4 h-4 text-blue-500" />, text: 'Help thousands of Canadian students' },
                  { icon: <Zap className="w-4 h-4 text-yellow-500" />, text: 'Reviewed and live within 24h' },
                  { icon: <Shield className="w-4 h-4 text-emerald-500" />, text: 'Your info stays private' },
                  { icon: <CheckCircle className="w-4 h-4 text-purple-500" />, text: 'Get credit on the listing' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="flex-shrink-0 mt-0.5">{item.icon}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5">
              <h3 className="font-bold text-slate-900 mb-2">What makes a good submission?</h3>
              <ul className="text-sm text-slate-600 space-y-1.5">
                <li>• Available to post-secondary students</li>
                <li>• Free, heavily discounted, or exclusive to students</li>
                <li>• Links directly to the deal page</li>
                <li>• Not already listed on the site</li>
                <li>• Available to Canadian students</li>
              </ul>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900 mb-2">Categories</h3>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <span key={cat} className="text-xs bg-white border border-slate-200 text-slate-600 px-2 py-1 rounded-lg">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-2">
            <SubmitForm categories={categories} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
