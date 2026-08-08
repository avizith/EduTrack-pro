import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { activities } from '@/lib/db/schema'
import { badRequest, internalServerError } from '@/lib/api-utils'

export async function GET() {
  try {
    const activityList = await db.select().from(activities)
    return NextResponse.json({ data: activityList }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { activityName, category, date, description, image } = body

    if (!activityName || typeof activityName !== 'string') {
      return badRequest('activityName is required')
    }

    if (!category || typeof category !== 'string') {
      return badRequest('category is required')
    }

    if (!date) {
      return badRequest('date is required')
    }

    const newActivity = {
      userId: body.userId || 'admin',
      activityName: activityName.trim(),
      category: category.trim(),
      date: new Date(date),
      description: description || '',
      image: image || '',
    }

    const insertResult = await db.insert(activities).values(newActivity)
    const insertId = (insertResult as any).insertId ?? (insertResult as any)[0]?.insertId

    if (!insertId) {
      throw new Error('Failed to insert activity into database')
    }

    return NextResponse.json({ data: { id: Number(insertId), ...newActivity } }, { status: 201 })
  } catch (error) {
    return internalServerError(error)
  }
}
