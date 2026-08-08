import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { courses } from '@/lib/db/schema'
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
      return badRequest('Course ID must be a valid integer')
    }

    const found = await db.select().from(courses).where(eq(courses.id, numericId))

    if (found.length === 0) {
      return notFound(`Course with ID ${numericId} not found`)
    }

    return NextResponse.json({ data: found[0] }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Course ID must be a valid integer')
    }

    const body = await request.json()
    const { courseCode, courseName, department, credits, description, instructor, semester, capacity, enrolled } = body
    const updateFields: Record<string, any> = {}

    if (courseCode) updateFields.courseCode = courseCode.trim()
    if (courseName) updateFields.courseName = courseName.trim()
    if (department) updateFields.department = department
    if (credits !== undefined) updateFields.credits = Number(credits)
    if (description !== undefined) updateFields.description = description
    if (instructor !== undefined) updateFields.instructor = instructor
    if (semester) updateFields.semester = semester
    if (capacity !== undefined) updateFields.capacity = Number(capacity)
    if (enrolled !== undefined) updateFields.enrolled = Number(enrolled)

    if (Object.keys(updateFields).length === 0) {
      return badRequest('At least one course field must be provided to update')
    }

    await db.update(courses).set(updateFields).where(eq(courses.id, numericId))

    const updated = await db.select().from(courses).where(eq(courses.id, numericId))
    if (updated.length === 0) {
      return notFound(`Course with ID ${numericId} not found`)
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
      return badRequest('Course ID must be a valid integer')
    }

    await db.delete(courses).where(eq(courses.id, numericId))
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}
