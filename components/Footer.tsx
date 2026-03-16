import Link from 'next/link'
import { GraduationCap, Github, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2 font-bold text-xl text-slate-900 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              Student<span className="text-blue-600">Perks</span> Canada
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              A community-driven directory of free and discounted tools, software, and services available to Canadian students.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">Navigate</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-slate-500 hover:text-slate-900 transition-colors">Browse Perks</Link></li>
                <li><Link href="/submit" className="text-slate-500 hover:text-slate-900 transition-colors">Submit a Perk</Link></li>
                <li><Link href="/#how-it-works" className="text-slate-500 hover:text-slate-900 transition-colors">How It Works</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://education.github.com/pack" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 transition-colors">
                    GitHub Student Pack
                  </a>
                </li>
                <li>
                  <a href="https://azure.microsoft.com/en-ca/free/students/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 transition-colors">
                    Azure for Students
                  </a>
                </li>
                <li>
                  <a href="https://www.autodesk.com/education/edu-software/overview" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 transition-colors">
                    Autodesk Education
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} StudentPerks Canada. Deals may change — always verify on the provider&apos;s website.
          </p>
          <p className="text-xs text-slate-400 flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-red-400" /> for Canadian students
          </p>
        </div>
      </div>
    </footer>
  )
}
