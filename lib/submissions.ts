import fs from 'fs'
import path from 'path'

export interface Submission {
  id: string
  name: string
  description: string
  discount: string
  category: string
  link: string
  submitterName: string
  submitterEmail: string
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: string
  requiresStudentEmail: boolean
  notes?: string
}

const DATA_FILE = path.join(process.cwd(), 'data', 'submissions.json')

function ensureFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2))
  }
}

export function getSubmissions(): Submission[] {
  ensureFile()
  const raw = fs.readFileSync(DATA_FILE, 'utf-8')
  return JSON.parse(raw) as Submission[]
}

export function addSubmission(submission: Submission): void {
  const submissions = getSubmissions()
  submissions.push(submission)
  fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2))
}

export function updateSubmissionStatus(id: string, status: 'approved' | 'rejected'): boolean {
  const submissions = getSubmissions()
  const idx = submissions.findIndex((s) => s.id === id)
  if (idx === -1) return false
  submissions[idx].status = status
  fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2))
  return true
}

export function getApprovedSubmissions(): Submission[] {
  return getSubmissions().filter((s) => s.status === 'approved')
}

export function getPendingSubmissions(): Submission[] {
  return getSubmissions().filter((s) => s.status === 'pending')
}
