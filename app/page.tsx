import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PerksClient from '@/components/PerksClient'
import StatsBar from '@/components/StatsBar'
import { perks } from '@/data/perks'
import { getApprovedSubmissions } from '@/lib/submissions'
import Link from 'next/link'
import { ArrowRight, Sparkles, Users, CheckCircle } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default function Home() {
  const approvedSubmissions = getApprovedSubmissions()
  const freeCount = perks.filter((p) => p.discountType === 'free').length
  const categoriesCount = new Set(perks.map((p) => p.category)).size

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500 rounded-full opacity-20 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400 rounded-full opacity-10 blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <div className="max-w-3xl mx-auto text-center">
              {/* Label */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                🇨🇦 Made for Canadian Students
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
                Your student ID is worth{' '}
                <span className="relative">
                  <span className="relative z-10">thousands</span>
                  <span className="absolute bottom-1 left-0 right-0 h-3 bg-yellow-400 opacity-40 rounded" />
                </span>
              </h1>

              <p className="text-lg md:text-xl text-blue-100 leading-relaxed mb-10 max-w-2xl mx-auto">
                Discover {perks.length}+ verified free software, discounts, and perks available to Canadian
                post-secondary students — from dev tools to design, lifestyle, and finance.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#perks"
                  className="flex items-center justify-center gap-2 bg-white text-blue-700 font-bold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shadow-lg shadow-blue-900/20"
                >
                  Browse All Perks
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/submit"
                  className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 transition-colors"
                >
                  <Users className="w-4 h-4" />
                  Submit a Perk
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-10 text-sm text-blue-200">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  Verified deals
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  Updated regularly
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  Community-driven
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  100% free to use
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
          <StatsBar
            totalPerks={perks.length + approvedSubmissions.length}
            freePerks={freeCount}
            categories={categoriesCount}
            communityCount={approvedSubmissions.length}
          />
        </section>

        {/* Main perks section */}
        <section id="perks" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <PerksClient perks={perks} communitySubmissions={approvedSubmissions} />
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="bg-white border-y border-slate-100 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">How to claim your perks</h2>
              <p className="text-slate-500 max-w-xl mx-auto">Most deals just need a valid student email or ID verification. Here&apos;s the general process:</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Browse & find a deal',
                  desc: 'Search or filter by category to find the tools you need. Click "Get Deal" to go directly to the provider.',
                  color: 'bg-blue-50 border-blue-100',
                  textColor: 'text-blue-600',
                },
                {
                  step: '02',
                  title: 'Verify student status',
                  desc: 'Most deals require a .edu email or school email address. Some use SheerID for verification. Have your student ID ready.',
                  color: 'bg-emerald-50 border-emerald-100',
                  textColor: 'text-emerald-600',
                },
                {
                  step: '03',
                  title: 'Start saving',
                  desc: 'Access your free or discounted software immediately. Many perks last for the duration of your studies.',
                  color: 'bg-purple-50 border-purple-100',
                  textColor: 'text-purple-600',
                },
              ].map((item) => (
                <div key={item.step} className={`rounded-2xl border p-6 ${item.color}`}>
                  <div className={`text-4xl font-black mb-4 ${item.textColor} opacity-30`}>{item.step}</div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Know a perk we&apos;re missing?</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              Help fellow students by submitting deals you&apos;ve discovered. Our community reviews and verifies submissions.
            </p>
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
            >
              <Users className="w-5 h-5" />
              Submit a Student Perk
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
