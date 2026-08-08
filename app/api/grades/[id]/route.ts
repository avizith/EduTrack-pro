import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { grades } from '@/lib/db/schema'
import { badRequest, internalServerError, notFound, parseNumericId } from '@/lib/api-utils'
import { eq } from 'drizzle-orm'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Grade ID must be a valid integer')
    }

    const grade = await db.select().from(grades).where(eq(grades.id, numericId))
    if (grade.length === 0) {
      return notFound(`Grade with ID ${numericId} not found`)
    }

    const g = grade[0]
    const normalized = {
      ...g,
      marks: g.marks != null ? Number(String(g.marks)) : null,
      gradePoints: g.gradePoints != null ? Number(String(g.gradePoints)) : null,
      gpa: g.gpa != null ? Number(String(g.gpa)) : null,
    }

    return NextResponse.json({ data: normalized }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Grade ID must be a valid integer')
    }

    const body = await request.json()
    const updateFields: Record<string, any> = {}

    if (body.studentId !== undefined) updateFields.studentId = Number(body.studentId)
    if (body.courseId !== undefined) updateFields.courseId = Number(body.courseId)
    if (body.semester !== undefined) updateFields.semester = body.semester
    if (body.academicYear !== undefined) updateFields.academicYear = body.academicYear
    if (body.marks !== undefined) updateFields.marks = String(body.marks)
    if (body.grade !== undefined) updateFields.grade = body.grade
    if (body.gradePoints !== undefined) updateFields.gradePoints = String(body.gradePoints)
    if (body.gpa !== undefined) updateFields.gpa = String(body.gpa)

    if (Object.keys(updateFields).length === 0) {
      return badRequest('At least one grade field must be provided to update')
    }

    await db.update(grades).set(updateFields).where(eq(grades.id, numericId))
    const updated = await db.select().from(grades).where(eq(grades.id, numericId))

    if (updated.length === 0) {
      return notFound(`Grade with ID ${numericId} not found`)
    }

    return NextResponse.json({ data: updated[0] }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Grade ID must be a valid integer')
    }

    await db.delete(grades).where(eq(grades.id, numericId))
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}
