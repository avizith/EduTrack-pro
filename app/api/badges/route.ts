import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { badges } from '@/lib/db/schema'
import { badRequest, internalServerError } from '@/lib/api-utils'

export async function GET() {
  try {
    const badgeList = await db.select().from(badges)
    return NextResponse.json({ data: badgeList }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { badgeName, badgeDescription, level, icon, criteria } = body

    if (!badgeName || typeof badgeName !== 'string') {
      return badRequest('badgeName is required')
    }

    if (!level || typeof level !== 'string') {
      return badRequest('level is required')
    }

    const newBadge = {
      userId: body.userId || 'admin',
      badgeName: badgeName.trim(),
      badgeDescription: badgeDescription || '',
      level: level.trim(),
      icon: icon || '',
      criteria: criteria || '',
    }

    const insertResult = await db.insert(badges).values(newBadge)
    const insertId = (insertResult as any).insertId ?? (insertResult as any)[0]?.insertId

    if (!insertId) {
      throw new Error('Failed to insert badge into database')
    }

    return NextResponse.json({ data: { id: Number(insertId), ...newBadge } }, { status: 201 })
  } catch (error) {
    return internalServerError(error)
  }
}
