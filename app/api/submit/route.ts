import { NextRequest, NextResponse } from 'next/server'
import { addSubmission } from '@/lib/submissions'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      name,
      description,
      discount,
      category,
      link,
      submitterName,
      submitterEmail,
      requiresStudentEmail,
      notes,
    } = body

    // Basic validation
    if (!name || !description || !discount || !category || !link || !submitterName || !submitterEmail) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Basic URL validation
    try {
      new URL(link)
    } catch {
      return NextResponse.json({ error: 'Invalid URL provided' }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(submitterEmail)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    const submission = {
      id: uuidv4(),
      name: String(name).slice(0, 100),
      description: String(description).slice(0, 500),
      discount: String(discount).slice(0, 50),
      category: String(category),
      link: String(link).slice(0, 500),
      submitterName: String(submitterName).slice(0, 100),
      submitterEmail: String(submitterEmail).slice(0, 200),
      requiresStudentEmail: Boolean(requiresStudentEmail),
      notes: notes ? String(notes).slice(0, 300) : undefined,
      status: 'pending' as const,
      submittedAt: new Date().toISOString(),
    }

    addSubmission(submission)

    return NextResponse.json({ success: true, id: submission.id })
  } catch (error) {
    console.error('Submit error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
