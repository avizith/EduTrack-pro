import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { attendance } from '@/lib/db/schema'
import { badRequest, internalServerError } from '@/lib/api-utils'

export async function GET() {
  try {
    const allAttendance = await db.select().from(attendance)
    return NextResponse.json({ data: allAttendance }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (!body.studentId || !body.courseId || !body.date || !body.status) {
      return badRequest('studentId, courseId, date, and status are required')
    }

    const newAttendance = {
      userId: body.userId || 'admin',
      studentId: Number(body.studentId),
      courseId: Number(body.courseId),
      date: new Date(body.date),
      status: body.status,
      remarks: body.remarks || '',
    }

    const insertResult = await db.insert(attendance).values(newAttendance)
    const insertId = (insertResult as any).insertId ?? (insertResult as any)[0]?.insertId

    if (!insertId) {
      throw new Error('Failed to insert attendance into database')
    }

    return NextResponse.json({ data: { id: Number(insertId), ...newAttendance } }, { status: 201 })
  } catch (error) {
    return internalServerError(error)
  }
}
