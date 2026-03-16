import { NextResponse } from 'next/server'
import { getPendingSubmissions, getSubmissions } from '@/lib/submissions'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type')

  if (type === 'pending') {
    return NextResponse.json(getPendingSubmissions())
  }

  return NextResponse.json(getSubmissions())
}
