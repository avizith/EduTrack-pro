import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json([
    { id: 1, name: 'Tech Summit 2024', category: 'Technical', participants: 120 },
    { id: 2, name: 'Cultural Fest', category: 'Cultural', participants: 250 },
  ])
}

export async function POST(request: Request) {
  const data = await request.json()
  return NextResponse.json({ id: 1, ...data }, { status: 201 })
}
