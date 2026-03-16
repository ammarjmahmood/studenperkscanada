'use client'

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Category } from '@/data/perks'

interface SubmitFormProps {
  categories: Exclude<Category, 'All'>[]
}

type FormState = 'idle' | 'loading' | 'success' | 'error'

const DISCOUNT_EXAMPLES = [
  'FREE', '50% OFF', '$200 Credit', '$100/year', 'FREE (1 year)', 'Up to 90% OFF'
]

export default function SubmitForm({ categories }: SubmitFormProps) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    discount: '',
    category: '',
    link: '',
    submitterName: '',
    submitterEmail: '',
    requiresStudentEmail: true,
    notes: '',
  })
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Partial<typeof form>>({})

  function validate(): boolean {
    const newErrors: Partial<typeof form> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.description.trim()) newErrors.description = 'Description is required'
    else if (form.description.length < 20) newErrors.description = 'Please write at least 20 characters'
    if (!form.discount.trim()) newErrors.discount = 'Discount is required'
    if (!form.category) newErrors.category = 'Category is required'
    if (!form.link.trim()) newErrors.link = 'Link is required'
    else {
      try { new URL(form.link) } catch { newErrors.link = 'Please enter a valid URL (e.g. https://...)' }
    }
    if (!form.submitterName.trim()) newErrors.submitterName = 'Your name is required'
    if (!form.submitterEmail.trim()) newErrors.submitterEmail = 'Your email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.submitterEmail)) {
      newErrors.submitterEmail = 'Please enter a valid email'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setState('loading')
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setState('success')
        toast.success('Perk submitted! It will be reviewed shortly.')
      } else {
        const data = await res.json()
        setState('error')
        toast.error(data.error || 'Submission failed. Please try again.')
      }
    } catch {
      setState('error')
      toast.error('Network error. Please check your connection.')
    }
  }

  function update(field: keyof typeof form, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  if (state === 'success') {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-10 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-3">Submission received!</h2>
        <p className="text-slate-600 mb-6 max-w-sm mx-auto">
          Thanks for contributing! Your submission will be reviewed and typically goes live within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => {
              setState('idle')
              setForm({
                name: '', description: '', discount: '', category: '',
                link: '', submitterName: '', submitterEmail: '',
                requiresStudentEmail: true, notes: '',
              })
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Submit Another
          </button>
          <a
            href="/"
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Back to Browse
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
      <h2 className="text-xl font-bold text-slate-900 mb-6">Perk Details</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <Field label="Service / Tool Name *" error={errors.name}>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="e.g. Notion, AWS, Adobe Creative Cloud"
            className={inputClass(!!errors.name)}
            maxLength={100}
          />
        </Field>

        {/* Description */}
        <Field label="Description *" error={errors.description} hint={`${form.description.length}/500`}>
          <textarea
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="What does it do, and what do students get?"
            rows={3}
            className={inputClass(!!errors.description)}
            maxLength={500}
          />
        </Field>

        {/* Discount + Category row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Discount / Deal *" error={errors.discount}>
            <input
              type="text"
              value={form.discount}
              onChange={(e) => update('discount', e.target.value)}
              placeholder="e.g. FREE, 50% OFF, $200 Credit"
              className={inputClass(!!errors.discount)}
              maxLength={50}
            />
            <div className="flex gap-1.5 flex-wrap mt-1.5">
              {DISCOUNT_EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => update('discount', ex)}
                  className="text-xs bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 px-2 py-0.5 rounded transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Category *" error={errors.category}>
            <select
              value={form.category}
              onChange={(e) => update('category', e.target.value)}
              className={inputClass(!!errors.category)}
            >
              <option value="">Select a category...</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </Field>
        </div>

        {/* Link */}
        <Field label="Deal Link *" error={errors.link}>
          <input
            type="url"
            value={form.link}
            onChange={(e) => update('link', e.target.value)}
            placeholder="https://example.com/students"
            className={inputClass(!!errors.link)}
          />
        </Field>

        {/* Notes */}
        <Field label="Additional Notes" hint="Optional">
          <input
            type="text"
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder="e.g. Requires SheerID verification, must have .edu email"
            className={inputClass(false)}
            maxLength={300}
          />
        </Field>

        {/* Student email toggle */}
        <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <input
            type="checkbox"
            id="requiresStudentEmail"
            checked={form.requiresStudentEmail}
            onChange={(e) => update('requiresStudentEmail', e.target.checked)}
            className="w-4 h-4 accent-blue-600 cursor-pointer"
          />
          <label htmlFor="requiresStudentEmail" className="text-sm text-slate-700 cursor-pointer">
            Requires a student/school email address to claim
          </label>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <h3 className="text-base font-semibold text-slate-900 mb-4">Your Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Your Name *" error={errors.submitterName}>
              <input
                type="text"
                value={form.submitterName}
                onChange={(e) => update('submitterName', e.target.value)}
                placeholder="Jane Doe"
                className={inputClass(!!errors.submitterName)}
                maxLength={100}
              />
            </Field>
            <Field label="Your Email *" error={errors.submitterEmail}>
              <input
                type="email"
                value={form.submitterEmail}
                onChange={(e) => update('submitterEmail', e.target.value)}
                placeholder="jane@university.ca"
                className={inputClass(!!errors.submitterEmail)}
              />
            </Field>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Your email is used for follow-up only and will never be publicly displayed.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={state === 'loading'}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold px-6 py-3.5 rounded-xl transition-colors text-sm"
        >
          {state === 'loading' ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Submit Perk
            </>
          )}
        </button>

        {state === 'error' && (
          <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            Something went wrong. Please try again.
          </div>
        )}
      </form>
    </div>
  )
}

function inputClass(hasError: boolean) {
  return [
    'w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl text-slate-900 placeholder-slate-400',
    'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all',
    hasError ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300',
  ].join(' ')
}

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string
  error?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        {hint && <span className="text-xs text-slate-400">{hint}</span>}
      </div>
      {children}
      {error && (
        <p className="text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  )
}
