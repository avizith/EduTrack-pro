import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json([
    { id: 1, name: 'Brilliant Mind', level: 'Gold', earnedCount: 24 },
    { id: 2, name: 'Perfect Score', level: 'Platinum', earnedCount: 8 },
  ])
}

export async function POST(request: Request) {
  const data = await request.json()
  return NextResponse.json({ id: 1, ...data }, { status: 201 })
}
