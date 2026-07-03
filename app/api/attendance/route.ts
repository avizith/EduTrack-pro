import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json([
    { id: 1, student: 'Rajesh Kumar', course: 'CS101', status: 'Present' },
    { id: 2, student: 'Priya Sharma', course: 'MATH201', status: 'Present' },
  ])
}

export async function POST(request: Request) {
  const data = await request.json()
  return NextResponse.json({ id: 1, ...data }, { status: 201 })
}
