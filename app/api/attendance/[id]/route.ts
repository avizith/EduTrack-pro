import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { attendance } from '@/lib/db/schema'
import { badRequest, internalServerError, notFound, parseNumericId } from '@/lib/api-utils'
import { eq } from 'drizzle-orm'

interface RouteParams {
  params: Promise<{ id: string }>
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Attendance ID must be a valid integer')
    }

    const record = await db.select().from(attendance).where(eq(attendance.id, numericId))
    if (record.length === 0) {
      return notFound(`Attendance record with ID ${numericId} not found`)
    }

    return NextResponse.json({ data: record[0] }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Attendance ID must be a valid integer')
    }

    const body = await request.json()
    const updateFields: Record<string, any> = {}

    if (body.studentId !== undefined) updateFields.studentId = Number(body.studentId)
    if (body.courseId !== undefined) updateFields.courseId = Number(body.courseId)
    if (body.date !== undefined) updateFields.date = new Date(body.date)
    if (body.status !== undefined) updateFields.status = body.status
    if (body.remarks !== undefined) updateFields.remarks = body.remarks

    if (Object.keys(updateFields).length === 0) {
      return badRequest('At least one attendance field must be provided to update')
    }

    await db.update(attendance).set(updateFields).where(eq(attendance.id, numericId))

    const updated = await db.select().from(attendance).where(eq(attendance.id, numericId))
    if (updated.length === 0) {
      return notFound(`Attendance record with ID ${numericId} not found`)
    }

    return NextResponse.json({ data: updated[0] }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Attendance ID must be a valid integer')
    }

    await db.delete(attendance).where(eq(attendance.id, numericId))
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}
